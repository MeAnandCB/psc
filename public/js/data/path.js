// The locked study path: base → advanced. A section opens only when the one before it is passed.
import { numbers, commercial, applied } from './s-maths.js';
import { reasoning1, reasoning2 } from './s-reasoning.js';
import { keralaGeography, keralaHistory, keralaAdmin } from './s-kerala.js';
import { indiaFreedom, indiaGeography, worldHistory, economics } from './s-india.js';
import { constitution1, constitution2 } from './s-constitution.js';
import { lifeScience, physics, chemistry } from './s-science.js';
import { arts, sports } from './s-culture.js';
import { english1, english2, english3 } from './s-english.js';
import { malayalam1, malayalam2 } from './s-malayalam.js';
import { bns, bnss, bsa, policeAct, ndpsPocso, itRti } from './s-law.js';

export const STAGES = [
  { name: 'Stage 1 · Foundation', ml: 'ഘട്ടം 1 · അടിസ്ഥാനം', sections: [numbers, keralaGeography, constitution1, english1, policeAct, lifeScience, malayalam1, keralaHistory, reasoning1] },
  { name: 'Stage 2 · Intermediate', ml: 'ഘട്ടം 2 · ഇടത്തരം', sections: [commercial, indiaFreedom, bns, physics, constitution2, english2, chemistry, indiaGeography, reasoning2, economics, keralaAdmin] },
  { name: 'Stage 3 · Advanced', ml: 'ഘട്ടം 3 · ഉയർന്ന തലം', sections: [applied, bnss, worldHistory, arts, bsa, english3, sports, ndpsPocso, malayalam2, itRti] },
];

export const SECTIONS = STAGES.flatMap(stage => stage.sections);

/** Full mock tests open once the Foundation stage is passed. */
export const MOCK_UNLOCK_AFTER = STAGES[0].sections.length;
