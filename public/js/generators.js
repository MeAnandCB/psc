// Endless arithmetic and reasoning questions. The answer is computed, never typed by hand.
// Each generator returns [question, correct, wrong, wrong, wrong, explanation].

const int = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
const pick = (rng, list) => list[int(rng, 0, list.length - 1)];
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const tidy = n => String(Math.round(n * 100) / 100);

function build(rng, question, correct, candidates, explain, format = String) {
  const answer = format(correct);
  const wrong = [];
  for (const value of candidates) {
    const text = format(value);
    if (value >= 0 && text !== answer && !wrong.includes(text) && wrong.length < 3) wrong.push(text);
  }
  for (let step = 1; wrong.length < 3; step += 1) {
    const text = format(correct + step * int(rng, 1, 3));
    if (text !== answer && !wrong.includes(text)) wrong.push(text);
  }
  return [question, answer, ...wrong, explain];
}

const near = (value, step) => [value + step, value - step, value + 2 * step, value - 2 * step];
const rupees = n => `₹${tidy(n)}`;

// The same question in Malayalam: same options in the same order.
const withMl = (raw, question, explain, option = value => value) =>
  Object.assign(raw, { ml: [question, ...raw.slice(1, 5).map(option), explain] });

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEKDAYS_ML = ['ഞായർ', 'തിങ്കൾ', 'ചൊവ്വ', 'ബുധൻ', 'വ്യാഴം', 'വെള്ളി', 'ശനി'];
const DIRECTIONS = ['North', 'East', 'South', 'West'];
const DIRECTIONS_ML = ['വടക്ക്', 'കിഴക്ക്', 'തെക്ക്', 'പടിഞ്ഞാറ്'];

