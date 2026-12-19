import { STAGES, SECTIONS, MOCK_UNLOCK_AFTER } from './data/path.js';
import { currentTopics, currentQuestions, VERIFIED_ON } from './data/current.js';
import * as exam from './data/exam.js';
import { examMl } from './data/ml/exam.js';
import { ML } from './data/ml/index.js';
import { PAPERS } from './data/pyq/index.js';
import * as store from './store.js';
import { sectionItems, currentItems, generated, unlockedGenerators, buildDaily, buildMock, paperItems, previousItems, scoreMock, shuffle } from './quiz.js';
import { GENERATORS } from './generators.js';
import { esc, renderMarkup } from './render.js';
import { dueReminders, showNotification, buildIcs } from './reminders.js';
import { setLang, getLang, t } from './i18n.js';

let state = store.loadState();
setLang(state.settings.lang);

const view = document.getElementById('view');
const sessions = new Map();
const live = { posts: null, fetchedAt: '', stale: false, error: '', loading: false, showAll: false };
const news = { cat: 'kerala', data: {}, error: {}, saving: null };

function save() {
  if (!store.saveState(state)) toast(t('Progress could not be saved. Check that browser storage is allowed.', 'പുരോഗതി സേവ് ചെയ്യാൻ കഴിഞ്ഞില്ല. ബ്രൗസർ സ്റ്റോറേജ് അനുവദിച്ചിട്ടുണ്ടോ എന്ന് നോക്കുക.'));
}

function toast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (el.hidden = true), 4500);
}

const sectionById = id => SECTIONS.find(s => s.id === id);
const sectionIndex = id => SECTIONS.findIndex(s => s.id === id);
const unlocked = index => store.isUnlocked(state, SECTIONS, index);
const niceDate = iso => new Date(`${iso}T00:00:00`).toLocaleDateString(t('en-IN', 'ml-IN'), { day: 'numeric', month: 'short', year: 'numeric' });
const daysLeft = iso => store.daysBetween(store.today(), iso);
const link = (href, label, cls = 'btn') => `<a class="${cls}" href="${href}">${label}</a>`;
const button = (action, label, cls = 'btn', data = '') => `<button type="button" class="${cls}" data-action="${action}" ${data}>${label}</button>`;
/** A tappable list row; without a link it is shown as locked. */
const item = (href, icon, title, sub) => {
  const inner = `<span class="ico">${icon}</span><span class="grow"><strong>${title}</strong><small>${sub}</small></span>`;
  return href ? `<a class="item" href="${href}">${inner}</a>` : `<div class="item locked">${inner}</div>`;
};
const locked = text => `<div class="card center"><p class="big">🔒</p><p>${text}</p>${link('#/study', t('Go to study path', 'പഠനവഴിയിലേക്ക്'))}</div>`;
const bar = (value, max) => `<progress value="${value}" max="${max}"></progress>`;
const external = (href, label) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const passLine = () => store.PASS_MARK * 100;

/* ---------- Text in the chosen language ---------- */

const titleOf = section => t(section.title, section.ml);
const otherTitle = section => (getLang() === 'ml' ? section.title : section.ml);
const lessonOf = (section, i) => t(section.lessons[i], ML[section.id]?.lessons?.[i]);
const partLabel = part => t(part.label, examMl.parts[part.key]);
const postText = post => ({ ...post, ...t({}, examMl.posts[post.cat]) });
const petSet = () => {
  const set = exam.PET[state.profile.gender];
  return { ...set, label: t(set.label, examMl.petLabels[state.profile.gender]), events: set.events.map(e => ({ ...e, name: t(e.name, examMl.events[e.id]) })) };
};
const unit = key => ({ s: t('s', 'സെക്കൻഡ്'), cm: t('cm', 'സെ.മീ.'), times: t('times', 'തവണ') })[key] ?? key;
const unitInput = event => (event.id === 'm1500' ? t('min:sec', 'മിനിറ്റ്:സെക്കൻഡ്') : event.unit === 'cm' ? t('centimetres', 'സെന്റിമീറ്റർ') : event.unit === 's' ? t('seconds', 'സെക്കൻഡ്') : t('count', 'എണ്ണം'));

const openPosts = () => exam.NOTIFICATIONS.filter(p => p.lastDate >= store.today() && (p.gender === 'any' || p.gender === state.profile.gender));
const newPosts = () => (live.posts ?? []).filter(p => p.uniformed && state.seenPosts.length && !state.seenPosts.includes(p.cat));

/* ---------- Today ---------- */

function nextStep() {
  const section = SECTIONS[store.currentIndex(state, SECTIONS)];
  const read = store.readLessons(state, section);
  const lesson = section.lessons.findIndex((_, i) => !read.includes(i));
  if (store.isPassed(state, section)) return { href: '#/study', label: t('All sections passed. Revise and take mock tests.', 'എല്ലാ ഭാഗങ്ങളും വിജയിച്ചു. ആവർത്തിച്ച് പഠിച്ച് മോക്ക് ടെസ്റ്റുകൾ എഴുതുക.'), section };
  if (lesson === -1) return { href: `#/test/${section.id}`, label: t(`Take the section test: ${section.title}`, `ഈ ഭാഗത്തിന്റെ പരീക്ഷ എഴുതുക: ${section.ml}`), section };
  return { href: `#/lesson/${section.id}/${lesson}`, label: t(`Lesson: ${section.lessons[lesson].title}`, `പാഠം: ${lessonOf(section, lesson).title}`), section };
}

/** The last seven days, marked by what was studied on each. */
function weekStrip(date) {
  return `<div class="week">${Array.from({ length: 7 }, (_, i) => {
    const iso = store.addDays(date, i - 6);
    const day = state.days[iso] ?? {};
    const level = day.daily ? 'full' : day.lesson || day.news || day.workout ? 'part' : '';
    const d = new Date(`${iso}T00:00:00`);
    return `<span class="${level} ${iso === date ? 'today' : ''}"><small>${d.toLocaleDateString(t('en-IN', 'ml-IN'), { weekday: 'narrow' })}</small><b>${level === 'full' ? '✓' : d.getDate()}</b></span>`;
  }).join('')}</div>`;
}

function homeView() {
  const date = store.today();
  const day = state.days[date] ?? {};
  const next = nextStep();
  const done = store.passedCount(state, SECTIONS);
  const due = store.dueIds(state).length;
  const streak = store.streak(state);
  const tasks = [
    [day.lesson, next.href, '📖', t('Study', 'പഠനം'), next.label],
    [day.daily, '#/daily', '✏️', t('Daily practice', 'ദിവസ പരിശീലനം'), day.daily ? t(`Scored ${day.daily.score}/${day.daily.total}`, `സ്കോർ ${day.daily.score}/${day.daily.total}`) : t('20 questions: revision, current affairs, maths, previous papers', '20 ചോദ്യങ്ങൾ: റിവിഷൻ, ആനുകാലികം, ഗണിതം, മുൻ ചോദ്യങ്ങൾ')],
    [day.news, '#/news', '📰', t('News', 'വാർത്ത'), t('Read today’s headlines and note exam facts', 'ഇന്നത്തെ വാർത്ത വായിച്ച് പരീക്ഷയ്ക്ക് വേണ്ടത് കുറിച്ചെടുക്കുക')],
    [day.workout, '#/fitness', '🏃', t('Workout', 'വ്യായാമം'), t('Physical test training', 'കായികക്ഷമതാ പരീക്ഷയ്ക്കുള്ള പരിശീലനം')],
  ];
  const finished = tasks.filter(([ok]) => ok).length;
  const left = tasks.length - finished;
  const todo = tasks.find(([ok]) => !ok);
  const posts = openPosts().filter(p => !p.community);
  const fresh = newPosts();
  const tile = (href, icon, label, count = 0) => `<a class="tile" href="${href}"><span class="ico">${icon}</span><span>${label}</span>${count ? `<span class="badge">${count}</span>` : ''}</a>`;
  return `
    <header><h1 class="sr-only">${t('Today', 'ഇന്ന്')}</h1></header>
    <section class="hero">
      <div class="ring" style="--p:${(finished / tasks.length) * 100}"><b>${finished}/${tasks.length}</b></div>
      <div class="grow"><p>${esc(niceDate(date))}</p><p class="hero-line">${left ? t(`${left} task${left === 1 ? '' : 's'} left today`, `ഇന്ന് ഇനി ${left} ജോലി ബാക്കി`) : t('All done for today 🎉', 'ഇന്നത്തെ എല്ലാം തീർത്തു 🎉')}</p></div>
      ${todo ? link(todo[1], `▶ ${t('Continue', 'തുടരുക')}: ${todo[3]}`) : link('#/practice', t('Practise more', 'കൂടുതൽ പരിശീലിക്കുക'))}
    </section>
    <div class="card">
      <h2>${t('Today’s tasks', 'ഇന്നത്തെ ജോലികൾ')}</h2>
      ${tasks.map(([ok, href, icon, title, sub]) => `<a class="task ${ok ? 'done' : ''}" href="${href}"><span class="ico">${icon}</span><span class="grow"><strong>${title}</strong><small>${esc(sub)}</small></span><span class="tick">${ok ? '✓' : ''}</span></a>`).join('')}
    </div>
    ${fresh.length ? `<a class="card alert" href="#/notifications"><strong>${t('New on the PSC site:', 'PSC സൈറ്റിൽ പുതിയത്:')}</strong> ${fresh.map(p => esc(p.title)).join(', ')}</a>` : ''}
    ${posts.map(p => `<a class="card alert" href="#/notifications">
      <strong>${esc(postText(p).title)}</strong> (Cat. ${esc(p.cat)})<br>
      ${state.applied[p.cat] ? `✅ ${t('Marked as applied', 'അപേക്ഷിച്ചതായി രേഖപ്പെടുത്തി')}` : t(`Last date ${niceDate(p.lastDate)} · <strong>${daysLeft(p.lastDate)} days left</strong>`, `അവസാന തീയതി ${niceDate(p.lastDate)} · <strong>ഇനി ${daysLeft(p.lastDate)} ദിവസം</strong>`)}</a>`).join('')}
    <div class="card"><p><strong>🔥 ${t(`${streak} day streak`, `തുടർച്ചയായി ${streak} ദിവസം`)}</strong><small>${t('A day counts when you finish daily practice.', 'ദിവസ പരിശീലനം തീർത്താൽ ആ ദിവസം കണക്കാക്കും.')}</small></p>${weekStrip(date)}</div>
    ${state.profile.examDate && state.profile.examDate >= date ? `<div class="card">${t(`<strong>${daysLeft(state.profile.examDate)} days</strong> to your target exam date.`, `നിങ്ങളുടെ ലക്ഷ്യ പരീക്ഷയ്ക്ക് ഇനി <strong>${daysLeft(state.profile.examDate)} ദിവസം</strong>.`)}</div>` : ''}
    <div class="tiles">
      ${tile('#/papers', '📝', t('Previous papers', 'മുൻ ചോദ്യപേപ്പറുകൾ'))}
      ${tile('#/revision', '🔁', t('Revision', 'റിവിഷൻ'), due)}
      ${tile('#/current', '🗞', t('Current affairs', 'ആനുകാലികം'))}
      ${tile('#/notifications', '📢', t('Notifications', 'വിജ്ഞാപനങ്ങൾ'))}
    </div>
    <div class="card">
      <h2>${t('Progress', 'പുരോഗതി')}</h2>${bar(done, SECTIONS.length)}
      <p>${t(`${done} of ${SECTIONS.length} sections passed · ${due} item${due === 1 ? '' : 's'} due for revision`, `${SECTIONS.length}-ൽ ${done} ഭാഗങ്ങൾ വിജയിച്ചു · റിവിഷന് ${due} എണ്ണം`)}</p>
    </div>
    ${state.reminders.enabled ? '' : `<div class="card"><p>${t('Turn on daily study and workout reminders.', 'ദിവസവും പഠിക്കാനും വ്യായാമത്തിനും ഓർമ്മപ്പെടുത്തൽ ഓണാക്കുക.')}</p>${link('#/settings', t('Set reminders', 'ഓർമ്മപ്പെടുത്തൽ വെക്കുക'))}</div>`}`;
}

