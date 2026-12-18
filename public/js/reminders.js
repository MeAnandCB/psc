// In-app notifications plus a calendar file, which also rings when the app is closed.
import { today, addDays, daysBetween } from './store.js';
import { t } from './i18n.js';

const minutes = hhmm => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** Reminders that should fire now and have not fired today. */
export function dueReminders(state, posts, now = new Date()) {
  if (!state.reminders.enabled) return [];
  const date = today(now);
  const clock = now.getHours() * 60 + now.getMinutes();
  const list = [];
  const add = (key, at, title, body) => {
    if (clock >= minutes(at) && state.fired[key] !== date) list.push({ key, title, body, date });
  };
  if (!state.days[date]?.daily) add('study', state.reminders.study, t('Time to study', 'പഠിക്കാൻ സമയമായി'), t('Finish one lesson and today’s 20 questions.', 'ഒരു പാഠവും ഇന്നത്തെ 20 ചോദ്യങ്ങളും തീർക്കുക.'));
  if (!state.days[date]?.workout) add('workout', state.reminders.workout, t('Physical training', 'കായിക പരിശീലനം'), t('Today’s workout is waiting. The physical test needs regular practice.', 'ഇന്നത്തെ വ്യായാമം ബാക്കിയുണ്ട്. കായികക്ഷമതാ പരീക്ഷയ്ക്ക് ദിവസവും പരിശീലനം വേണം.'));
  for (const post of posts) {
    const left = daysBetween(date, post.lastDate);
    if (left >= 0 && left <= 10 && !state.applied[post.cat]) {
      add(`apply-${post.cat}`, state.reminders.study, t(`Last date in ${left} day${left === 1 ? '' : 's'}`, `അപേക്ഷിക്കാൻ ഇനി ${left} ദിവസം മാത്രം`), t(`${post.title} (Cat. ${post.cat}). Apply on keralapsc.gov.in.`, `${post.title} (Cat. ${post.cat}). keralapsc.gov.in-ൽ അപേക്ഷിക്കുക.`));
    }
  }
  return list;
}

export async function showNotification(title, body) {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return false;
  try {
    const registration = await navigator.serviceWorker?.getRegistration();
    if (registration) await registration.showNotification(title, { body, icon: 'icon.svg', tag: title });
    else new Notification(title, { body, icon: 'icon.svg' });
    return true;
  } catch {
    return false;
  }
}

const icsText = value => String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
const icsStamp = (date, time) => `${date.replaceAll('-', '')}T${time.replace(':', '')}00`;

export function buildIcs({ study, workout, deadlines = [], from = today() }) {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//psc-study-app//EN', 'CALSCALE:GREGORIAN'];
  const event = (uid, start, title, description, extra, alarms) => {
    lines.push('BEGIN:VEVENT', `UID:${uid}@psc-study-app`, `DTSTAMP:${icsStamp(from, '00:00')}Z`, `DTSTART:${start}`, 'DURATION:PT45M',
      `SUMMARY:${icsText(title)}`, `DESCRIPTION:${icsText(description)}`, ...extra);
    for (const trigger of alarms) lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${icsText(title)}`, `TRIGGER:${trigger}`, 'END:VALARM');
    lines.push('END:VEVENT');
  };
  event('daily-study', icsStamp(from, study), t('PSC study', 'PSC പഠനം'), t('One lesson, 20 practice questions and the news.', 'ഒരു പാഠം, 20 ചോദ്യങ്ങൾ, വാർത്ത.'), ['RRULE:FREQ=DAILY'], ['PT0M']);
  event('daily-workout', icsStamp(from, workout), t('PSC physical training', 'PSC കായിക പരിശീലനം'), t('Follow today’s plan in the Fitness page.', 'ഫിറ്റ്നസ് പേജിലെ ഇന്നത്തെ വ്യായാമം ചെയ്യുക.'), ['RRULE:FREQ=DAILY'], ['PT0M']);
  for (const d of deadlines) {
    if (d.lastDate < from) continue;
    const alarms = ['PT0M'];
    if (addDays(from, 7) <= d.lastDate) alarms.push('-P7D');
    if (addDays(from, 1) <= d.lastDate) alarms.push('-P1D');
    event(`apply-${d.cat.replace(/[^\w]/g, '-')}`, icsStamp(d.lastDate, '09:00'), t(`Last date to apply: ${d.title}`, `അപേക്ഷിക്കാനുള്ള അവസാന തീയതി: ${d.title}`), t(`Category ${d.cat}. keralapsc.gov.in`, `കാറ്റഗറി ${d.cat}. keralapsc.gov.in`), [], alarms);
  }
  lines.push('END:VCALENDAR');
  return `${lines.join('\r\n')}\r\n`;
}
