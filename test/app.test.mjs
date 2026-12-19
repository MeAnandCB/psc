import { test } from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

import { SECTIONS, STAGES } from '../public/js/data/path.js';
import { currentQuestions, currentTopics } from '../public/js/data/current.js';
import { PARTS, MOCK, NOTIFICATIONS, PET, WORKOUT, GUIDE } from '../public/js/data/exam.js';
import * as store from '../public/js/store.js';
import { sectionItems, currentItems, buildDaily, buildMock, scoreMock, paperItems, previousItems, toItem } from '../public/js/quiz.js';
import { setLang } from '../public/js/i18n.js';
import { ML } from '../public/js/data/ml/index.js';
import { PAPERS } from '../public/js/data/pyq/index.js';
import { GENERATORS } from '../public/js/generators.js';
import { renderMarkup } from '../public/js/render.js';
import { dueReminders, buildIcs } from '../public/js/reminders.js';
import { parseRss, parseGazetteIndex, parseGazettePage, collectNotifications } from '../lib/feeds.mjs';
import { createServer } from '../server.mjs';

const seeded = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

const allRaw = [...SECTIONS.flatMap(s => s.questions.map(q => [s.id, q])), ...currentQuestions.map(q => ['current', q])];

test('every question has four different options and an explanation', () => {
  for (const [id, q] of allRaw) {
    assert.ok(q.length === 6 || q.length === 7, `${id}: ${q[0]}`);
    assert.ok(q.every(v => typeof v === 'string' && v.trim()), `${id}: empty value in ${q[0]}`);
    assert.equal(new Set(q.slice(1, 5).map(o => o.trim().toLowerCase())).size, 4, `${id}: repeated option in ${q[0]}`);
  }
});

