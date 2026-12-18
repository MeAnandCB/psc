// One language switch for the whole app. t('English', 'മലയാളം') returns the one in use.
// The default here is English so that code run outside the app (tests) is predictable;
// app.js sets the learner's choice (Malayalam unless changed) before drawing anything.

let lang = 'en';

export const setLang = value => {
  lang = value === 'ml' ? 'ml' : 'en';
};

export const getLang = () => lang;

export const t = (en, ml) => (lang === 'ml' && ml ? ml : en);