/* ---------- Study path ---------- */

function studyView() {
  let number = 0;
  return `<header><h1>${t('Study path', 'പഠനവഴി')}</h1><p class="muted">${t(`Pass a section test with ${passLine()}% to open the next section.`, `ഒരു ഭാഗത്തിന്റെ പരീക്ഷയിൽ ${passLine()}% നേടിയാൽ അടുത്ത ഭാഗം തുറക്കും.`)}</p></header>
    ${STAGES.map(stage => `<h2>${t(stage.name, stage.ml)}</h2><ol class="path">${stage.sections.map(section => {
      const index = number++;
      const record = state.sections[section.id] ?? {};
      const open = unlocked(index);
      const status = record.passed ? t(`✓ Passed · best ${esc(record.best)}%`, `✓ വിജയിച്ചു · മികച്ചത് ${esc(record.best)}%`)
        : open ? t(`${(record.read ?? []).length}/${section.lessons.length} lessons read`, `${section.lessons.length}-ൽ ${(record.read ?? []).length} പാഠം വായിച്ചു`) : t('Locked', 'പൂട്ടിയിരിക്കുന്നു');
      const inner = `<span class="num">${record.passed ? '✓' : open ? index + 1 : '🔒'}</span>
        <span><strong>${esc(titleOf(section))}</strong><small>${esc(otherTitle(section))}</small><small>${status}</small></span>`;
      return `<li class="${record.passed ? 'passed' : open ? 'open' : 'locked'}">${open ? `<a href="#/section/${section.id}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
    }).join('')}</ol>`).join('')}`;
}