test('question ids are unique and no question is repeated', () => {
  const ids = [...SECTIONS.flatMap(s => sectionItems(s)), ...currentItems(currentQuestions)].map(i => i.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('the path has unique sections with lessons, tests and a known syllabus part', () => {
  assert.equal(SECTIONS.length, 30);
  assert.equal(STAGES.length, 3);
  assert.equal(new Set(SECTIONS.map(s => s.id)).size, SECTIONS.length);
  const parts = new Set(PARTS.map(p => p.key));
  for (const s of SECTIONS) {
    assert.ok(s.lessons.length && s.questions.length >= 14, s.id);
    assert.ok(parts.has(s.part), s.id);
  }
});

test('marks add to 100 and the question bank can fill a mock paper exactly', () => {
  assert.equal(PARTS.reduce((n, p) => n + p.marks, 0), 100);
  const paper = buildMock(SECTIONS, currentQuestions, PARTS, seeded(7));
  assert.equal(paper.length, MOCK.questions);
  for (const part of PARTS) assert.equal(paper.filter(i => i.part === part.key).length, part.marks, part.key);
  assert.equal(new Set(paper.filter(i => !i.generated).map(i => i.id)).size, paper.filter(i => !i.generated).length);
});

test('the correct option survives shuffling', () => {
  for (const section of SECTIONS) {
    sectionItems(section, seeded(3)).forEach((item, i) => assert.equal(item.options[item.answer], section.questions[i][1]));
  }
});

test('markup renders every lesson without leftover syntax', () => {
  const bodies = [...SECTIONS.flatMap(s => s.lessons.map(l => l.body)), ...currentTopics.map(t => t.body), ...GUIDE.map(g => g.body),
    ...Object.values(ML).flatMap(m => (m.lessons ?? m.topics).map(l => l.body))];
  for (const body of bodies) {
    const html = renderMarkup(body);
    assert.ok(!html.includes('**') && !html.includes('## '), body.slice(0, 80));
    for (const table of html.match(/<table>.*?<\/table>/g) ?? []) {
      const widths = table.match(/<tr>.*?<\/tr>/g).map(row => (row.match(/<t[hd]>/g) ?? []).length);
      assert.equal(new Set(widths).size, 1, `uneven table: ${table.slice(0, 120)}`);
    }
  }
  assert.equal(renderMarkup('<img src=x onerror=1>'), '<p>&lt;img src=x onerror=1&gt;</p>');
});

test('sections unlock one at a time and only after passing', () => {
  const state = store.defaultState();
  const [first, second, third] = SECTIONS;
  assert.ok(store.isUnlocked(state, SECTIONS, 0));
  assert.ok(!store.isUnlocked(state, SECTIONS, 1));
  assert.ok(!store.canTakeTest(state, first));
  assert.ok(!store.canReadLesson(state, first, 1));
  first.lessons.forEach((_, i) => store.markRead(state, first, i));
  assert.ok(store.canTakeTest(state, first));
  assert.equal(store.recordTest(state, first, 6, 10).passed, false);
  assert.ok(!store.isUnlocked(state, SECTIONS, 1));
  assert.equal(store.recordTest(state, first, 7, 10).passed, true);
  assert.ok(store.isUnlocked(state, SECTIONS, 1));
  assert.ok(!store.isUnlocked(state, SECTIONS, 2));
  store.recordTest(state, first, 0, 10);
  assert.ok(store.isPassed(state, first), 'a later bad score does not lock again');
  assert.equal(store.currentIndex(state, SECTIONS), 1);
  assert.ok(second && third);
});

test('a wrong answer returns for revision on widening gaps', () => {
  const state = store.defaultState();
  store.recordAnswer(state, 'x', true, '2026-12-18');
  assert.deepEqual(state.review, {});
  store.recordAnswer(state, 'x', false, '2026-12-18');
  assert.deepEqual(store.dueIds(state, '2026-12-18'), ['x']);
  const expected = ['2026-12-19', '2026-12-22', '2026-12-29', '2027-01-12', '2027-02-11'];
  let date = '2026-12-18';
  for (const due of expected) {
    store.recordAnswer(state, 'x', true, date);
    assert.equal(state.review.x.due, due);
    date = due;
  }
  store.recordAnswer(state, 'x', true, date);
  assert.equal(state.review.x, undefined);
});

test('streak counts consecutive practice days', () => {
  const state = store.defaultState();
  for (const d of ['2026-12-15', '2026-12-16', '2026-12-17']) state.days[d] = { daily: { score: 1, total: 1 } };
  assert.equal(store.streak(state, '2026-12-18'), 3);
  assert.equal(store.streak(state, '2026-12-19'), 0);
});

test('daily practice has 20 questions from open sections only', () => {
  const state = store.defaultState();
  const set = buildDaily(state, SECTIONS, currentQuestions, { date: '2026-12-18', rng: seeded(11) });
  assert.equal(set.length, 20);
  assert.ok(set.every(i => i.id.startsWith('maths-1:') || i.id.startsWith('current:') || i.id.startsWith('gen-')), set.map(i => i.id).join());
});

test('mock scoring applies negative marking', () => {
  const items = [0, 0, 0, 0, 0].map(() => ({ answer: 1, part: 'maths' }));
  const r = scoreMock(items, [1, 1, 0, 2], MOCK.negative);
  assert.deepEqual([r.correct, r.wrong, r.skipped, r.score], [2, 2, 1, 1.33]);
});

test('generators give four distinct options and a correct answer', () => {
  const rng = seeded(99);
  for (const g of GENERATORS) {
    assert.ok(SECTIONS.some(s => s.id === g.needs), g.id);
    for (let i = 0; i < 400; i += 1) {
      const q = g.make(rng);
      assert.equal(new Set(q.slice(1, 5)).size, 4, `${g.id}: ${q.join(' | ')}`);
      assert.ok(!q.slice(0, 5).some(v => /NaN|undefined|Infinity/.test(v)), `${g.id}: ${q.join(' | ')}`);
    }
  }
});

test('generator answers match an independent calculation', () => {
  const rng = seeded(5);
  const get = id => GENERATORS.find(g => g.id === id);
  const num = s => Number(s.replace(/[^\d.]/g, ''));
  for (let i = 0; i < 200; i += 1) {
    let [q, a] = get('percentage').make(rng);
    let [p, n] = q.match(/\d+/g).map(Number);
    assert.equal(num(a), (p * n) / 100);
    [q, a] = get('interest').make(rng);
    const [principal, rate, years] = q.match(/\d+/g).map(Number);
    assert.equal(num(a), (principal * rate * years) / 100);
    [q, a] = get('average').make(rng);
    const values = q.match(/\d+/g).map(Number);
    assert.equal(num(a), values.reduce((x, y) => x + y) / values.length);
    [q, a] = get('work').make(rng);
    [p, n] = q.match(/\d+/g).map(Number);
    assert.equal(num(a), (p * n) / (p + n));
    [q, a] = get('simplify').make(rng);
    assert.equal(num(a), Function(`return ${q.replace(' = ?', '').replace('÷', '/').replace('×', '*')}`)());
    [q, a] = get('hcf').make(rng);
    [p, n] = q.match(/\d+/g).map(Number);
    const gcd = (x, y) => (y ? gcd(y, x % y) : x);
    assert.equal(num(a), gcd(p, n));
  }
});

test('physical test scoring and result parsing', () => {
  assert.equal(store.parseResult('5:44'), 344);
  assert.equal(store.parseResult('13.9'), 13.9);
  assert.ok(Number.isNaN(store.parseResult('fast')));
  const log = [{ event: 'm100', value: 15 }, { event: 'm100', value: 13.9 }, { event: 'mpull', value: 8 }, { event: 'mlong', value: 400 }];
  assert.equal(store.petSummary(PET.male.events, log).passed, 2);
  for (const set of Object.values(PET)) assert.equal(set.events.length, 8);
  for (const phases of Object.values(WORKOUT)) assert.ok(phases.every(p => p.days.length === 7));
});

test('eligibility follows the age and height limits', () => {
  const pc = NOTIFICATIONS.find(n => n.cat === '227/2026');
  const profile = { gender: 'male', category: 'general', dob: '2000-05-01', height: '170', chest: '82' };
  assert.ok(store.eligibility(pc, profile, '2026-12-18').eligible);
  assert.ok(!store.eligibility(pc, { ...profile, dob: '1995-01-01' }, '2026-12-18').eligible);
  assert.ok(store.eligibility(pc, { ...profile, dob: '1995-01-01', category: 'obc' }, '2026-12-18').eligible);
  assert.ok(!store.eligibility(pc, { ...profile, height: '165' }, '2026-12-18').eligible);
  assert.ok(store.eligibility(pc, { ...profile, height: '165', category: 'scst' }, '2026-12-18').eligible);
  assert.ok(!store.eligibility(pc, profile, '2027-01-21').eligible);
  assert.ok(!store.eligibility(pc, { ...profile, gender: 'female' }, '2026-12-18').eligible);
  assert.deepEqual(store.eligibility(pc, { gender: 'male' }, '2026-12-18').missing, ['date of birth', 'height', 'chest']);
});

test('old or damaged backups still load', () => {
  assert.deepEqual(store.normalizeState(null), store.defaultState());
  const state = store.normalizeState({ profile: { gender: 'female' }, mocks: 'bad', cards: null });
  assert.equal(state.profile.gender, 'female');
  assert.equal(state.profile.category, 'general');
  assert.deepEqual(state.mocks, []);
  assert.deepEqual(store.loadState({ getItem: () => '{broken' }), store.defaultState());
});

test('reminders fire once, after their time, until the task is done', () => {
  const state = store.defaultState();
  const posts = [{ cat: '227/2026', title: 'Police Constable', lastDate: '2026-12-20' }];
  const now = new Date(2026, 11, 18, 7, 0);
  assert.deepEqual(dueReminders(state, posts, now), []);
  state.reminders = { enabled: true, study: '06:30', workout: '17:30' };
  assert.deepEqual(dueReminders(state, posts, now).map(r => r.key), ['study', 'apply-227/2026']);
  state.fired.study = '2026-12-18';
  state.applied['227/2026'] = true;
  assert.deepEqual(dueReminders(state, posts, now), []);
  state.days['2026-12-18'] = { workout: true };
  assert.deepEqual(dueReminders(state, posts, new Date(2026, 11, 18, 18, 0)), []);
});

test('calendar file has daily alarms and deadline alarms', () => {
  const ics = buildIcs({ study: '06:30', workout: '17:30', from: '2026-12-18', deadlines: [{ cat: '227/2026', title: 'Police, Constable', lastDate: '2027-01-20' }] });
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, 3);
  assert.equal(ics.match(/RRULE:FREQ=DAILY/g).length, 2);
  assert.match(ics, /DTSTART:20261218T063000\r\n/);
  assert.match(ics, /DTSTART:20270120T090000\r\n/);
  assert.match(ics, /TRIGGER:-P7D/);
  assert.match(ics, /Police\\, Constable/);
});

const INDEX = `<table><tbody><tr><td><a href="/extra-ordinary-gazette-date-16122026" hreflang="en">X</a></td><td><time datetime="2027-01-20T12:00:00Z">20-01-2027</time></td></tr>
<tr><td><a href="/extra-ordinary-gazette-date-30092026">Y</a></td><td><time datetime="x">04-11-2026</time></td></tr></tbody></table>`;
const PAGE = `<a href="http://www.keralapsc.gov.in/sites/default/files/2026-12/noti-227-26.pdf" type="application/pdf" title="noti-227-26.pdf">Police Constable (Trainee) (Armed Police Battalion) - Kerala Police (Cat.No.227/2026)</a>
<a href="http://www.keralapsc.gov.in/a.pdf" title="a">Clerk - Forest Industries Ltd (Cat.No.251/2026)</a>`;
const RSS = `<rss><channel><item><title><![CDATA[Police &amp; fire news]]></title><description><![CDATA[<b>Hi</b>]]></description><link><![CDATA[https://example.com/a]]></link><pubDate>Fri, 18 Dec 2026 12:28:11 +0530</pubDate></item>
<item><title>Bad link</title><link>javascript:alert(1)</link></item></channel></rss>`;

test('PSC pages and news feed are parsed safely', async () => {
  assert.deepEqual(parseGazetteIndex(INDEX).map(p => [p.gazette, p.lastDate]), [['2026-12-16', '2027-01-20'], ['2026-09-30', '2026-11-04']]);
  const posts = parseGazettePage(PAGE, { lastDate: '2027-01-20', gazette: '2026-12-16' });
  assert.deepEqual(posts.map(p => [p.cat, p.uniformed]), [['227/2026', true], ['251/2026', false]]);
  const { posts: open } = await collectNotifications(async url => (url.endsWith('/notifications') ? INDEX : PAGE), '2026-12-18');
  assert.equal(open.length, 2, 'the closed gazette is skipped');
  assert.deepEqual(parseRss(RSS), [{ title: 'Police & fire news', link: 'https://example.com/a', summary: 'Hi', date: 'Fri, 18 Dec 2026 12:28:11 +0530' }]);
});

test('server serves the app, blocks traversal and falls back to cached news', async t => {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'psc-'));
  let online = true;
  const fetcher = async () => {
    if (!online) throw new Error('offline');
    return RSS;
  };
  const listen = async () => {
    const server = createServer({ fetcher, cacheDir });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    t.after(() => server.close());
    return `http://127.0.0.1:${server.address().port}`;
  };
  t.after(() => rm(cacheDir, { recursive: true, force: true }));
  const base = await listen();
  const home = await fetch(base);
  assert.equal(home.status, 200);
  assert.match(await home.text(), /PSC Police Study/);
  assert.match((await fetch(`${base}/js/app.js`)).headers.get('content-type'), /javascript/);
  assert.notEqual((await fetch(`${base}/..%2fserver.mjs`)).status, 200);
  assert.equal((await fetch(`${base}/missing`)).status, 404);
  assert.equal((await fetch(base, { method: 'POST' })).status, 405);
  assert.equal((await fetch(`${base}/api/news?cat=nope`)).status, 400);
  assert.equal((await (await fetch(`${base}/api/news?cat=kerala`)).json()).items.length, 1);
  assert.equal((await fetch(`${base}/api/notifications`)).status, 502);
  online = false;
  const restarted = await listen();
  assert.equal((await (await fetch(`${restarted}/api/news?cat=kerala`)).json()).items.length, 1);
  assert.equal((await fetch(`${restarted}/api/news?cat=india`)).status, 502);
});

