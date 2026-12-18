// Progress, locking, spaced revision and eligibility rules. No DOM here, so it is testable in Node.
import { t } from './i18n.js';

export const STORAGE_KEY = 'psc-study.v1';
export const PASS_MARK = 0.7;
export const REVIEW_GAPS = [1, 3, 7, 14, 30];

export function today(date = new Date()) {
  const pad = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function addDays(iso, days) {
  const [y, m, d] = iso.split('-').map(Number);
  return today(new Date(y, m - 1, d + days));
}

export function daysBetween(from, to) {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000);
}

export function defaultState() {
  return {
    profile: { gender: 'male', category: 'general', dob: '', height: '', chest: '', examDate: '' },
    reminders: { enabled: false, study: '06:30', workout: '17:30' },
    fired: {},
    sections: {},
    review: {},
    days: {},
    mocks: [],
    cards: [],
    fitness: { start: '', log: [], done: {} },
    applied: {},
    seenPosts: [],
    settings: { lang: 'ml' },
  };
}

/** Fill in anything missing, so an older or hand-edited backup still loads. */
export function normalizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  for (const key of Object.keys(base)) {
    const value = raw[key];
    if (value === undefined || value === null) continue;
    if (Array.isArray(base[key])) {
      if (Array.isArray(value)) base[key] = value;
    } else if (typeof value === 'object' && !Array.isArray(value)) {
      base[key] = { ...base[key], ...value };
    }
  }
  return base;
}

export const isPassed = (state, section) => Boolean(state.sections[section.id]?.passed);

export function isUnlocked(state, sections, index) {
  return index === 0 || isPassed(state, sections[index]) || isPassed(state, sections[index - 1]);
}

export const passedCount = (state, sections) => sections.filter(s => isPassed(state, s)).length;

export function currentIndex(state, sections) {
  const index = sections.findIndex(s => !isPassed(state, s));
  return index === -1 ? sections.length - 1 : index;
}

export const readLessons = (state, section) => state.sections[section.id]?.read ?? [];

export function canReadLesson(state, section, lesson) {
  const read = readLessons(state, section);
  return lesson === 0 || read.includes(lesson) || read.includes(lesson - 1);
}

export function canTakeTest(state, section) {
  const read = readLessons(state, section);
  return section.lessons.every((_, i) => read.includes(i));
}

export function markRead(state, section, lesson) {
  const record = (state.sections[section.id] ??= {});
  record.read = [...new Set([...(record.read ?? []), lesson])];
  return record;
}

export function recordTest(state, section, correct, total, date = today()) {
  const record = (state.sections[section.id] ??= {});
  const ratio = total ? correct / total : 0;
  const pct = Math.round(ratio * 100);
  record.best = Math.max(record.best ?? 0, pct);
  record.attempts = (record.attempts ?? 0) + 1;
  const passed = ratio >= PASS_MARK;
  if (passed && !record.passed) {
    record.passed = true;
    record.passedOn = date;
  }
  return { passed, pct };
}

export function questionId(sectionId, text, answer) {
  let hash = 5381;
  for (const ch of `${text}|${answer}`) hash = ((hash * 33) ^ ch.codePointAt(0)) >>> 0;
  return `${sectionId}:${hash.toString(36)}`;
}

/** Wrong answers enter revision; each later correct answer pushes the question further away. */
export function recordAnswer(state, id, correct, date = today()) {
  const entry = state.review[id];
  if (!correct) {
    state.review[id] = { box: 0, due: date, wrong: (entry?.wrong ?? 0) + 1 };
  } else if (entry && entry.due <= date) {
    if (entry.box >= REVIEW_GAPS.length) delete state.review[id];
    else state.review[id] = { ...entry, box: entry.box + 1, due: addDays(date, REVIEW_GAPS[entry.box]) };
  }
}

export const dueIds = (state, date = today()) =>
  Object.entries(state.review).filter(([, v]) => v.due <= date).sort((a, b) => a[1].due.localeCompare(b[1].due)).map(([id]) => id);

export function dayRecord(state, date = today()) {
  return (state.days[date] ??= {});
}

/** Consecutive days with daily practice done; today may still be pending. */
export function streak(state, date = today()) {
  let day = state.days[date]?.daily ? date : addDays(date, -1);
  let count = 0;
  while (state.days[day]?.daily) {
    count += 1;
    day = addDays(day, -1);
  }
  return count;
}

export function eligibility(post, profile, date = today()) {
  const problems = [];
  const missing = [];
  if (post.gender !== 'any' && post.gender !== profile.gender) {
    problems.push(post.gender === 'male' ? t('This post is for men only.', 'ഈ തസ്തിക പുരുഷന്മാർക്ക് മാത്രം.') : t('This post is for women only.', 'ഈ തസ്തിക വനിതകൾക്ക് മാത്രം.'));
  }
  if (date > post.lastDate) problems.push(t('The last date has passed.', 'അവസാന തീയതി കഴിഞ്ഞു.'));
  const category = profile.category || 'general';
  if (post.dobFrom) {
    if (!profile.dob) missing.push(t('date of birth', 'ജനനത്തീയതി'));
    else if (profile.dob < (post.dobFrom[category] ?? post.dobFrom.general) || profile.dob > post.dobTo) problems.push(t('Date of birth is outside the age limit.', 'ജനനത്തീയതി പ്രായപരിധിക്ക് പുറത്താണ്.'));
  }
  const measure = (field, label) => {
    const limits = profile.gender === 'male' || post.gender === 'female' ? post[field] : null;
    if (!limits) return;
    const needed = category === 'scst' ? (limits.scst ?? limits.general) : limits.general;
    if (!profile[field]) missing.push(label);
    else if (Number(profile[field]) < needed) problems.push(t(`${label[0].toUpperCase()}${label.slice(1)} must be at least ${needed} cm.`, `${label} കുറഞ്ഞത് ${needed} സെ.മീ. വേണം.`));
  };
  measure('height', t('height', 'ഉയരം'));
  measure('chest', t('chest', 'നെഞ്ചളവ്'));
  return { eligible: !problems.length && !missing.length, problems, missing, community: post.community ?? '' };
}

/** Accepts "13.8" or minutes:seconds such as "5:40". Returns NaN for anything else. */
export function parseResult(text) {
  const m = String(text).trim().match(/^(?:(\d+):([0-5]?\d(?:\.\d+)?)|(\d+(?:\.\d+)?))$/);
  if (!m) return NaN;
  return m[3] !== undefined ? Number(m[3]) : Number(m[1]) * 60 + Number(m[2]);
}

/** Best attempt per physical-test event and whether it meets the standard. */
export function petSummary(events, log) {
  const rows = events.map(event => {
    const values = log.filter(entry => entry.event === event.id).map(entry => entry.value);
    const best = values.length ? (event.better === 'low' ? Math.min(...values) : Math.max(...values)) : null;
    const passed = best !== null && (event.better === 'low' ? best <= event.target : best >= event.target);
    return { event, best, passed };
  });
  return { rows, passed: rows.filter(r => r.passed).length };
}

export function loadState(storage = globalThis.localStorage) {
  try {
    return normalizeState(JSON.parse(storage.getItem(STORAGE_KEY)));
  } catch {
    return defaultState();
  }
}

export function saveState(state, storage = globalThis.localStorage) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