export const GENERATORS = [
  {
    id: 'percentage', label: 'Percentage', ml: 'ശതമാനം', part: 'maths', needs: 'maths-2',
    make(rng) {
      const p = int(rng, 1, 18) * 5;
      const n = int(rng, 2, 30) * 20;
      const a = (p * n) / 100;
      return withMl(build(rng, `What is ${p}% of ${n}?`, a, near(a, n / 20), `${n} × ${p}/100 = ${a}.`, tidy),
        `${n}-ന്റെ ${p}% എത്ര?`, `${n} × ${p}/100 = ${a}.`);
    },
  },
  {
    id: 'profit', label: 'Profit and loss', ml: 'ലാഭവും നഷ്ടവും', part: 'maths', needs: 'maths-2',
    make(rng) {
      const cp = int(rng, 2, 40) * 50;
      const p = int(rng, 1, 8) * 5;
      const gain = rng() < 0.5;
      const sp = (cp * (100 + (gain ? p : -p))) / 100;
      const working = `${cp} × ${100 + (gain ? p : -p)}/100 = ${tidy(sp)}.`;
      return withMl(build(rng, `An article costing ₹${cp} is sold at ${p}% ${gain ? 'profit' : 'loss'}. Selling price?`, sp,
        [cp + (cp * (gain ? -p : p)) / 100, ...near(sp, cp / 20)], working, rupees),
        `₹${cp} വിലയുള്ള ഒരു സാധനം ${p}% ${gain ? 'ലാഭത്തിൽ' : 'നഷ്ടത്തിൽ'} വിറ്റാൽ വിറ്റവില എത്ര?`, working);
    },
  },
  {
    id: 'interest', label: 'Simple interest', ml: 'സാധാരണ പലിശ', part: 'maths', needs: 'maths-2',
    make(rng) {
      const p = int(rng, 2, 40) * 500;
      const r = int(rng, 4, 12);
      const t = int(rng, 2, 5);
      const si = (p * r * t) / 100;
      return withMl(build(rng, `Simple interest on ₹${p} at ${r}% per year for ${t} years?`, si, near(si, p / 100), `PNR/100 = ${p}×${t}×${r}/100.`, rupees),
        `₹${p}-ന് ${r}% വാർഷിക നിരക്കിൽ ${t} വർഷത്തെ സാധാരണ പലിശ എത്ര?`, `PNR/100 = ${p}×${t}×${r}/100.`);
    },
  },
  {
    id: 'ratio', label: 'Ratio', ml: 'അംശബന്ധം', part: 'maths', needs: 'maths-2',
    make(rng) {
      const a = int(rng, 1, 7);
      const b = a + int(rng, 1, 5);
      const unit = int(rng, 10, 90);
      const total = (a + b) * unit;
      const working = `${total} × ${b}/${a + b} = ${b * unit}.`;
      return withMl(build(rng, `Divide ₹${total} in the ratio ${a} : ${b}. The larger share is`, b * unit,
        [a * unit, ...near(b * unit, unit)], working, rupees),
        `₹${total} രൂപ ${a} : ${b} എന്ന അംശബന്ധത്തിൽ ഭാഗിച്ചാൽ വലിയ പങ്ക് എത്ര?`, working);
    },
  },
  {
    id: 'average', label: 'Average', ml: 'ശരാശരി', part: 'maths', needs: 'maths-1',
    make(rng) {
      const mean = int(rng, 15, 80);
      const gap = int(rng, 2, 6);
      const values = [-2, -1, 0, 1, 2].map(k => mean + k * gap);
      values.sort(() => rng() - 0.5);
      return withMl(build(rng, `Average of ${values.join(', ')}`, mean, near(mean, gap), `Sum ${mean * 5} ÷ 5 = ${mean}.`),
        `${values.join(', ')} എന്നിവയുടെ ശരാശരി എത്ര?`, `തുക ${mean * 5} ÷ 5 = ${mean}.`);
    },
  },
  {
    id: 'hcf', label: 'HCF', ml: 'ഉ.സാ.ഘ', part: 'maths', needs: 'maths-1',
    make(rng) {
      const g = int(rng, 3, 15);
      const m = int(rng, 2, 7);
      let n = int(rng, 3, 11);
      while (gcd(m, n) !== 1) n += 1;
      return withMl(build(rng, `HCF of ${g * m} and ${g * n}`, g, [g * 2, g * m, g - 1, g + 2], `Common factor: ${g} × ${m} and ${g} × ${n}.`),
        `${g * m}, ${g * n} എന്നിവയുടെ ഉ.സാ.ഘ (HCF) എത്ര?`, `പൊതു ഘടകം ${g}: ${g} × ${m}, ${g} × ${n}.`);
    },
  },
  {
    id: 'simplify', label: 'Simplification (BODMAS)', ml: 'ലഘൂകരണം (BODMAS)', part: 'maths', needs: 'maths-1',
    make(rng) {
      const d = int(rng, 2, 9);
      const q = int(rng, 2, 12);
      const m = int(rng, 2, 9);
      const c = int(rng, 1, 30);
      const a = q * m + c;
      const working = `${d * q}÷${d} = ${q}; ×${m} = ${q * m}; +${c} = ${a}.`;
      const sum = `${d * q} ÷ ${d} × ${m} + ${c} = ?`;
      return withMl(build(rng, sum, a, [q * m, a + m, a - d, a + 10], working), sum, `BODMAS ക്രമം: ${working}`);
    },
  },
  {
    id: 'work', label: 'Time and work', ml: 'സമയവും പ്രവൃത്തിയും', part: 'maths', needs: 'maths-3',
    make(rng) {
      const [a, b, days] = pick(rng, [[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [20, 30, 12], [15, 30, 10], [30, 45, 18], [12, 36, 9], [24, 40, 15]]);
      const working = `${a}×${b}/(${a}+${b}) = ${days}.`;
      return withMl(build(rng, `A can do a work in ${a} days and B in ${b} days. Together they take`, days,
        [(a + b) / 2, days + 2, days - 1, days + 5], working, n => `${tidy(n)} days`),
        `ഒരു ജോലി A ${a} ദിവസം കൊണ്ടും B ${b} ദിവസം കൊണ്ടും ചെയ്യും. രണ്ടുപേരും ചേർന്നാൽ എത്ര ദിവസം?`, working,
        value => value.replace(' days', ' ദിവസം'));
    },
  },
  {
    id: 'train', label: 'Speed and trains', ml: 'വേഗവും ട്രെയിനും', part: 'maths', needs: 'maths-3',
    make(rng) {
      const kmh = pick(rng, [36, 54, 72, 90, 108]);
      const ms = (kmh * 5) / 18;
      const seconds = int(rng, 6, 20);
      const length = ms * seconds;
      const working = `${kmh} km/h = ${ms} m/s; ${length}/${ms} = ${seconds}.`;
      return withMl(build(rng, `A ${length} m long train running at ${kmh} km/h crosses a pole in`, seconds, near(seconds, 2),
        working, n => `${tidy(n)} s`),
        `${length} മീറ്റർ നീളമുള്ള ട്രെയിൻ ${kmh} km/h വേഗത്തിൽ ഓടുന്നു. ഒരു തൂൺ കടക്കാൻ വേണ്ട സമയം?`, working,
        value => value.replace(/ s$/, ' സെക്കൻഡ്'));
    },
  },
  {
    id: 'series', label: 'Number series', ml: 'സംഖ്യാ ശ്രേണി', part: 'reasoning', needs: 'reason-1',
    make(rng) {
      const start = int(rng, 1, 20);
      const step = int(rng, 2, 9);
      const grow = int(rng, 0, 3);
      const terms = [start];
      for (let i = 0; i < 4; i += 1) terms.push(terms[i] + step + grow * i);
      const next = terms[4] + step + grow * 4;
      return withMl(build(rng, `${terms.join(', ')}, ?`, next, [next - grow || next - 2, next + step, next + 1, next - 1],
        grow ? `Differences start at ${step} and grow by ${grow}.` : `Add ${step} each time.`),
        `അടുത്ത സംഖ്യ ഏത്? ${terms.join(', ')}, ?`,
        grow ? `വ്യത്യാസം ${step}-ൽ തുടങ്ങി ഓരോ തവണയും ${grow} കൂടുന്നു.` : `ഓരോ തവണയും ${step} കൂട്ടുന്നു.`);
    },
  },
  {
    id: 'coding', label: 'Letter coding', ml: 'അക്ഷര കോഡിങ്', part: 'reasoning', needs: 'reason-1',
    make(rng) {
      const words = ['KERALA', 'POLICE', 'RIVER', 'FOREST', 'OFFICER', 'DUTY', 'COURT', 'BADGE', 'SQUAD', 'PATROL'];
      const shift = int(rng, 1, 4);
      const [first, second] = [...words].sort(() => rng() - 0.5);
      const code = (w, k) => [...w].map(c => String.fromCharCode(((c.charCodeAt(0) - 65 + k + 26) % 26) + 65)).join('');
      return withMl([`If ${first} is coded as ${code(first, shift)}, then ${second} is coded as`, code(second, shift),
        code(second, shift + 1), code(second, -shift), code(second, shift + 2), `Each letter moves ${shift} forward.`],
        `${first} എന്നതിനെ ${code(first, shift)} എന്ന് എഴുതിയാൽ ${second} എങ്ങനെ എഴുതും?`,
        `ഓരോ അക്ഷരവും ${shift} സ്ഥാനം മുന്നോട്ട് നീങ്ങുന്നു.`);
    },
  },
  {
    id: 'direction', label: 'Direction sense', ml: 'ദിശാബോധം', part: 'reasoning', needs: 'reason-2',
    make(rng) {
      const start = int(rng, 0, 3);
      const turns = Array.from({ length: 3 }, () => (rng() < 0.5 ? 'right' : 'left'));
      const end = turns.reduce((dir, t) => (dir + (t === 'right' ? 1 : 3)) % 4, start);
      const wrong = DIRECTIONS.filter((_, i) => i !== end);
      const turnsMl = turns.map(turn => (turn === 'right' ? 'വലത്തോട്ട്' : 'ഇടത്തോട്ട്'));
      return withMl([`You face ${DIRECTIONS[start]}, turn ${turns.join(', then ')}. Which way do you face now?`, DIRECTIONS[end], ...wrong, 'Right turn is clockwise: N → E → S → W.'],
        `നിങ്ങൾ ${DIRECTIONS_ML[start]} ദിശയിലേക്ക് നോക്കി നിൽക്കുന്നു. ${turnsMl.join(', പിന്നെ ')} തിരിഞ്ഞാൽ ഇപ്പോൾ ഏത് ദിശയിലേക്കാണ് നോക്കുന്നത്?`,
        'വലത്തോട്ട് തിരിയുന്നത് ഘടികാരദിശയിൽ: വടക്ക് → കിഴക്ക് → തെക്ക് → പടിഞ്ഞാറ്.',
        value => DIRECTIONS_ML[DIRECTIONS.indexOf(value)]);
    },
  },
  {
    id: 'clock', label: 'Clock angle', ml: 'ക്ലോക്കിലെ കോൺ', part: 'reasoning', needs: 'reason-2',
    make(rng) {
      const h = int(rng, 1, 12);
      const m = int(rng, 0, 11) * 5;
      const raw = Math.abs(30 * (h % 12) - 5.5 * m);
      const a = Math.min(raw, 360 - raw);
      const time = `${h}:${String(m).padStart(2, '0')}`;
      return withMl(build(rng, `Angle between the clock hands at ${time}`, a,
        [a + 15, Math.abs(a - 15), a + 30, 180 - a], `|30×${h % 12} − 5.5×${m}| (take the smaller angle) = ${a}°.`, n => `${tidy(n)}°`),
        `സമയം ${time} ആകുമ്പോൾ ക്ലോക്കിലെ സൂചികൾക്കിടയിലുള്ള കോൺ എത്ര?`,
        `|30×${h % 12} − 5.5×${m}| (ചെറിയ കോൺ എടുക്കുക) = ${a}°.`);
    },
  },
  {
    id: 'calendar', label: 'Calendar', ml: 'കലണ്ടർ', part: 'reasoning', needs: 'reason-2',
    make(rng) {
      const start = int(rng, 0, 6);
      const days = int(rng, 10, 200);
      const end = (start + days) % 7;
      const wrong = [1, 2, 6].map(k => WEEKDAYS[(end + k) % 7]);
      return withMl([`If today is ${WEEKDAYS[start]}, what day will it be after ${days} days?`, WEEKDAYS[end], ...wrong, `${days} ÷ 7 leaves ${days % 7}.`],
        `ഇന്ന് ${WEEKDAYS_ML[start]} ആണെങ്കിൽ ${days} ദിവസം കഴിഞ്ഞ് ഏത് ദിവസമായിരിക്കും?`,
        `${days}-നെ 7 കൊണ്ട് ഹരിച്ചാൽ ശിഷ്ടം ${days % 7}.`,
        value => WEEKDAYS_ML[WEEKDAYS.indexOf(value)]);
    },
  },
];