test('every section has Malayalam notes and questions that line up with the English', () => {
  const groups = [...SECTIONS.map(s => [s.id, s.lessons, s.questions]), ['current', currentTopics, currentQuestions]];
  const digits = v => (v.match(/\d+/g) ?? []).sort().join();
  for (const [id, lessons, questions] of groups) {
    const ml = ML[id];
    assert.ok(ml, `${id}: no Malayalam`);
    const notes = ml.lessons ?? ml.topics;
    assert.equal(notes.length, lessons.length, `${id}: lesson count`);
    assert.ok(notes.every(l => /[\u0d00-\u0d7f]/.test(l.title + l.body)), `${id}: a lesson is not in Malayalam`);
    assert.equal(ml.questions.length, questions.length, `${id}: question count`);
    ml.questions.forEach((m, i) => {
      if (m === null) return;
      if (typeof m === 'string') return assert.ok(m.trim(), `${id} ${i + 1}: empty explanation`);
      assert.equal(m.length, 6, `${id} ${i + 1}`);
      assert.ok(m.every(v => typeof v === 'string' && v.trim()), `${id} ${i + 1}: empty value`);
      assert.equal(new Set(m.slice(1, 5)).size, 4, `${id} ${i + 1}: repeated option`);
      // Numbered options must keep the same order, or the marked answer would differ between languages.
      const english = questions[i].slice(1, 5);
      if (english.every(o => /\d/.test(o))) assert.deepEqual(m.slice(1, 5).map(digits), english.map(digits), `${id} ${i + 1}: options out of order`);
    });
  }
});