function sectionView(id) {
  const section = sectionById(id);
  if (!section) return locked(t('Section not found.', 'ഈ ഭാഗം കണ്ടെത്തിയില്ല.'));
  if (!unlocked(sectionIndex(id))) return locked(t('This section is locked. Pass the section before it first.', 'ഈ ഭാഗം പൂട്ടിയിരിക്കുന്നു. ആദ്യം ഇതിന് മുമ്പുള്ള ഭാഗം വിജയിക്കുക.'));
  const record = state.sections[id] ?? {};
  const previous = previousItems(SECTIONS, [id]).length;
  return `<header><h1>${esc(titleOf(section))}</h1><p class="muted">${esc(otherTitle(section))}</p></header>
    <div class="card">${section.lessons.map((_, i) => {
      const can = store.canReadLesson(state, section, i);
      const read = store.readLessons(state, section).includes(i);
      const inner = `<span class="tick">${read ? '✓' : can ? i + 1 : '🔒'}</span><span><strong>${esc(lessonOf(section, i).title)}</strong></span>`;
      return can ? `<a class="task ${read ? 'done' : ''}" href="#/lesson/${id}/${i}">${inner}</a>` : `<div class="task locked">${inner}</div>`;
    }).join('')}</div>
    <div class="card"><h2>${t('Section test', 'ഭാഗ പരീക്ഷ')}</h2><p>${t(`${section.questions.length} questions. Pass mark ${passLine()}%.`, `${section.questions.length} ചോദ്യങ്ങൾ. വിജയിക്കാൻ ${passLine()}%.`)}${record.best !== undefined ? t(` Your best: ${esc(record.best)}%.`, ` നിങ്ങളുടെ മികച്ച സ്കോർ: ${esc(record.best)}%.`) : ''}</p>
      ${store.canTakeTest(state, section) ? link(`#/test/${id}`, record.passed ? t('Take again', 'വീണ്ടും എഴുതുക') : t('Start test', 'പരീക്ഷ തുടങ്ങുക')) : `<p class="muted">🔒 ${t('Read all lessons to unlock the test.', 'എല്ലാ പാഠങ്ങളും വായിച്ചാൽ പരീക്ഷ തുറക്കും.')}</p>`}
    </div>
    ${previous ? `<div class="card"><h2>${t('Previous PSC questions', 'മുൻ PSC ചോദ്യങ്ങൾ')}</h2><p>${t(`${previous} questions on this topic from the 2024–2026 police papers.`, `2024–2026 പോലീസ് പരീക്ഷകളിൽ ഈ വിഷയത്തിൽ നിന്ന് ചോദിച്ച ${previous} ചോദ്യങ്ങൾ.`)}</p>${link(`#/topic/${id}`, t('Practise', 'പരിശീലിക്കുക'))}</div>` : ''}`;
}

function lessonView(id, n) {
  const section = sectionById(id);
  const i = Number(n);
  if (!section?.lessons[i]) return locked(t('Lesson not found.', 'ഈ പാഠം കണ്ടെത്തിയില്ല.'));
  if (!unlocked(sectionIndex(id)) || !store.canReadLesson(state, section, i)) return locked(t('Finish the earlier lessons first.', 'ആദ്യം മുമ്പത്തെ പാഠങ്ങൾ തീർക്കുക.'));
  const lesson = lessonOf(section, i);
  const last = i === section.lessons.length - 1;
  return `<header><h1>${esc(lesson.title)}</h1><p class="muted">${esc(titleOf(section))} · ${t(`Lesson ${i + 1} of ${section.lessons.length}`, `പാഠം ${i + 1} / ${section.lessons.length}`)}</p></header>
    <article class="card lesson">${renderMarkup(lesson.body)}</article>
    <div class="actions">${button('mark-read', last ? t('I have studied this → go to the test', 'ഇത് പഠിച്ചു → പരീക്ഷയിലേക്ക്') : t('I have studied this → next lesson', 'ഇത് പഠിച്ചു → അടുത്ത പാഠം'), 'btn primary wide', `data-id="${id}" data-lesson="${i}"`)}</div>`;
}

/* ---------- Quiz engine ---------- */

function session(key, make) {
  let s = sessions.get(key);
  if (!s) {
    s = { key, answers: [], pos: 0, result: null, ...make() };
    sessions.set(key, s);
  }
  return s;
}

const oldLawNote = () => t('This question is about a law that was replaced on 1 July 2024.', '2024 ജൂലൈ 1-ന് മാറ്റിയ പഴയ നിയമത്തെക്കുറിച്ചുള്ള ചോദ്യമാണിത്.');

function paletteButtons(s) {
  return s.items.map((item, i) => {
    let mark = s.answers[i] !== undefined ? 'answered' : '';
    if (mark && s.instant) mark = s.answers[i] === item.answer ? 'right' : 'miss';
    return button('move', i + 1, `${mark} ${i === s.pos ? 'here' : ''}`, `data-key="${s.key}" data-to="${i}"`);
  }).join('');
}

function quizView(s) {
  if (!s.items.length) return `<div class="card"><p>${t('No questions here yet.', 'ഇവിടെ ചോദ്യങ്ങളൊന്നുമില്ല.')}</p>${link('#/practice', t('Back to practice', 'പരിശീലനത്തിലേക്ക്'))}</div>`;
  if (s.result) return resultView(s);
  const item = s.items[s.pos];
  const chosen = s.answers[s.pos];
  const revealed = s.instant && chosen !== undefined;
  const last = s.pos === s.items.length - 1;
  const source = item.paper ? ` · ${t('paper', 'പേപ്പർ')} ${item.paper.replace('-', '/')}, ${t('Q.', 'ചോ.')} ${item.number}` : '';
  return `<div class="quizhead"><header><h1>${esc(s.title())}</h1><p class="muted">${t(`Question ${s.pos + 1} of ${s.items.length}`, `ചോദ്യം ${s.pos + 1} / ${s.items.length}`)}${source}${s.deadline ? ` · ⏱ <span id="timer" data-key="${s.key}">${clockLeft(s)}</span>` : ''}</p></header>
    ${bar(s.pos + 1, s.items.length)}</div>
    <div class="card">
      ${item.old ? `<p class="note">⚠ ${oldLawNote()}</p>` : ''}
      <p class="question">${esc(item.q)}</p>
      <div class="options">${item.options.map((option, i) => {
        let cls = '';
        if (revealed && i === item.answer) cls = 'correct';
        else if (revealed && i === chosen) cls = 'wrong';
        else if (chosen === i) cls = 'chosen';
        return button('answer', `<b>${'ABCD'[i]}</b> <span>${esc(option)}</span>`, `option ${cls}`, `data-key="${s.key}" data-option="${i}" ${revealed ? 'disabled' : ''}`);
      }).join('')}</div>
      ${revealed ? `<p class="tip"><strong>${chosen === item.answer ? t('Correct.', 'ശരി.') : t('Not correct.', 'തെറ്റ്.')}</strong> ${esc(item.explain)}</p>` : ''}
    </div>
    ${s.deadline || s.items.length > 30 ? `<div class="card"><div class="palette">${paletteButtons(s)}</div>
      ${button('submit', s.deadline ? t('Submit paper', 'പേപ്പർ സമർപ്പിക്കുക') : t('Finish now', 'ഇവിടെ നിർത്തുക'), 'btn wide', `data-key="${s.key}"`)}</div>` : ''}
    <div class="row actions">
      ${s.pos > 0 ? button('move', t('← Previous', '← മുമ്പത്തേത്'), 'btn', `data-key="${s.key}" data-to="${s.pos - 1}"`) : '<span></span>'}
      ${s.deadline && chosen !== undefined ? button('clear', t('Clear answer', 'ഉത്തരം മായ്ക്കുക'), 'btn', `data-key="${s.key}"`) : ''}
      ${!last ? button('move', !s.deadline && chosen === undefined ? t('Skip →', 'ഒഴിവാക്കുക →') : t('Next →', 'അടുത്തത് →'), 'btn primary', `data-key="${s.key}" data-to="${s.pos + 1}"`)
        : button('submit', t('Finish', 'തീർക്കുക'), 'btn primary', `data-key="${s.key}"`)}
    </div>`;
}

function resultView(s) {
  const r = s.result;
  return `<header><h1>${esc(s.title())}</h1></header>
    <div class="card center"><p class="big">${s.deadline ? `${r.score} / ${s.items.length}` : `${r.correct} / ${s.items.length}`}</p>
      <p>${t(`${r.correct} correct · ${r.wrong} wrong · ${r.skipped} skipped`, `ശരി ${r.correct} · തെറ്റ് ${r.wrong} · വിട്ടത് ${r.skipped}`)}</p>${s.after?.(r) ?? ''}</div>
    ${s.deadline ? `<div class="card"><h2>${t('Marks by part', 'വിഷയം തിരിച്ചുള്ള മാർക്ക്')}</h2><div class="table-wrap"><table><tbody>${exam.PARTS.filter(p => r.parts[p.key]).map(p => `<tr><td>${esc(partLabel(p))}</td><td>${r.parts[p.key].correct}/${r.parts[p.key].total}</td></tr>`).join('')}</tbody></table></div></div>` : ''}
    <h2>${t('Check your answers', 'ഉത്തരങ്ങൾ പരിശോധിക്കുക')}</h2>
    ${s.items.map((item, i) => {
      const ok = s.answers[i] === item.answer;
      return `<div class="card review ${ok ? 'ok' : 'bad'}">${item.old ? `<p class="note">⚠ ${oldLawNote()}</p>` : ''}<p class="question">${i + 1}. ${esc(item.q)}</p>
        <p>${ok ? '✓' : '✗'} ${t('Your answer', 'നിങ്ങളുടെ ഉത്തരം')}: ${s.answers[i] === undefined ? t('skipped', 'വിട്ടു') : esc(item.options[s.answers[i]])}</p>
        ${ok ? '' : `<p>${t('Correct', 'ശരിയുത്തരം')}: <strong>${esc(item.options[item.answer])}</strong></p>`}<p class="muted">${esc(item.explain)}</p></div>`;
    }).join('')}`;
}

function finish(s) {
  const result = scoreMock(s.items, s.answers, exam.MOCK.negative);
  // In instant mode each answer was already recorded when it was tapped.
  if (!s.instant) {
    s.items.forEach((item, i) => {
      if (!item.generated && s.answers[i] !== undefined) store.recordAnswer(state, item.id, s.answers[i] === item.answer);
    });
  }
  s.result = result;
  s.onFinish?.(result);
  save();
  render();
  view.scrollTop = 0;
}

const clockLeft = s => {
  const left = Math.max(0, Math.round((s.deadline - Date.now()) / 1000));
  return `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
};

function testView(id) {
  const section = sectionById(id);
  if (!section) return locked(t('Section not found.', 'ഈ ഭാഗം കണ്ടെത്തിയില്ല.'));
  if (!unlocked(sectionIndex(id)) || !store.canTakeTest(state, section)) return locked(t('Read all the lessons of this section first.', 'ആദ്യം ഈ ഭാഗത്തിലെ എല്ലാ പാഠങ്ങളും വായിക്കുക.'));
  return quizView(session(`test-${id}`, () => {
    const s = { title: () => t(`Test: ${section.title}`, `പരീക്ഷ: ${section.ml}`), items: shuffle(sectionItems(section)), instant: false };
    s.onFinish = result => {
      s.outcome = store.recordTest(state, section, result.correct, s.items.length);
      if (s.outcome.passed) store.dayRecord(state).lesson = true;
    };
    s.after = () => {
      const next = SECTIONS[sectionIndex(id) + 1];
      const { pct, passed } = s.outcome;
      if (!passed) {
        return `<p class="tip">${t(`${pct}%. You need ${passLine()}%. Read the explanations below, revise, and try again.`, `${pct}%. വിജയിക്കാൻ ${passLine()}% വേണം. താഴെയുള്ള വിശദീകരണങ്ങൾ വായിച്ച് പഠിച്ച് വീണ്ടും ശ്രമിക്കുക.`)}</p>${button('retry', t('Try again', 'വീണ്ടും ശ്രമിക്കുക'), 'btn primary', `data-key="test-${id}"`)} ${link(`#/section/${id}`, t('Revise lessons', 'പാഠങ്ങൾ വീണ്ടും വായിക്കുക'))}`;
      }
      const after = next ? t(` “${esc(next.title)}” is now open.`, ` “${esc(next.ml)}” ഇപ്പോൾ തുറന്നു.`) : t(' You have completed the whole path.', ' പഠനവഴി മുഴുവൻ പൂർത്തിയാക്കി.');
      return `<p class="tip">${t(`Passed with ${pct}%.`, `${pct}% നേടി വിജയിച്ചു.`)}${after}</p>${next ? link(`#/section/${next.id}`, t('Open next section', 'അടുത്ത ഭാഗം തുറക്കുക'), 'btn primary') : link('#/practice', t('Practice', 'പരിശീലനം'), 'btn primary')}`;
    };
    return s;
  }));
}

/* ---------- Previous question papers ---------- */

function papersView() {
  return `<header><h1>${t('Previous question papers', 'മുൻ ചോദ്യപേപ്പറുകൾ')}</h1><p class="muted">${t('Police Constable papers, checked against the PSC final answer key.', 'പോലീസ് കോൺസ്റ്റബിൾ ചോദ്യപേപ്പറുകൾ, PSC അന്തിമ ഉത്തരസൂചിക പ്രകാരം.')}</p></header>
    ${PAPERS.map(paper => {
      const usable = paperItems(paper, SECTIONS).length;
      const scores = state.mocks.filter(m => m.paper === paper.id).map(m => m.score);
      const deleted = paper.questions.length - usable;
      return `<div class="card"><h2>${t('Paper', 'ചോദ്യപേപ്പർ')} ${esc(paper.code)}</h2>
        <p>${esc(t(paper.post, paper.postMl))}<br>${t('Exam held on', 'പരീക്ഷ നടന്നത്')}: ${niceDate(paper.date)}</p>
        <p class="muted">${t(`${usable} questions. PSC deleted ${deleted}, so they are left out.`, `${usable} ചോദ്യങ്ങൾ. PSC റദ്ദാക്കിയ ${deleted} എണ്ണം ഒഴിവാക്കി.`)}</p>
        ${scores.length ? `<p>${t('Your best exam score', 'നിങ്ങളുടെ മികച്ച പരീക്ഷാ സ്കോർ')}: <strong>${Math.max(...scores)}</strong> / ${usable}</p>` : ''}
        <div class="row">${link(`#/paper/${paper.id}`, t('Practise with answers', 'ഉത്തരം കണ്ട് പരിശീലിക്കുക'), 'btn primary')}${link(`#/exam/${paper.id}`, t('Write as an exam', 'പരീക്ഷയായി എഴുതുക'))}</div>
        <p>${external(paper.paperUrl, t('Original paper (PDF)', 'യഥാർത്ഥ ചോദ്യപേപ്പർ (PDF)'))} · ${external(paper.keyUrl, t('Final answer key (PDF)', 'അന്തിമ ഉത്തരസൂചിക (PDF)'))}</p></div>`;
    }).join('')}
    <p class="muted">${t('The PDF links are copies of the PSC paper and key kept on kpschub.in.', 'PDF ലിങ്കുകൾ kpschub.in സൂക്ഷിക്കുന്ന PSC ചോദ്യപേപ്പറിന്റെയും ഉത്തരസൂചികയുടെയും പകർപ്പുകളാണ്.')}</p>`;
}

const paperById = id => PAPERS.find(p => p.id === id);
const noPaper = () => `<div class="card"><p>${t('Paper not found.', 'ചോദ്യപേപ്പർ കണ്ടെത്തിയില്ല.')}</p>${link('#/papers', t('All papers', 'എല്ലാ പേപ്പറുകളും'))}</div>`;

function paperView(id) {
  const paper = paperById(id);
  if (!paper) return noPaper();
  return quizView(session(`paper-${id}`, () => ({
    title: () => t(`Paper ${paper.code}: practice`, `പേപ്പർ ${paper.code}: പരിശീലനം`),
    items: paperItems(paper, SECTIONS),
    instant: true,
    after: () => `${button('retry', t('Start again', 'ആദ്യം മുതൽ'), 'btn', `data-key="paper-${id}"`)} ${link('#/papers', t('All papers', 'എല്ലാ പേപ്പറുകളും'))}`,
  })));
}

function examView(id) {
  const paper = paperById(id);
  if (!paper) return noPaper();
  const s = sessions.get(`exam-${id}`);
  if (s) return quizView(s);
  const usable = paperItems(paper, SECTIONS).length;
  return `<header><h1>${t('Paper', 'ചോദ്യപേപ്പർ')} ${esc(paper.code)}</h1></header>
    <div class="card"><p>${t(`${usable} questions · ${exam.MOCK.minutes} minutes · +1 correct, −1/3 wrong.`, `${usable} ചോദ്യങ്ങൾ · ${exam.MOCK.minutes} മിനിറ്റ് · ശരിയുത്തരം +1, തെറ്റിന് −1/3.`)}</p>
      <p class="muted">${t('Do not reload the page during the test.', 'പരീക്ഷയ്ക്കിടെ പേജ് റീലോഡ് ചെയ്യരുത്.')}</p>
      ${button('start-exam', t('Start now', 'ഇപ്പോൾ തുടങ്ങുക'), 'btn primary wide', `data-id="${id}"`)}</div>`;
}

function topicView(id) {
  const section = sectionById(id);
  if (!section) return locked(t('Section not found.', 'ഈ ഭാഗം കണ്ടെത്തിയില്ല.'));
  if (!unlocked(sectionIndex(id))) return locked(t('This section is locked. Pass the section before it first.', 'ഈ ഭാഗം പൂട്ടിയിരിക്കുന്നു. ആദ്യം ഇതിന് മുമ്പുള്ള ഭാഗം വിജയിക്കുക.'));
  return quizView(session(`topic-${id}`, () => ({
    title: () => t(`Previous questions: ${section.title}`, `മുൻ ചോദ്യങ്ങൾ: ${section.ml}`),
    items: previousItems(SECTIONS, [id]),
    instant: true,
    after: () => `${button('retry', t('Again', 'വീണ്ടും'), 'btn', `data-key="topic-${id}"`)} ${link(`#/section/${id}`, t('Back to the section', 'ഭാഗത്തിലേക്ക്'))}`,
  })));
}

/* ---------- Practice ---------- */

function practiceView() {
  const passed = store.passedCount(state, SECTIONS);
  const drills = unlockedGenerators(state, SECTIONS);
  const due = store.dueIds(state).length;
  const mockOpen = passed >= MOCK_UNLOCK_AFTER;
  return `<header><h1>${t('Practice', 'പരിശീലനം')}</h1></header>
    <section class="hero"><div class="grow"><p class="hero-line">${t('Daily practice', 'ദിവസ പരിശീലനം')}</p><p>${t('20 mixed questions. Do it every day.', 'പലവിഷയങ്ങളിൽ നിന്ന് 20 ചോദ്യങ്ങൾ. എല്ലാ ദിവസവും ചെയ്യുക.')}</p></div>${link('#/daily', `▶ ${t('Start', 'തുടങ്ങുക')}`)}</section>
    <div class="list">
      ${item('#/papers', '📝', t('Previous question papers', 'മുൻ ചോദ്യപേപ്പറുകൾ'), t('Real police constable papers from 2024, 2025 and 2026.', '2024, 2025, 2026 വർഷങ്ങളിലെ യഥാർത്ഥ പോലീസ് കോൺസ്റ്റബിൾ ചോദ്യപേപ്പറുകൾ.'))}
      ${item('#/revision', '🔁', t('Revision', 'റിവിഷൻ'), t(`${due} due today. Questions you got wrong and your saved cards.`, `ഇന്ന് ${due} എണ്ണം. തെറ്റിയ ചോദ്യങ്ങളും നിങ്ങൾ സേവ് ചെയ്ത കാർഡുകളും.`))}
      ${item('#/current', '🗞', t('Current affairs', 'ആനുകാലികം'), t(`Verified notes and ${currentQuestions.length} questions.`, `പരിശോധിച്ച കുറിപ്പുകളും ${currentQuestions.length} ചോദ്യങ്ങളും.`))}
      ${item(mockOpen ? '#/mock' : '', mockOpen ? '⏱' : '🔒', t('Full mock test', 'സമ്പൂർണ്ണ മോക്ക് ടെസ്റ്റ്'), mockOpen ? t(`${exam.MOCK.questions} questions in the official marks pattern, ${exam.MOCK.minutes} minutes, −1/3 for a wrong answer.`, `ഔദ്യോഗിക മാർക്ക് ക്രമത്തിൽ ${exam.MOCK.questions} ചോദ്യങ്ങൾ, ${exam.MOCK.minutes} മിനിറ്റ്, തെറ്റിന് −1/3.`) : t(`Opens after Stage 1 (${passed}/${MOCK_UNLOCK_AFTER} sections passed).`, `ഘട്ടം 1 കഴിഞ്ഞാൽ തുറക്കും (${MOCK_UNLOCK_AFTER}-ൽ ${passed} ഭാഗം വിജയിച്ചു).`))}
    </div>
    <div class="card"><h2>${t('Unlimited maths and reasoning', 'ഗണിതം, റീസണിങ്: എത്രയും ചോദ്യങ്ങൾ')}</h2><p>${t('New numbers every time. More types open as you pass sections.', 'ഓരോ തവണയും പുതിയ സംഖ്യകൾ. ഭാഗങ്ങൾ വിജയിക്കുമ്പോൾ കൂടുതൽ തരങ്ങൾ തുറക്കും.')}</p>
      <div class="chips">${GENERATORS.map(g => (drills.includes(g) ? link(`#/drill/${g.id}`, t(g.label, g.ml), 'chip') : `<span class="chip locked">🔒 ${t(g.label, g.ml)}</span>`)).join('')}</div></div>`;
}

function dailyView() {
  const date = store.today();
  return quizView(session(`daily-${date}`, () => ({
    title: () => t('Daily practice', 'ദിവസ പരിശീലനം'),
    items: buildDaily(state, SECTIONS, currentQuestions, { papers: PAPERS }),
    instant: true,
    onFinish: r => { store.dayRecord(state, date).daily = { score: r.correct, total: r.correct + r.wrong + r.skipped }; },
    after: () => `<p class="tip">🔥 ${t(`${store.streak(state)} day streak.`, `തുടർച്ചയായി ${store.streak(state)} ദിവസം.`)}</p>${button('retry', t('Another set', 'അടുത്ത സെറ്റ്'), 'btn', `data-key="daily-${date}"`)} ${link('#/', t('Back to today', 'ഇന്നത്തെ പേജിലേക്ക്'))}`,
  })));
}

function revisionView() {
  const due = store.dueIds(state);
  const card = state.cards.find(c => due.includes(c.id));
  const heading = t('Revision', 'റിവിഷൻ');
  if (card && !sessions.has('revision')) {
    return `<header><h1>${t('Revision: your cards', 'റിവിഷൻ: നിങ്ങളുടെ കാർഡുകൾ')}</h1></header>
      <div class="card"><p class="question">${esc(card.q)}</p>
        ${card.shown ? `<p class="tip">${esc(card.a)}</p><div class="row">${button('card', t('Not yet', 'ഓർമ്മയില്ല'), 'btn', `data-id="${esc(card.id)}" data-ok="0"`)}${button('card', t('I knew it', 'അറിയാമായിരുന്നു'), 'btn primary', `data-id="${esc(card.id)}" data-ok="1"`)}</div>`
          : button('show-card', t('Show answer', 'ഉത്തരം കാണുക'), 'btn primary', `data-id="${esc(card.id)}"`)}
      </div>`;
  }
  const all = [...SECTIONS.flatMap(s => sectionItems(s)), ...currentItems(currentQuestions), ...PAPERS.flatMap(p => paperItems(p, SECTIONS))];
  const byId = new Map(all.map(i => [i.id, i]));
  const items = due.map(id => byId.get(id)).filter(Boolean).slice(0, 25);
  if (!items.length && !sessions.has('revision')) return `<header><h1>${heading}</h1></header><div class="card center"><p class="big">✓</p><p>${t('Nothing to revise now. Wrong answers will appear here.', 'ഇപ്പോൾ ആവർത്തിക്കാൻ ഒന്നുമില്ല. തെറ്റുന്ന ചോദ്യങ്ങൾ ഇവിടെ വരും.')}</p></div>`;
  return quizView(session('revision', () => ({
    title: () => t('Revision', 'റിവിഷൻ'), items, instant: true,
    after: () => button('retry', t('Continue', 'തുടരുക'), 'btn', 'data-key="revision"'),
  })));
}

function drillView(id) {
  const generator = unlockedGenerators(state, SECTIONS).find(g => g.id === id);
  if (!generator) return locked(t('This drill opens when you reach its section.', 'ബന്ധപ്പെട്ട ഭാഗത്ത് എത്തുമ്പോൾ ഈ പരിശീലനം തുറക്കും.'));
  return quizView(session(`drill-${id}`, () => ({
    title: () => t(generator.label, generator.ml),
    items: Array.from({ length: 10 }, () => generated(generator)),
    instant: true,
    after: () => `${button('retry', t('10 more', 'ഇനിയും 10'), 'btn primary', `data-key="drill-${id}"`)} ${link('#/practice', t('Back', 'തിരികെ'))}`,
  })));
}

function mockView() {
  if (store.passedCount(state, SECTIONS) < MOCK_UNLOCK_AFTER) return locked(t('Mock tests open after you pass all Stage 1 sections.', 'ഘട്ടം 1-ലെ എല്ലാ ഭാഗങ്ങളും വിജയിച്ചാൽ മോക്ക് ടെസ്റ്റ് തുറക്കും.'));
  const s = sessions.get('mock');
  if (s) return quizView(s);
  return `<header><h1>${t('Mock test', 'മോക്ക് ടെസ്റ്റ്')}</h1></header>
    <div class="card"><p>${t(`${exam.MOCK.questions} questions · ${exam.MOCK.minutes} minutes · +1 correct, −1/3 wrong.`, `${exam.MOCK.questions} ചോദ്യങ്ങൾ · ${exam.MOCK.minutes} മിനിറ്റ് · ശരിയുത്തരം +1, തെറ്റിന് −1/3.`)}</p>
      <p class="muted">${t('The paper follows the official marks split and includes topics you may not have studied yet. Do not reload the page during the test.', 'ഔദ്യോഗിക മാർക്ക് ക്രമത്തിലാണ് ചോദ്യങ്ങൾ; നിങ്ങൾ ഇതുവരെ പഠിക്കാത്ത ഭാഗങ്ങളും വരാം. പരീക്ഷയ്ക്കിടെ പേജ് റീലോഡ് ചെയ്യരുത്.')}</p>
      ${button('start-mock', t('Start now', 'ഇപ്പോൾ തുടങ്ങുക'), 'btn primary wide')}</div>
    ${state.mocks.length ? `<div class="card"><h2>${t('Past scores', 'മുൻ സ്കോറുകൾ')}</h2><div class="table-wrap"><table><thead><tr><th>${t('Date', 'തീയതി')}</th><th>${t('Paper', 'പേപ്പർ')}</th><th>${t('Score', 'സ്കോർ')}</th><th>${t('Right', 'ശരി')}</th><th>${t('Wrong', 'തെറ്റ്')}</th></tr></thead><tbody>${[...state.mocks].reverse().map(m => `<tr><td>${niceDate(m.date)}</td><td>${m.paper ? esc(String(m.paper).replace('-', '/')) : t('Mock', 'മോക്ക്')}</td><td>${esc(m.score)}/${esc(m.total)}</td><td>${esc(m.correct)}</td><td>${esc(m.wrong)}</td></tr>`).join('')}</tbody></table></div></div>` : ''}`;
}

function currentView() {
  const topics = t(currentTopics, ML.current?.topics);
  return `<header><h1>${t('Current affairs', 'ആനുകാലിക വിവരങ്ങൾ')}</h1><p class="muted">${t(`Checked on ${niceDate(VERIFIED_ON)}. For anything newer use the News page.`, `${niceDate(VERIFIED_ON)}-ന് പരിശോധിച്ചത്. പുതിയ വിവരങ്ങൾക്ക് വാർത്താ പേജ് നോക്കുക.`)}</p></header>
    <div class="row">${link('#/current-quiz', t(`Take the ${currentQuestions.length}-question quiz`, `${currentQuestions.length} ചോദ്യങ്ങളുടെ ക്വിസ് എഴുതുക`), 'btn primary')}${link('#/news', t('Live news', 'തത്സമയ വാർത്ത'))}</div>
    ${topics.map(topic => `<article class="card lesson"><h2>${esc(topic.title)}</h2>${renderMarkup(topic.body)}</article>`).join('')}`;
}

function currentQuizView() {
  return quizView(session('current', () => ({
    title: () => t('Current affairs quiz', 'ആനുകാലിക ക്വിസ്'), items: shuffle(currentItems(currentQuestions)), instant: true,
    after: () => button('retry', t('Again', 'വീണ്ടും'), 'btn', 'data-key="current"'),
  })));
}

/* ---------- News ---------- */

const NEWS_CATS = {
  kerala: ['Kerala', 'കേരളം'], india: ['India', 'ഇന്ത്യ'], world: ['World', 'ലോകം'],
  sport: ['Sports', 'കായികം'], science: ['Science', 'ശാസ്ത്രം, സാങ്കേതികം'],
};
const newsKey = () => `${getLang()}:${news.cat}`;

async function loadNews(cat, refresh = false) {
  const lang = getLang();
  const key = `${lang}:${cat}`;
  news.error[key] = '';
  try {
    const res = await fetch(`/api/news?cat=${cat}&lang=${lang}${refresh ? '&refresh=1' : ''}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    news.data[key] = data;
  } catch (error) {
    news.error[key] = error.message || t('Could not reach the app server.', 'ആപ്പ് സെർവറുമായി ബന്ധപ്പെടാൻ കഴിഞ്ഞില്ല.');
  }
  if (route().name === 'news') render();
}

function newsView(cat) {
  news.cat = NEWS_CATS[cat] ? cat : news.cat;
  const data = news.data[newsKey()];
  const error = news.error[newsKey()];
  if (!data && error === undefined) {
    news.error[newsKey()] = '';
    loadNews(news.cat);
  }
  const read = state.days[store.today()]?.news;
  return `<header><h1>${t('News', 'വാർത്ത')}</h1><p class="muted">${t('Live headlines from The Hindu.', 'News18 Kerala-യിൽ നിന്നുള്ള തത്സമയ തലക്കെട്ടുകൾ.')} ${t('Look for appointments, awards, schemes, sports results and Kerala events.', 'നിയമനങ്ങൾ, പുരസ്കാരങ്ങൾ, പദ്ധതികൾ, കായിക ഫലങ്ങൾ, കേരള സംഭവങ്ങൾ എന്നിവ ശ്രദ്ധിക്കുക.')}</p></header>
    <div class="chips">${Object.entries(NEWS_CATS).map(([key, [en, ml]]) => link(`#/news/${key}`, t(en, ml), `chip ${key === news.cat ? 'active' : ''}`)).join('')}</div>
    <div class="row">${button('refresh-news', t('Refresh', 'പുതുക്കുക'))}${read ? `<span>✓ ${t('Today’s news done', 'ഇന്നത്തെ വാർത്ത വായിച്ചു')}</span>` : button('news-read', t('I have read today’s news', 'ഇന്നത്തെ വാർത്ത വായിച്ചു'), 'btn primary')}</div>
    ${error ? `<div class="card bad">${t('Could not load news', 'വാർത്ത ലഭിച്ചില്ല')}: ${esc(error)} ${t('Check your internet connection and press Refresh.', 'ഇന്റർനെറ്റ് പരിശോധിച്ച് “പുതുക്കുക” അമർത്തുക.')}</div>` : ''}
    ${!data && !error ? `<div class="card">${t('Loading…', 'ലോഡ് ചെയ്യുന്നു…')}</div>` : ''}
    ${data?.stale ? `<p class="muted">${t('Offline: showing the last saved headlines.', 'ഓഫ്‌ലൈൻ: അവസാനം സേവ് ചെയ്ത വാർത്തകളാണ് കാണുന്നത്.')}</p>` : ''}
    ${(data?.items ?? []).map((item, i) => `<article class="card news">
      <h3>${external(item.link, esc(item.title))}</h3>
      <p>${esc(item.summary)}</p><p class="muted">${esc(item.date.replace(/ \+0530$/, ''))}</p>
      ${news.saving === `${news.cat}-${i}` ? `<form data-form="card">
          <label>${t('Your question', 'നിങ്ങളുടെ ചോദ്യം')}<input name="q" required placeholder="${t('Example: Who was appointed as …?', 'ഉദാ: … ആയി നിയമിതനായത് ആര്?')}"></label>
          <label>${t('Answer', 'ഉത്തരം')}<textarea name="a" required rows="2">${esc(item.title)}</textarea></label>
          <button class="btn primary">${t('Save card', 'കാർഡ് സേവ് ചെയ്യുക')}</button></form>`
        : button('save-news', t('+ Make a revision card', '+ റിവിഷൻ കാർഡ് ഉണ്ടാക്കുക'), 'btn small', `data-key="${news.cat}-${i}"`)}
    </article>`).join('')}`;
}

/* ---------- Notifications ---------- */

async function loadPosts(refresh = false) {
  live.loading = true;
  try {
    const res = await fetch(`/api/notifications${refresh ? '?refresh=1' : ''}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    Object.assign(live, { posts: data.posts, fetchedAt: data.fetchedAt, stale: Boolean(data.stale), error: '' });
    const uniformed = data.posts.filter(p => p.uniformed);
    if (!state.seenPosts.length) {
      // The empty entry records that the first check happened, even if it found nothing.
      state.seenPosts = ['', ...uniformed.map(p => p.cat)];
      save();
    }
    for (const post of newPosts()) {
      const key = `post-${post.cat}`;
      if (state.reminders.enabled && !state.fired[key] && await showNotification(t('New PSC notification', 'പുതിയ PSC വിജ്ഞാപനം'), `${post.title} (Cat. ${post.cat})`)) {
        state.fired[key] = store.today();
        save();
      }
    }
  } catch (error) {
    live.error = error.message || t('Could not reach the app server.', 'ആപ്പ് സെർവറുമായി ബന്ധപ്പെടാൻ കഴിഞ്ഞില്ല.');
  }
  live.loading = false;
  if (['home', 'notifications'].includes(route().name)) render();
}

function notificationsView() {
  const fresh = new Set(newPosts().map(p => p.cat));
  const shown = (live.posts ?? []).filter(p => live.showAll || p.uniformed);
  const card = post => {
    const left = daysLeft(post.lastDate);
    const check = store.eligibility(post, state.profile);
    const text = postText(post);
    const verdict = check.problems.length ? `<p class="bad-text">✗ ${check.problems.map(esc).join(' ')}</p>`
      : check.missing.length ? `<p class="muted">${t(`Add your ${check.missing.join(', ')} in Settings to check eligibility.`, `യോഗ്യത പരിശോധിക്കാൻ സെറ്റിങ്സിൽ ${check.missing.join(', ')} ചേർക്കുക.`)}</p>`
      : `<p class="ok-text">✓ ${t('Age and measurements fit', 'പ്രായവും ശാരീരിക അളവുകളും യോജിക്കുന്നു')}${post.community ? t(`, only if you belong to: ${esc(text.community)}`, `; പക്ഷേ ഈ സമുദായത്തിൽ പെട്ടവർക്ക് മാത്രം: ${esc(text.community)}`) : ''}. ${t('Also confirm the qualification.', 'വിദ്യാഭ്യാസ യോഗ്യതയും ഉറപ്പാക്കുക.')}</p>`;
    const height = `${t('Height', 'ഉയരം')}: ${post.height.general} ${unit('cm')}${post.height.scst ? ` (SC/ST ${post.height.scst})` : ''}`;
    const chest = post.chest ? ` · ${t('Chest', 'നെഞ്ചളവ്')}: ${post.chest.general} ${unit('cm')} + 5 ${unit('cm')} ${t('expansion', 'വികാസം')} (SC/ST ${post.chest.scst})` : '';
    return `<article class="card ${left < 0 ? 'faded' : ''}">
      <h3>${esc(text.title)}</h3>
      <p><strong>Cat. ${esc(post.cat)}</strong> · ${left < 0 ? t('Closed', 'അപേക്ഷാ സമയം കഴിഞ്ഞു') : t(`Last date ${niceDate(post.lastDate)} (${left} days left)`, `അവസാന തീയതി ${niceDate(post.lastDate)} (ഇനി ${left} ദിവസം)`)}</p>
      <p>${esc(text.qualification)}<br>${t('Age', 'പ്രായം')}: ${esc(text.age)}<br>${height}${chest}<br>${t('Pay', 'ശമ്പളം')}: ${esc(post.pay)}</p>
      <ul>${text.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
      ${verdict}
      <p>${external(post.url, t('Official notification (PDF)', 'ഔദ്യോഗിക വിജ്ഞാപനം (PDF)'))}</p>
      ${left < 0 ? '' : `<label class="check"><input type="checkbox" data-change="applied" data-cat="${esc(post.cat)}" ${state.applied[post.cat] ? 'checked' : ''}> ${t('I have applied', 'ഞാൻ അപേക്ഷിച്ചു')}</label>`}
    </article>`;
  };
  return `<header><h1>${t('Notifications', 'വിജ്ഞാപനങ്ങൾ')}</h1><p class="muted">${t('Always confirm on', 'എന്തും ചെയ്യുന്നതിന് മുമ്പ്')} ${external('https://www.keralapsc.gov.in/notifications', 'keralapsc.gov.in')} ${t('before acting.', '-ൽ ഉറപ്പാക്കുക.')}</p></header>
    <div class="card"><div class="row"><h2>${t('Live from the PSC site', 'PSC സൈറ്റിൽ നിന്ന് നേരിട്ട്')}</h2>${button('refresh-posts', live.loading ? t('Checking…', 'പരിശോധിക്കുന്നു…') : t('Check now', 'ഇപ്പോൾ പരിശോധിക്കുക'))}</div>
      ${live.error ? `<p class="bad-text">${t('Could not check', 'പരിശോധിക്കാൻ കഴിഞ്ഞില്ല')}: ${esc(live.error)}</p>` : ''}
      ${live.fetchedAt ? `<p class="muted">${t('Last checked', 'അവസാനം പരിശോധിച്ചത്')} ${esc(new Date(live.fetchedAt).toLocaleString(t('en-IN', 'ml-IN')))}${live.stale ? t(' (offline copy)', ' (ഓഫ്‌ലൈൻ പകർപ്പ്)') : ''}. ${t('Gazettes still open for applications.', 'അപേക്ഷ സ്വീകരിക്കുന്ന ഗസറ്റുകൾ.')}</p>` : ''}
      <label class="check"><input type="checkbox" data-change="show-all" ${live.showAll ? 'checked' : ''}> ${t('Show all posts, not only uniformed forces', 'യൂണിഫോം സേനകൾ മാത്രമല്ല, എല്ലാ തസ്തികകളും കാണിക്കുക')}</label>
      <ul class="posts">${shown.map(p => `<li>${fresh.has(p.cat) ? `<span class="badge">${t('NEW', 'പുതിയത്')}</span> ` : ''}${external(p.url, esc(p.title))}<small>Cat. ${esc(p.cat)}${p.lastDate ? ` · ${t('last date', 'അവസാന തീയതി')} ${niceDate(p.lastDate)}` : ''}</small></li>`).join('')}</ul>
      ${live.posts && !shown.length ? `<p>${t('No uniformed-force posts in the open gazettes.', 'നിലവിലെ ഗസറ്റുകളിൽ യൂണിഫോം സേനാ തസ്തികകളില്ല.')}</p>` : ''}
      ${fresh.size ? button('seen-posts', t('Mark all as seen', 'എല്ലാം കണ്ടതായി രേഖപ്പെടുത്തുക')) : ''}
    </div>
    <h2>${t(`Details checked on ${niceDate(exam.SNAPSHOT_DATE)}`, `${niceDate(exam.SNAPSHOT_DATE)}-ന് പരിശോധിച്ച വിശദാംശങ്ങൾ`)}</h2>
    ${exam.NOTIFICATIONS.map(card).join('')}
    <div class="card"><h2>${t('How to apply', 'എങ്ങനെ അപേക്ഷിക്കാം')}</h2><ol>${t(exam.APPLY_STEPS, examMl.applySteps).map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
    <div class="card"><h2>${t('Selection process (Police Constable)', 'തിരഞ്ഞെടുപ്പ് രീതി (പോലീസ് കോൺസ്റ്റബിൾ)')}</h2><ol>${t(exam.SELECTION, examMl.selection).map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`;
}

/* ---------- Fitness ---------- */

function workoutToday() {
  const { start } = state.fitness;
  if (!start) return null;
  const elapsed = Math.max(0, store.daysBetween(start, store.today()));
  const phases = t(exam.WORKOUT, examMl.workout)[state.profile.gender];
  const week = Math.floor(elapsed / 7) + 1;
  const phase = phases[Math.min(phases.length - 1, Math.floor((week - 1) / 4))];
  const weekday = (new Date().getDay() + 6) % 7;
  return { week, phase, exercises: phase.days[weekday], rest: weekday === 6 };
}

const showValue = (event, value) => {
  if (event.id === 'm1500') return `${Math.floor(value / 60)}:${String(Math.round(value % 60)).padStart(2, '0')}`;
  return `${Math.round(value * 100) / 100} ${unit(event.unit)}`;
};

function fitnessView() {
  const set = petSet();
  const { rows, passed } = store.petSummary(set.events, state.fitness.log);
  const date = store.today();
  const plan = workoutToday();
  const ticked = state.fitness.done[date] ?? [];
  const done = state.days[date]?.workout;
  return `<header><h1>${t('Fitness', 'കായികക്ഷമത')}</h1><p class="muted">${t(`Physical test for ${set.label.toLowerCase()} (change in Settings).`, `${set.label}ക്കുള്ള കായിക പരീക്ഷ (സെറ്റിങ്സിൽ മാറ്റാം).`)}</p></header>
    <p class="tip">${esc(t(exam.SAFETY, examMl.safety))}</p>
    <div class="card">${plan ? `<h2>${t(`Today · week ${plan.week}`, `ഇന്ന് · ആഴ്ച ${plan.week}`)}</h2><p class="muted">${esc(plan.phase.name)}</p>
        ${plan.rest ? '' : `<p>${esc(t(exam.WARMUP, examMl.warmup))}</p>`}
        ${plan.exercises.map((x, i) => `<label class="check"><input type="checkbox" data-change="exercise" data-index="${i}" ${ticked.includes(i) ? 'checked' : ''}> ${esc(x)}</label>`).join('')}
        ${plan.rest ? '' : `<p>${esc(t(exam.COOLDOWN, examMl.cooldown))}</p>`}
        ${done ? `<p class="ok-text">✓ ${t('Workout done today', 'ഇന്നത്തെ വ്യായാമം തീർത്തു')}</p>` : button('workout-done', t('Mark today’s workout done', 'ഇന്നത്തെ വ്യായാമം തീർത്തു എന്ന് രേഖപ്പെടുത്തുക'), 'btn primary wide')}
        ${button('restart-plan', t('Restart plan from week 1', 'ആഴ്ച 1 മുതൽ വീണ്ടും തുടങ്ങുക'), 'btn small')}`
      : `<h2>${t('12-week training plan', '12 ആഴ്ചത്തെ പരിശീലന പദ്ധതി')}</h2><p>${t('Three 4-week phases, six training days and one rest day each week.', '4 ആഴ്ച വീതമുള്ള മൂന്ന് ഘട്ടങ്ങൾ; ആഴ്ചയിൽ ആറ് ദിവസം പരിശീലനം, ഒരു ദിവസം വിശ്രമം.')}</p>${button('start-plan', t('Start my plan today', 'ഇന്ന് മുതൽ തുടങ്ങുക'), 'btn primary wide')}`}
    </div>
    <div class="card"><h2>${t(`Am I ready? ${passed} of 8 events`, `ഞാൻ തയ്യാറാണോ? 8-ൽ ${passed} ഇനം`)}</h2>${bar(Math.min(passed, set.required), set.required)}
      <p>${passed >= set.required ? t('✓ You meet the minimum of 5 events. Keep a margin for test day.', '✓ കുറഞ്ഞത് 5 ഇനം എന്ന നിബന്ധന നിങ്ങൾ പാലിക്കുന്നു. പരീക്ഷാ ദിവസത്തേക്ക് കുറച്ചുകൂടി മെച്ചപ്പെടുത്തുക.') : t(`Pass ${set.required - passed} more event(s) to reach the minimum of 5.`, `കുറഞ്ഞത് 5 ഇനം ആകാൻ ഇനി ${set.required - passed} ഇനം കൂടി വിജയിക്കണം.`)}</p>
      <div class="table-wrap"><table><thead><tr><th>${t('Event', 'ഇനം')}</th><th>${t('Need', 'വേണ്ടത്')}</th><th>${t('Your best', 'നിങ്ങളുടെ മികച്ചത്')}</th></tr></thead><tbody>
      ${rows.map(({ event, best, passed: ok }) => `<tr class="${ok ? 'ok' : ''}"><td>${esc(event.name)}</td><td>${showValue(event, event.target)}${event.better === 'low' ? t(' or less', '-ൽ താഴെ/സമം') : ''}</td><td>${best === null ? '—' : `${showValue(event, best)} ${ok ? '✓' : ''}`}</td></tr>`).join('')}
      </tbody></table></div></div>
    <div class="card"><h2>${t('Record a result', 'ഫലം രേഖപ്പെടുത്തുക')}</h2>
      <form data-form="result">
        <label>${t('Event', 'ഇനം')}<select name="event">${set.events.map(e => `<option value="${e.id}">${esc(e.name)} (${unitInput(e)})</option>`).join('')}</select></label>
        <label>${t('Result', 'ഫലം')}<input name="value" required inputmode="decimal" placeholder="${t('e.g. 14.6, 430 or 5:50', 'ഉദാ: 14.6, 430 അല്ലെങ്കിൽ 5:50')}"></label>
        <button class="btn primary">${t('Save', 'സേവ്')}</button>
      </form>
      <ul class="posts">${state.fitness.log.map((entry, i) => ({ entry, i })).filter(({ entry }) => set.events.some(e => e.id === entry.event)).reverse().slice(0, 12)
        .map(({ entry, i }) => { const event = set.events.find(e => e.id === entry.event); return `<li>${niceDate(entry.date)} · ${esc(event.name)}: <strong>${showValue(event, entry.value)}</strong> ${button('delete-result', '✕', 'icon', `data-index="${i}" aria-label="${t('Delete result', 'ഫലം നീക്കം ചെയ്യുക')}"`)}</li>`; }).join('')}</ul>
    </div>`;
}

/* ---------- Guide, more, settings ---------- */

/** How many questions each study section had in the previous papers held in the app. */
function askedCard() {
  const counts = new Map();
  for (const paper of PAPERS) {
    for (const item of paperItems(paper, SECTIONS)) counts.set(item.section, (counts.get(item.section) ?? 0) + 1);
  }
  const rows = SECTIONS.map(s => [titleOf(s), counts.get(s.id) ?? 0]);
  rows.push([t('Current affairs', 'ആനുകാലികം'), counts.get('current') ?? 0]);
  rows.sort((a, b) => b[1] - a[1]);
  return `<div class="card"><h2>${t('What the last three papers asked', 'കഴിഞ്ഞ മൂന്ന് പേപ്പറുകളിൽ ചോദിച്ചത്')}</h2>
    <p class="muted">${t('Number of questions from each topic (2024, 2025 and 2026 police constable papers).', 'ഓരോ വിഷയത്തിൽ നിന്നും വന്ന ചോദ്യങ്ങളുടെ എണ്ണം (2024, 2025, 2026 പോലീസ് കോൺസ്റ്റബിൾ പേപ്പറുകൾ).')}</p>
    <div class="table-wrap"><table><tbody>${rows.map(([name, n]) => `<tr><td>${esc(name)}</td><td>${n}</td></tr>`).join('')}</tbody></table></div></div>`;
}

function guideView() {
  return `<header><h1>${t('Exam guide', 'പരീക്ഷാ വഴികാട്ടി')}</h1><p class="muted">${t('Police Constable (Armed Police Battalion) and Woman Police Constable', 'പോലീസ് കോൺസ്റ്റബിൾ (ആംഡ് പോലീസ് ബറ്റാലിയൻ), വനിതാ പോലീസ് കോൺസ്റ്റബിൾ')}</p></header>
    ${t(exam.GUIDE, examMl.guide).map(g => `<article class="card lesson"><h2>${esc(g.title)}</h2>${renderMarkup(g.body)}</article>`).join('')}
    ${askedCard()}
    <div class="card"><h2>${t('Official syllabus and marks', 'ഔദ്യോഗിക സിലബസും മാർക്കും')}</h2><div class="table-wrap"><table><thead><tr><th>${t('Subject', 'വിഷയം')}</th><th>${t('Marks', 'മാർക്ക്')}</th></tr></thead><tbody>
      ${exam.PARTS.map(p => `<tr><td><small>${esc(t(p.group, examMl.groups[p.group]))}</small> ${esc(partLabel(p))}</td><td>${p.marks}</td></tr>`).join('')}
      <tr><td><strong>${t('Total', 'ആകെ')}</strong></td><td><strong>${exam.PARTS.reduce((n, p) => n + p.marks, 0)}</strong></td></tr></tbody></table></div>
      <p>${external(exam.SYLLABUS_URL, t('Official syllabus PDF (Malayalam)', 'ഔദ്യോഗിക സിലബസ് PDF'))}</p>
      <p class="muted">${t('This is the syllabus published for the previous Police Constable exam. PSC may publish a new one for the next exam; check before the test.', 'കഴിഞ്ഞ പോലീസ് കോൺസ്റ്റബിൾ പരീക്ഷയ്ക്ക് പ്രസിദ്ധീകരിച്ച സിലബസാണിത്. അടുത്ത പരീക്ഷയ്ക്ക് PSC പുതിയത് പ്രസിദ്ധീകരിക്കാം; പരീക്ഷയ്ക്ക് മുമ്പ് പരിശോധിക്കുക.')}</p></div>`;
}

function moreView() {
  return `<header><h1>${t('More', 'കൂടുതൽ')}</h1></header><div class="list">${[
    ['#/papers', '📝', t('Previous question papers', 'മുൻ ചോദ്യപേപ്പറുകൾ'), t('2024 to 2026 police constable papers', '2024 മുതൽ 2026 വരെയുള്ള പോലീസ് കോൺസ്റ്റബിൾ പേപ്പറുകൾ')],
    ['#/notifications', '📢', t('Notifications', 'വിജ്ഞാപനങ്ങൾ'), t('Police and uniformed-force openings', 'പോലീസ്, യൂണിഫോം സേനാ ഒഴിവുകൾ')],
    ['#/current', '🗞', t('Current affairs', 'ആനുകാലികം'), t('Verified notes and quiz', 'പരിശോധിച്ച കുറിപ്പുകളും ക്വിസും')],
    ['#/guide', '🎯', t('Exam guide', 'പരീക്ഷാ വഴികാട്ടി'), t('Pattern, syllabus and strategy', 'പരീക്ഷാ രീതി, സിലബസ്, തയ്യാറെടുപ്പ്')],
    ['#/settings', '⚙️', t('Settings', 'സെറ്റിങ്സ്'), t('Language, profile, reminders and backup', 'ഭാഷ, വിവരങ്ങൾ, ഓർമ്മപ്പെടുത്തൽ, ബാക്കപ്പ്')],
  ].map(row => item(...row)).join('')}</div>`;
}

function settingsView() {
  const p = state.profile;
  const r = state.reminders;
  const option = (value, label, current) => `<option value="${value}" ${value === current ? 'selected' : ''}>${label}</option>`;
  const permission = typeof Notification === 'undefined' ? 'unsupported' : Notification.permission;
  const permissionText = { granted: t('allowed', 'അനുവദിച്ചു'), denied: t('blocked', 'തടഞ്ഞു'), default: t('not asked yet', 'ഇതുവരെ ചോദിച്ചിട്ടില്ല'), unsupported: t('not supported', 'ഈ ബ്രൗസറിൽ ഇല്ല') }[permission];
  return `<header><h1>${t('Settings', 'സെറ്റിങ്സ്')}</h1></header>
    <div class="card"><h2>Language / ഭാഷ</h2><label>App language / ആപ്പിന്റെ ഭാഷ<select data-change="language">${option('ml', 'മലയാളം', getLang())}${option('en', 'English', getLang())}</select></label></div>
    <div class="card"><h2>${t('My profile', 'എന്റെ വിവരങ്ങൾ')}</h2><form data-form="profile">
      <label>${t('Gender', 'ലിംഗം')}<select name="gender">${option('male', t('Male', 'പുരുഷൻ'), p.gender)}${option('female', t('Female', 'സ്ത്രീ'), p.gender)}</select></label>
      <label>${t('Category', 'വിഭാഗം')}<select name="category">${option('general', t('General', 'ജനറൽ'), p.category)}${option('obc', 'OBC', p.category)}${option('scst', 'SC / ST', p.category)}</select></label>
      <label>${t('Date of birth', 'ജനനത്തീയതി')}<input type="date" name="dob" value="${esc(p.dob)}"></label>
      <label>${t('Height (cm)', 'ഉയരം (സെ.മീ.)')}<input type="number" name="height" min="100" max="230" step="0.1" value="${esc(p.height)}"></label>
      <label>${t('Chest, not expanded (cm)', 'നെഞ്ചളവ്, വികസിപ്പിക്കാതെ (സെ.മീ.)')}<input type="number" name="chest" min="50" max="150" step="0.1" value="${esc(p.chest)}"></label>
      <label>${t('My target exam date', 'ലക്ഷ്യ പരീക്ഷാ തീയതി')}<input type="date" name="examDate" value="${esc(p.examDate)}"></label>
      <button class="btn primary">${t('Save profile', 'വിവരങ്ങൾ സേവ് ചെയ്യുക')}</button></form></div>
    <div class="card"><h2>${t('Reminders', 'ഓർമ്മപ്പെടുത്തൽ')}</h2><form data-form="reminders">
      <label class="check"><input type="checkbox" name="enabled" ${r.enabled ? 'checked' : ''}> ${t('Remind me every day', 'എല്ലാ ദിവസവും ഓർമ്മിപ്പിക്കുക')}</label>
      <label>${t('Study time', 'പഠന സമയം')}<input type="time" name="study" value="${esc(r.study)}" required></label>
      <label>${t('Workout time', 'വ്യായാമ സമയം')}<input type="time" name="workout" value="${esc(r.workout)}" required></label>
      <button class="btn primary">${t('Save reminders', 'ഓർമ്മപ്പെടുത്തൽ സേവ് ചെയ്യുക')}</button></form>
      <p class="muted">${t('Browser notifications', 'ബ്രൗസർ അറിയിപ്പുകൾ')}: ${permissionText}. ${t('They work only while this app is open in a tab', 'ആപ്പ് ഒരു ടാബിൽ തുറന്നിരിക്കുമ്പോൾ മാത്രമേ അവ വരൂ')}${window.isSecureContext ? '' : t(', and not over a Wi-Fi address like this one', ', ഇതുപോലുള്ള Wi-Fi വിലാസത്തിൽ വരില്ല')}.</p>
      <p>${t('<strong>To be reminded when the app is closed</strong>, download the calendar file and open it on your phone or Mac. It adds daily alarms and the application last dates. If you change the times, delete the old entries first.', '<strong>ആപ്പ് അടച്ചിരിക്കുമ്പോഴും ഓർമ്മപ്പെടുത്താൻ</strong>, കലണ്ടർ ഫയൽ ഡൗൺലോഡ് ചെയ്ത് ഫോണിലോ Mac-ലോ തുറക്കുക. ദിവസേനയുള്ള അലാറങ്ങളും അപേക്ഷയുടെ അവസാന തീയതികളും ചേർക്കും. സമയം മാറ്റിയാൽ ആദ്യം പഴയവ നീക്കുക.')}</p>
      <div class="row">${button('ics', t('Download calendar reminders', 'കലണ്ടർ ഓർമ്മപ്പെടുത്തൽ ഡൗൺലോഡ് ചെയ്യുക'), 'btn primary')}${button('test-notification', t('Test notification', 'അറിയിപ്പ് പരീക്ഷിക്കുക'))}</div></div>
    <div class="card"><h2>${t('Backup', 'ബാക്കപ്പ്')}</h2><p>${t('Progress is saved only in this browser. Download a backup now and then, or to move to another device.', 'പുരോഗതി ഈ ബ്രൗസറിൽ മാത്രമാണ് സേവ് ആകുന്നത്. ഇടയ്ക്കിടെ ബാക്കപ്പ് എടുക്കുക; മറ്റൊരു ഉപകരണത്തിലേക്ക് മാറ്റാനും ഇത് ഉപയോഗിക്കാം.')}</p>
      <div class="row">${button('export', t('Download backup', 'ബാക്കപ്പ് ഡൗൺലോഡ്'))}<label class="btn">${t('Restore backup', 'ബാക്കപ്പ് തിരികെ ചേർക്കുക')}<input type="file" accept="application/json" data-change="import" hidden></label></div>
      <p>${button('reset', t('Erase all progress', 'എല്ലാ പുരോഗതിയും മായ്ക്കുക'), 'btn danger')}</p></div>`;
}

/* ---------- Router ---------- */

const ROUTES = {
  home: homeView, study: studyView, section: sectionView, lesson: lessonView, test: testView,
  practice: practiceView, daily: dailyView, revision: revisionView, drill: drillView, mock: mockView,
  papers: papersView, paper: paperView, exam: examView, topic: topicView,
  current: currentView, 'current-quiz': currentQuizView, news: newsView, notifications: notificationsView,
  fitness: fitnessView, guide: guideView, more: moreView, settings: settingsView,
};

const NAV = { section: 'study', lesson: 'study', test: 'study', topic: 'study', daily: 'practice', revision: 'practice', drill: 'practice', mock: 'practice', papers: 'practice', paper: 'practice', exam: 'practice', 'current-quiz': 'practice', current: 'more', notifications: 'more', guide: 'more', settings: 'more' };

function route() {
  const [name = '', ...args] = location.hash.replace(/^#\/?/, '').split('/');
  return { name: Object.hasOwn(ROUTES, name) ? name : 'home', args };
}

const TITLES = {
  home: ['PSC Police Study', 'PSC പോലീസ് പഠനം'], study: ['Study path', 'പഠനവഴി'], practice: ['Practice', 'പരിശീലനം'],
  news: ['News', 'വാർത്ത'], fitness: ['Fitness', 'കായികക്ഷമത'], more: ['More', 'കൂടുതൽ'],
  section: ['Section', 'ഭാഗം'], lesson: ['Lesson', 'പാഠം'], test: ['Section test', 'ഭാഗ പരീക്ഷ'], topic: ['Previous questions', 'മുൻ ചോദ്യങ്ങൾ'],
  daily: ['Daily practice', 'ദിവസ പരിശീലനം'], revision: ['Revision', 'റിവിഷൻ'], drill: ['Drill', 'പരിശീലനം'], mock: ['Mock test', 'മോക്ക് ടെസ്റ്റ്'],
  papers: ['Previous question papers', 'മുൻ ചോദ്യപേപ്പറുകൾ'], paper: ['Paper practice', 'പേപ്പർ പരിശീലനം'], exam: ['Exam', 'പരീക്ഷ'],
  current: ['Current affairs', 'ആനുകാലികം'], 'current-quiz': ['Quiz', 'ക്വിസ്'], notifications: ['Notifications', 'വിജ്ഞാപനങ്ങൾ'],
  guide: ['Exam guide', 'പരീക്ഷാ വഴികാട്ടി'], settings: ['Settings', 'സെറ്റിങ്സ്'],
};
const TABS = ['home', 'study', 'practice', 'news', 'fitness', 'more'];
// Reading and answering screens hide the tab bar, as phone apps do.
const FOCUS = ['lesson', 'test', 'topic', 'daily', 'revision', 'drill', 'mock', 'paper', 'exam', 'current-quiz'];
let lastTab = '#/';

/** Where the back button leads from a screen. */
function parentOf(name, [id]) {
  if (name === 'section') return '#/study';
  if (['lesson', 'test', 'topic'].includes(name)) return `#/section/${id}`;
  if (['daily', 'revision', 'drill', 'mock'].includes(name)) return '#/practice';
  if (['paper', 'exam'].includes(name)) return '#/papers';
  if (name === 'current-quiz') return '#/current';
  if (['papers', 'current', 'notifications'].includes(name)) return lastTab;
  return '#/more';
}

/** The parts of the app outside the view: top bar, tab bar, page title. */
function renderShell(name) {
  const title = t(...TITLES[name]);
  const back = document.getElementById('back');
  document.documentElement.lang = getLang();
  document.title = t('Kerala PSC Police Study', 'കേരള PSC പോലീസ് പഠനം');
  document.getElementById('app').classList.toggle('focus', FOCUS.includes(name));
  document.getElementById('bar-title').textContent = title;
  back.hidden = TABS.includes(name);
  back.setAttribute('aria-label', t('Back', 'തിരികെ'));
  // Do not show the same heading twice.
  const heading = view.querySelector('header h1');
  if (heading?.textContent.trim() === title) heading.classList.add('sr-only');
  for (const a of document.querySelectorAll('nav a')) {
    a.classList.toggle('active', a.dataset.nav === (NAV[name] ?? name));
    a.querySelector('b').textContent = t(a.dataset.en, a.dataset.ml);
  }
  document.getElementById('lang').textContent = t('മലയാളം', 'English');
}

function render() {
  const { name, args } = route();
  if (TABS.includes(name)) lastTab = name === 'home' ? '#/' : `#/${name}`;
  view.innerHTML = ROUTES[name](...args);
  renderShell(name);
}

/* In-app history, so that back returns to the same place in a list. Entries are numbered,
   which tells a real "back" apart from following a link to an earlier screen. */
let depth = history.state?.depth ?? 0;
history.replaceState({ depth }, '');
const trail = [];
trail[depth] = location.hash || '#/';
const scrolls = new Map();
let replacing = false;

/** Move on without leaving the current screen behind in history. */
function replaceWith(hash) {
  replacing = true;
  location.replace(hash);
}

function setLanguage(value) {
  state.settings.lang = value === 'en' ? 'en' : 'ml';
  setLang(state.settings.lang);
  save();
  render();
}

function download(filename, type, content) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** A timed paper: the mock test or a previous paper written as an exam. */
function startTimed(key, title, items, paper) {
  const s = session(key, () => ({ title, items, instant: false, deadline: Date.now() + exam.MOCK.minutes * 60000 }));
  s.onFinish = r => state.mocks.push({ date: store.today(), score: r.score, total: items.length, correct: r.correct, wrong: r.wrong, ...(paper ? { paper } : {}) });
  s.after = () => button('retry', t('Done', 'കഴിഞ്ഞു'), 'btn', `data-key="${key}"`);
  render();
  view.scrollTop = 0;
}

const ACTIONS = {
  lang: () => setLanguage(getLang() === 'ml' ? 'en' : 'ml'),
  back: () => {
    const { name, args } = route();
    const target = parentOf(name, args);
    if (trail[depth - 1] === target) history.back();
    else location.hash = target;
  },
  'mark-read': el => {
    const section = sectionById(el.dataset.id);
    const lesson = Number(el.dataset.lesson);
    store.markRead(state, section, lesson);
    store.dayRecord(state).lesson = true;
    save();
    replaceWith(lesson + 1 < section.lessons.length ? `#/lesson/${section.id}/${lesson + 1}` : `#/test/${section.id}`);
  },
  answer: el => {
    const s = sessions.get(el.dataset.key);
    if (!s) return;
    const chosen = Number(el.dataset.option);
    const item = s.items[s.pos];
    if (s.instant) {
      if (s.answers[s.pos] !== undefined) return;
      if (!item.generated) store.recordAnswer(state, item.id, chosen === item.answer);
      save();
    }
    s.answers[s.pos] = chosen;
    render();
    if (s.instant) view.querySelector('.tip')?.scrollIntoView({ block: 'nearest' });
  },
  clear: el => {
    const s = sessions.get(el.dataset.key);
    delete s.answers[s.pos];
    render();
  },
  move: el => {
    sessions.get(el.dataset.key).pos = Number(el.dataset.to);
    render();
    view.scrollTop = 0;
  },
  submit: el => {
    const s = sessions.get(el.dataset.key);
    const open = s.items.filter((_, i) => s.answers[i] === undefined).length;
    if (open && !confirm(t(`${open} question(s) not answered. Finish anyway?`, `${open} ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകിയിട്ടില്ല. എങ്കിലും തീർക്കണോ?`))) return;
    finish(s);
  },
  retry: el => {
    sessions.delete(el.dataset.key);
    render();
    view.scrollTop = 0;
  },
  'start-mock': () => {
    startTimed('mock', () => t('Mock test', 'മോക്ക് ടെസ്റ്റ്'), buildMock(SECTIONS, currentQuestions, exam.PARTS, Math.random, PAPERS));
  },
  'start-exam': el => {
    const paper = paperById(el.dataset.id);
    startTimed(`exam-${paper.id}`, () => t(`Paper ${paper.code}`, `പേപ്പർ ${paper.code}`), paperItems(paper, SECTIONS), paper.id);
  },
  'show-card': el => {
    state.cards.find(c => c.id === el.dataset.id).shown = true;
    render();
  },
  card: el => {
    const card = state.cards.find(c => c.id === el.dataset.id);
    delete card.shown;
    const ok = el.dataset.ok === '1';
    store.recordAnswer(state, card.id, ok);
    // A missed card comes back tomorrow instead of looping now.
    if (!ok) state.review[card.id].due = store.addDays(store.today(), 1);
    save();
    render();
  },
  'refresh-news': () => {
    delete news.data[newsKey()];
    loadNews(news.cat, true);
    render();
  },
  'news-read': () => {
    store.dayRecord(state).news = true;
    save();
    render();
  },
  'save-news': el => {
    news.saving = el.dataset.key;
    render();
  },
  'refresh-posts': () => {
    loadPosts(true);
    render();
  },
  'seen-posts': () => {
    state.seenPosts = [...new Set([...state.seenPosts, ...(live.posts ?? []).filter(p => p.uniformed).map(p => p.cat)])];
    save();
    render();
  },
  'start-plan': () => {
    state.fitness.start = store.today();
    save();
    render();
  },
  'restart-plan': () => {
    if (!confirm(t('Start the 12-week plan again from today? Your recorded results are kept.', '12 ആഴ്ചത്തെ പദ്ധതി ഇന്ന് മുതൽ വീണ്ടും തുടങ്ങണോ? രേഖപ്പെടുത്തിയ ഫലങ്ങൾ നിലനിൽക്കും.'))) return;
    state.fitness.start = store.today();
    save();
    render();
  },
  'workout-done': () => {
    store.dayRecord(state).workout = true;
    save();
    render();
  },
  'delete-result': el => {
    state.fitness.log.splice(Number(el.dataset.index), 1);
    save();
    render();
  },
  ics: () => {
    download('psc-reminders.ics', 'text/calendar', buildIcs({ study: state.reminders.study, workout: state.reminders.workout, deadlines: openPosts().filter(p => !p.community && !state.applied[p.cat]).map(postText) }));
    toast(t('Calendar file downloaded. Open it to add the reminders.', 'കലണ്ടർ ഫയൽ ഡൗൺലോഡ് ചെയ്തു. ഓർമ്മപ്പെടുത്തൽ ചേർക്കാൻ അത് തുറക്കുക.'));
  },
  'test-notification': async () => {
    if (typeof Notification === 'undefined') return toast(t('This browser does not support notifications.', 'ഈ ബ്രൗസറിൽ അറിയിപ്പുകൾ ലഭ്യമല്ല.'));
    if (Notification.permission !== 'granted') await Notification.requestPermission();
    const ok = await showNotification(t('PSC study', 'PSC പഠനം'), t('Notifications are working.', 'അറിയിപ്പുകൾ പ്രവർത്തിക്കുന്നു.'));
    if (!ok) toast(t('Notification blocked. Allow notifications for this site in the browser settings.', 'അറിയിപ്പ് തടഞ്ഞിരിക്കുന്നു. ബ്രൗസർ സെറ്റിങ്സിൽ ഈ സൈറ്റിന് അനുവാദം നൽകുക.'));
    render();
  },
  export: () => download(`psc-backup-${store.today()}.json`, 'application/json', JSON.stringify(state)),
  reset: () => {
    if (!confirm(t('This erases all progress, scores, cards and fitness records. Continue?', 'എല്ലാ പുരോഗതിയും സ്കോറുകളും കാർഡുകളും കായിക രേഖകളും മായും. തുടരണോ?'))) return;
    state = { ...store.defaultState(), settings: state.settings };
    sessions.clear();
    save();
    render();
  },
};

const CHANGES = {
  language: el => setLanguage(el.value),
  applied: el => {
    state.applied[el.dataset.cat] = el.checked;
    save();
  },
  'show-all': el => {
    live.showAll = el.checked;
    render();
  },
  exercise: el => {
    const date = store.today();
    const set = new Set(state.fitness.done[date] ?? []);
    set[el.checked ? 'add' : 'delete'](Number(el.dataset.index));
    state.fitness.done[date] = [...set];
    save();
  },
  import: async el => {
    try {
      const raw = JSON.parse(await el.files[0].text());
      if (!raw || typeof raw.sections !== 'object') throw new Error('not a backup');
      if (!confirm(t('Replace your current progress with this backup?', 'ഇപ്പോഴത്തെ പുരോഗതി ഈ ബാക്കപ്പ് കൊണ്ട് മാറ്റണോ?'))) return;
      state = store.normalizeState(raw);
      setLang(state.settings.lang);
      sessions.clear();
      save();
      render();
      toast(t('Backup restored.', 'ബാക്കപ്പ് തിരികെ ചേർത്തു.'));
    } catch {
      toast(t('That file is not a valid backup of this app.', 'ഇത് ഈ ആപ്പിന്റെ ബാക്കപ്പ് ഫയൽ അല്ല.'));
    }
  },
};

const FORMS = {
  card: data => {
    const id = `card:${Date.now().toString(36)}`;
    state.cards.push({ id, q: data.get('q').trim(), a: data.get('a').trim(), date: store.today() });
    state.review[id] = { box: 0, due: store.addDays(store.today(), 1), wrong: 0 };
    news.saving = null;
    save();
    render();
    toast(t('Card saved. It will appear in Revision from tomorrow.', 'കാർഡ് സേവ് ചെയ്തു. നാളെ മുതൽ റിവിഷനിൽ വരും.'));
  },
  result: data => {
    const value = store.parseResult(data.get('value'));
    if (!(value > 0)) return toast(t('Enter a number, or minutes:seconds such as 5:40.', 'ഒരു സംഖ്യയോ, 5:40 പോലെ മിനിറ്റ്:സെക്കൻഡോ നൽകുക.'));
    state.fitness.log.push({ date: store.today(), event: data.get('event'), value });
    save();
    render();
  },
  profile: data => {
    for (const key of Object.keys(state.profile)) state.profile[key] = data.get(key) ?? state.profile[key];
    save();
    render();
    toast(t('Profile saved.', 'വിവരങ്ങൾ സേവ് ചെയ്തു.'));
  },
  reminders: async data => {
    state.reminders = { enabled: data.has('enabled'), study: data.get('study'), workout: data.get('workout') };
    state.fired = Object.fromEntries(Object.entries(state.fired).filter(([k]) => k.startsWith('post-')));
    if (state.reminders.enabled && typeof Notification !== 'undefined' && Notification.permission === 'default') await Notification.requestPermission();
    save();
    render();
    toast(t('Reminders saved.', 'ഓർമ്മപ്പെടുത്തൽ സേവ് ചെയ്തു.'));
  },
};

document.addEventListener('click', event => {
  const el = event.target.closest('[data-action]');
  if (el) ACTIONS[el.dataset.action]?.(el);
});
document.addEventListener('change', event => {
  const el = event.target.closest('[data-change]');
  if (el) CHANGES[el.dataset.change]?.(el);
});
document.addEventListener('submit', event => {
  const form = event.target.closest('[data-form]');
  if (!form) return;
  event.preventDefault();
  FORMS[form.dataset.form]?.(new FormData(form));
});
window.addEventListener('hashchange', () => {
  const hash = location.hash || '#/';
  scrolls.set(trail[depth], view.scrollTop);
  const known = history.state?.depth;
  const goingBack = known !== undefined && known < depth;
  if (known === undefined) {
    if (!replacing) depth += 1;
    history.replaceState({ depth }, '');
    trail.length = depth;
  } else {
    depth = known;
  }
  trail[depth] = hash;
  replacing = false;
  news.saving = null;
  // Leaving a result screen ends that quiz, so opening it again starts a new one.
  for (const [key, s] of sessions) if (s.result) sessions.delete(key);
  render();
  view.scrollTop = goingBack ? (scrolls.get(hash) ?? 0) : 0;
  // Restart the screen-change animation.
  view.classList.remove('enter');
  void view.offsetWidth;
  view.classList.add('enter');
});

const running = () => [...sessions.values()].filter(s => s.deadline && !s.result);

window.addEventListener('beforeunload', event => {
  if (running().length) event.preventDefault();
});
// Another tab may have saved newer progress.
window.addEventListener('storage', event => {
  if (event.key === store.STORAGE_KEY) {
    state = store.loadState();
    setLang(state.settings.lang);
    render();
  }
});

setInterval(() => {
  for (const s of running()) {
    if (Date.now() >= s.deadline) {
      finish(s);
      toast(t('Time is over. Your paper was submitted.', 'സമയം കഴിഞ്ഞു. നിങ്ങളുടെ പേപ്പർ സമർപ്പിച്ചു.'));
    }
  }
  const timer = document.getElementById('timer');
  const shown = timer && sessions.get(timer.dataset.key);
  if (shown) timer.textContent = clockLeft(shown);
}, 1000);

async function checkReminders() {
  for (const reminder of dueReminders(state, openPosts().filter(p => !p.community).map(postText))) {
    state.fired[reminder.key] = reminder.date;
    save();
    toast(`${reminder.title}: ${reminder.body}`);
    await showNotification(reminder.title, reminder.body);
  }
}

navigator.serviceWorker?.register('sw.js').catch(() => {});
render();
checkReminders();
setInterval(checkReminders, 30000);
loadPosts();
setInterval(() => loadPosts(), 3 * 3600000);
