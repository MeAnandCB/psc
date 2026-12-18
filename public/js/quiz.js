// Builds question sets for tests, daily practice, mock exams and previous papers.
import { questionId, dueIds, isUnlocked, today } from './store.js';
import { GENERATORS } from './generators.js';
import { getLang, t } from './i18n.js';
import { ML } from './data/ml/index.js';
import { PAPERS } from './data/pyq/index.js';

export function shuffle(list, rng = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * `raw` is [question, correct, wrong, wrong, wrong, explanation, part?] in English.
 * `ml` is the Malayalam of it: the same six fields in the same order, or only a string
 * with the Malayalam explanation (English grammar questions stay in English).
 * The text is read when shown, so switching language also switches an open quiz.
 */
export function toItem(raw, sectionId, part, rng = Math.random, ml = raw.ml) {
  const [q, correct, w1, w2, w3, explain, ownPart] = raw;
  const order = shuffle([0, 1, 2, 3], rng);
  const english = { q, options: [correct, w1, w2, w3], explain };
  let malayalam = english;
  if (typeof ml === 'string') malayalam = { ...english, explain: ml };
  else if (ml) malayalam = { q: ml[0], options: ml.slice(1, 5), explain: ml[5] ?? explain };
  const text = () => (getLang() === 'ml' ? malayalam : english);
  return {
    id: questionId(sectionId, q, correct),
    get q() { return text().q; },
    get options() { return order.map(i => text().options[i]); },
    get explain() { return text().explain; },
    answer: order.indexOf(0),
    part: ownPart ?? part,
  };
}

export const sectionItems = (section, rng) =>
  section.questions.map((raw, i) => toItem(raw, section.id, section.part, rng, ML[section.id]?.questions?.[i]));

export const currentItems = (questions, rng) =>
  questions.map((raw, i) => toItem(raw, 'current', 'current', rng, ML.current?.questions?.[i]));

export function generated(generator, rng = Math.random) {
  return Object.assign(toItem(generator.make(rng), `gen-${generator.id}`, generator.part, rng), { generated: true });
}

export function unlockedGenerators(state, sections) {
  return GENERATORS.filter(g => isUnlocked(state, sections, sections.findIndex(s => s.id === g.needs)));
}

/* ---------- Previous question papers ---------- */

// Two study sections cover two Acts each; the official marks list counts the Acts separately.
function splitPart(section, text) {
  if (section === 'ndps-pocso') return /POCSO|പോക്സോ/.test(text) ? 'pocso' : 'ndps';
  if (section === 'it-rti') return /RTI|വിവരാവകാശ|[“"‘']വിവരം|മൂന്നാം കക്ഷി/.test(text) ? 'rti' : 'it';
  return null;
}

/**
 * The questions of one paper, in paper order, options as printed.
 * Questions the PSC deleted (key X) are left out. `old` marks a repealed law.
 */
export function paperItems(paper, sections) {
  const partOf = new Map(sections.map(s => [s.id, s.part]));
  const items = [];
  for (const [number, section, q, a, b, c, d, flag] of paper.questions) {
    const letter = paper.key[number - 1];
    if (letter === 'X') continue;
    items.push({
      id: `pyq-${paper.id}:${number}`,
      q,
      options: [a, b, c, d],
      answer: 'ABCD'.indexOf(letter),
      part: splitPart(section, [q, a, b, c, d].join(' ')) ?? partOf.get(section) ?? 'current',
      section,
      paper: paper.id,
      number,
      old: flag === 'old',
      get explain() {
        const source = t(`PSC final answer key: ${letter}. Paper ${paper.code}, question ${number}.`,
          `PSC അന്തിമ ഉത്തരസൂചിക: ${letter}. ചോദ്യപേപ്പർ ${paper.code}, ചോദ്യം ${number}.`);
        return this.old
          ? `${source} ${t('This law was replaced on 1 July 2024, so learn the new law instead.',
            'ഈ നിയമം 2024 ജൂലൈ 1-ന് മാറ്റി; പുതിയ നിയമമാണ് പഠിക്കേണ്ടത്.')}`
          : source;
      },
    });
  }
  return items;
}

/** Questions from all papers for the given section ids. Repealed law is left out. */
export function previousItems(sections, ids, papers = PAPERS) {
  const wanted = new Set(ids);
  return papers.flatMap(p => paperItems(p, sections)).filter(i => wanted.has(i.section) && !i.old);
}

/** 20 questions: due mistakes first, then current affairs, previous papers, drills and open sections. */
export function buildDaily(state, sections, currentQuestions, { date = today(), size = 20, rng = Math.random, papers = [] } = {}) {
  const openSections = sections.filter((_, i) => isUnlocked(state, sections, i));
  const open = openSections.flatMap(s => sectionItems(s, rng));
  const current = currentItems(currentQuestions, rng);
  const previous = previousItems(sections, openSections.map(s => s.id), papers);
  const everyPaper = papers.flatMap(p => paperItems(p, sections));
  const byId = new Map([...open, ...current, ...everyPaper].map(item => [item.id, item]));
  const due = dueIds(state, date).map(id => byId.get(id)).filter(Boolean).slice(0, 8);
  const used = new Set(due.map(i => i.id));
  const take = (pool, n) => {
    const chosen = shuffle(pool.filter(i => !used.has(i.id)), rng).slice(0, Math.max(0, n));
    chosen.forEach(i => used.add(i.id));
    return chosen;
  };
  const picks = [...due, ...take(current, 3)];
  const drills = unlockedGenerators(state, sections);
  for (const g of shuffle(drills, rng).slice(0, Math.min(4, size - picks.length))) picks.push(generated(g, rng));
  picks.push(...take(previous, Math.min(5, size - picks.length)));
  picks.push(...take(open, size - picks.length));
  return shuffle(picks, rng);
}

/** A paper with the official marks split across the syllabus parts. */
export function buildMock(sections, currentQuestions, parts, rng = Math.random, papers = []) {
  const previous = previousItems(sections, sections.map(s => s.id), papers);
  const pool = [...sections.flatMap(s => sectionItems(s, rng)), ...currentItems(currentQuestions, rng), ...previous];
  const paper = [];
  for (const part of parts) {
    const drills = GENERATORS.filter(g => g.part === part.key);
    const wantDrills = drills.length ? Math.ceil(part.marks / 2) : 0;
    const chosen = shuffle(drills, rng).slice(0, wantDrills).map(g => generated(g, rng));
    chosen.push(...shuffle(pool.filter(i => i.part === part.key), rng).slice(0, part.marks - chosen.length));
    paper.push(...chosen);
  }
  return paper;
}

export function scoreMock(items, answers, negative) {
  const result = { correct: 0, wrong: 0, skipped: 0, parts: {} };
  items.forEach((item, i) => {
    const part = (result.parts[item.part] ??= { correct: 0, total: 0 });
    part.total += 1;
    if (answers[i] === undefined || answers[i] === null) result.skipped += 1;
    else if (answers[i] === item.answer) {
      result.correct += 1;
      part.correct += 1;
    } else result.wrong += 1;
  });
  result.score = Math.round((result.correct - result.wrong * negative) * 100) / 100;
  return result;
}