test('an open question changes language and keeps the same correct answer', t => {
  t.after(() => setLang('en'));
  const raw = ['Capital of Kerala', 'Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Capital city.'];
  const item = toItem(raw, 'x', 'kerala', seeded(4), ['തലസ്ഥാനം', 'തിരുവനന്തപുരം', 'കൊച്ചി', 'കോഴിക്കോട്', 'തൃശ്ശൂർ', 'തലസ്ഥാന നഗരം.']);
  const { id, answer } = item;
  assert.equal(item.options[answer], 'Thiruvananthapuram');
  setLang('ml');
  assert.equal(item.q, 'തലസ്ഥാനം');
  assert.equal(item.options[answer], 'തിരുവനന്തപുരം');
  assert.equal(item.explain, 'തലസ്ഥാന നഗരം.');
  assert.equal(item.id, id);
  const english = toItem(raw, 'x', 'kerala', seeded(4), 'വിശദീകരണം');
  assert.equal(english.q, 'Capital of Kerala');
  assert.equal(english.explain, 'വിശദീകരണം');
});

test('previous papers are complete and follow the answer keys', () => {
  assert.equal(PAPERS.length, 3);
  const sectionIds = new Set([...SECTIONS.map(s => s.id), 'current']);
  const parts = new Set(PARTS.map(p => p.key));
  const all = [];
  for (const paper of PAPERS) {
    assert.match(paper.key, /^[ABCDX]{100}$/, paper.id);
    assert.deepEqual(paper.questions.map(q => q[0]), Array.from({ length: 100 }, (_, i) => i + 1), paper.id);
    for (const q of paper.questions) {
      assert.ok(sectionIds.has(q[1]), `${paper.id} ${q[0]}: unknown section ${q[1]}`);
      assert.ok(q.slice(2, 7).every(v => typeof v === 'string' && v.trim()), `${paper.id} ${q[0]}: empty value`);
    }
    const items = paperItems(paper, SECTIONS);
    assert.equal(items.length, 100 - [...paper.key].filter(k => k === 'X').length, paper.id);
    for (const item of items) {
      assert.equal(item.answer, 'ABCD'.indexOf(paper.key[item.number - 1]));
      assert.ok(parts.has(item.part), `${paper.id} ${item.number}: ${item.part}`);
    }
    all.push(...items);
  }
  assert.equal(all.length, 288);
  assert.equal(new Set(all.map(i => i.id)).size, all.length);
  const old = all.find(i => i.old);
  assert.ok(old && !previousItems(SECTIONS, [old.section]).some(i => i.id === old.id), 'repealed law stays out of topic practice');
});

test('daily practice takes previous questions from open sections only', () => {
  const set = buildDaily(store.defaultState(), SECTIONS, currentQuestions, { date: '2026-12-18', rng: seeded(21), papers: PAPERS });
  const previous = set.filter(i => i.paper);
  assert.ok(previous.length > 0 && previous.length <= 5, String(previous.length));
  assert.ok(previous.every(i => i.section === 'maths-1' && !i.old));
  assert.equal(set.length, 20);
});

test('every file saved for offline use exists', async () => {
  const source = await readFile(new URL('../public/sw.js', import.meta.url), 'utf8');
  const literal = source.slice(source.indexOf('const SHELL'), source.indexOf("self.addEventListener('install'"));
  const shell = Function(`${literal}; return SHELL;`)();
  assert.ok(shell.length > 40);
  for (const file of shell) await access(new URL(`../public/${file === './' ? 'index.html' : file}`, import.meta.url));
});

test('the published version serves the app folder and answers the same API', async () => {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.equal(config.outputDirectory, 'public');
  const { indiaDate } = await import('../server.mjs');
  assert.equal(indiaDate(new Date('2026-12-30T19:00:00Z')), '2026-12-31');
  const { createServer } = await import('node:http');
  for (const name of ['news', 'notifications']) {
    const { default: handler } = await import(`../api/${name}.js`);
    const server = createServer(handler);
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    // A bad category and a bad method are refused before any outside page is read.
    const base = `http://127.0.0.1:${server.address().port}/api/${name}`;
    const res = name === 'news' ? await fetch(`${base}?cat=nothing`) : await fetch(base, { method: 'POST' });
    assert.equal(res.status, name === 'news' ? 400 : 405);
    server.close();
  }
});
