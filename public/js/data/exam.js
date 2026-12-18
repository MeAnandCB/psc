// Exam facts taken from official Kerala PSC documents, read on 18 December 2026.

export const SNAPSHOT_DATE = '2026-12-18';
export const SYLLABUS_URL = 'https://www.keralapsc.gov.in/sites/default/files/2025-01/Police%20Constable-corrected%20.pdf';

export const PARTS = [
  { key: 'history', group: 'General Knowledge', label: 'History', marks: 5 },
  { key: 'geography', group: 'General Knowledge', label: 'Geography', marks: 5 },
  { key: 'economics', group: 'General Knowledge', label: 'Economics', marks: 5 },
  { key: 'constitution', group: 'General Knowledge', label: 'Indian Constitution', marks: 8 },
  { key: 'kerala-admin', group: 'General Knowledge', label: 'Kerala Governance', marks: 3 },
  { key: 'life-science', group: 'General Knowledge', label: 'Life Science & Public Health', marks: 4 },
  { key: 'physics', group: 'General Knowledge', label: 'Physics', marks: 3 },
  { key: 'chemistry', group: 'General Knowledge', label: 'Chemistry', marks: 3 },
  { key: 'arts', group: 'General Knowledge', label: 'Arts, Sports, Literature, Culture', marks: 4 },
  { key: 'current', group: 'Current Affairs', label: 'Current Affairs', marks: 10 },
  { key: 'maths', group: 'Arithmetic & Reasoning', label: 'Simple Arithmetic', marks: 5 },
  { key: 'reasoning', group: 'Arithmetic & Reasoning', label: 'Mental Ability & Reasoning', marks: 5 },
  { key: 'english-gr', group: 'General English', label: 'Grammar', marks: 5 },
  { key: 'english-voc', group: 'General English', label: 'Vocabulary', marks: 5 },
  { key: 'malayalam', group: 'Regional Language', label: 'Malayalam (or Tamil / Kannada)', marks: 10 },
  { key: 'bns', group: 'Special Topics', label: 'Bharatiya Nyaya Sanhita', marks: 4 },
  { key: 'bnss', group: 'Special Topics', label: 'Bharatiya Nagarik Suraksha Sanhita', marks: 3 },
  { key: 'bsa', group: 'Special Topics', label: 'Bharatiya Sakshya Adhiniyam', marks: 2 },
  { key: 'police-act', group: 'Special Topics', label: 'Kerala Police Act', marks: 3 },
  { key: 'ndps', group: 'Special Topics', label: 'NDPS Act', marks: 2 },
  { key: 'pocso', group: 'Special Topics', label: 'POCSO Act', marks: 2 },
  { key: 'it', group: 'Special Topics', label: 'IT Act', marks: 2 },
  { key: 'rti', group: 'Special Topics', label: 'RTI Act', marks: 2 },
];

export const MOCK = { questions: 100, minutes: 90, negative: 1 / 3 };

const PDF = 'http://www.keralapsc.gov.in/sites/default/files/';

export const NOTIFICATIONS = [
  {
    cat: '227/2026', title: 'Police Constable (Trainee), Armed Police Battalion', gender: 'male',
    lastDate: '2027-01-20', url: `${PDF}2026-12/noti-227-26.pdf`,
    pay: '₹31,100 – 66,800', qualification: 'Plus Two (HSE) or equivalent',
    age: 'Born 02.01.1996 – 01.01.2008 (18–30). Upper limit: OBC 33, SC/ST 35, ex-servicemen 45',
    dobFrom: { general: '1996-01-02', obc: '1993-01-02', scst: '1991-01-02' }, dobTo: '2008-01-01',
    height: { general: 168, scst: 160 }, chest: { general: 81, scst: 76 },
    notes: ['Apply to only ONE battalion (7 battalions, separate rank lists).', 'Vision 6/6 (distant) and 0.5 (near) in each eye without glasses.', 'Physical test: any 5 of 8 events.', 'NCC A/B/C certificate: 2% / 3% / 5% extra marks; SPC and sports weightage also apply.', 'No application fee.'],
  },
  {
    cat: '242/2026', title: 'Woman Police Constable (NCA: SC converted to Christianity only)', gender: 'female',
    lastDate: '2027-01-20', url: `${PDF}2026-12/noti-242-26.pdf`,
    pay: '₹31,100 – 66,800', qualification: 'Plus Two or equivalent',
    age: 'Born 02.01.1993 – 01.01.2008 (18–33)', community: 'SC converted to Christianity',
    height: { general: 157 },
    notes: ['Only one reserved vacancy for one community. It is NOT a general recruitment for all women.', 'Watch for the next general Woman Police Constable notification.'],
  },
  {
    cat: '196/2026', title: 'Fire and Rescue Officer (Driver) (Trainee)', gender: 'male',
    lastDate: '2026-12-30', url: `${PDF}2026-11/noti-196-2026.pdf`,
    pay: '₹27,900 – 63,700', qualification: 'Plus Two + heavy vehicle driving licence with badge',
    age: 'Born 02.01.1996 – 01.01.2008 (18–30), usual relaxation for OBC (+3) and SC/ST (+5)',
    dobFrom: { general: '1996-01-02', obc: '1993-01-02', scst: '1991-01-02' }, dobTo: '2008-01-01',
    height: { general: 165, scst: 160 }, chest: { general: 81, scst: 76 },
    notes: ['Weight at least 50 kg (SC/ST 48 kg).', 'Physical test: 5 of 8 events, then a driving test.', 'You need a valid heavy licence on the last date itself.'],
  },
  {
    cat: '215–220/2026', title: 'Beat Forest Officer (NCA: listed communities only)', gender: 'any',
    lastDate: '2026-12-30', url: `${PDF}2026-11/noti-215-220-26.pdf`,
    pay: '₹27,900 – 63,700', qualification: 'Plus Two or equivalent',
    age: '19–37 (SC/ST 19–39)', community: 'SC, ST, Muslim, Hindu Nadar, E/B/T, Viswakarma (district-wise)',
    height: { general: 168, scst: 160 },
    notes: ['Only for the listed communities and districts.', 'Endurance test: run 2 km in 13 minutes (men) or 15 minutes (women).'],
  },
];

export const APPLY_STEPS = [
  'Create your One Time Registration (OTR) profile on the Thulasi portal (linked from keralapsc.gov.in).',
  'Upload a photo taken within the last 6 months with your name and the date printed on it, plus your signature.',
  'Open the notification, check age, qualification and physical standards, then press “Apply Now”.',
  'Save a printout of the application.',
  'Later: submit the exam CONFIRMATION in your profile in time. Without it the application is rejected.',
  'Download the hall ticket in the last 15 days before the test.',
];

export const SELECTION = [
  'OMR / online written test (100 marks).',
  'Physical measurement and Physical Efficiency Test (pass 5 of 8 events). No second chance after an injury.',
  'Certificate verification and medical certificate.',
  'Ranked list (battalion-wise) with NCC / SPC / sports weightage.',
  'Advice, appointment and police training.',
];

export const GUIDE = [
  {
    title: 'How to study as a beginner',
    body: `
- Follow the **Study Path** in order. Read every lesson, then pass the section test (70%) to open the next.
- Study one lesson a day at first. Write a one-page note in your own words.
- Do the **Daily Practice** every day: it brings back the questions you got wrong until you remember them.
- Read the **News** page for 15 minutes and save important facts as your own flashcards.
- Suggested plan: Foundation in 6 weeks, Intermediate in 8 weeks, Advanced in 8 weeks, then mock tests twice a week.`,
  },
  {
    title: 'In the exam hall',
    body: `
- +1 for a correct answer, **−1/3** for a wrong one. Blank costs nothing (instructions on the 58/2026 paper).
- Guess only when you can remove at least two options.
- First round: all sure questions. Second round: calculations and doubtful ones.
- 100 questions in **90 minutes**, about 54 seconds each.
- The paper is mostly in **Malayalam** (Tamil or Kannada for linguistic minorities), with the English section in English. Use the language button to study in Malayalam.`,
  },
  {
    title: 'Where the marks are',
    body: `
| Part | Marks |
| General Knowledge | 40 |
| Current Affairs | 10 |
| Arithmetic and Mental Ability | 10 |
| General English | 10 |
| Malayalam / Tamil / Kannada | 10 |
| Special Topics (police-related laws) | 20 |
> The 20 law marks are fixed topics with fixed section numbers. They are the easiest marks to secure.`,
  },
];

export const PET = {
  male: {
    label: 'Men', required: 5,
    events: [
      { id: 'm100', name: '100 m run', target: 14, unit: 's', better: 'low' },
      { id: 'mhigh', name: 'High jump', target: 132.2, unit: 'cm', better: 'high' },
      { id: 'mlong', name: 'Long jump', target: 457.2, unit: 'cm', better: 'high' },
      { id: 'mshot', name: 'Shot put (7.264 kg)', target: 609.6, unit: 'cm', better: 'high' },
      { id: 'mball', name: 'Cricket ball throw', target: 6096, unit: 'cm', better: 'high' },
      { id: 'mrope', name: 'Rope climbing (hands only)', target: 365.8, unit: 'cm', better: 'high' },
      { id: 'mpull', name: 'Pull-ups / chin-ups', target: 8, unit: 'times', better: 'high' },
      { id: 'm1500', name: '1500 m run', target: 344, unit: 's', better: 'low', hint: '5 min 44 s = 344 s' },
    ],
  },
  female: {
    label: 'Women', required: 5,
    events: [
      { id: 'f100', name: '100 m run', target: 17, unit: 's', better: 'low' },
      { id: 'fhigh', name: 'High jump', target: 106, unit: 'cm', better: 'high' },
      { id: 'flong', name: 'Long jump', target: 305, unit: 'cm', better: 'high' },
      { id: 'fshot', name: 'Shot put (4 kg)', target: 488, unit: 'cm', better: 'high' },
      { id: 'f200', name: '200 m run', target: 36, unit: 's', better: 'low' },
      { id: 'fthrow', name: 'Throwball throw', target: 1400, unit: 'cm', better: 'high' },
      { id: 'fshuttle', name: 'Shuttle race (25 m × 4)', target: 26, unit: 's', better: 'low' },
      { id: 'fskip', name: 'Skipping in 1 minute', target: 80, unit: 'times', better: 'high' },
    ],
  },
};

export const WARMUP = 'Warm-up 10 min: brisk walk, light jog, arm and leg swings, high knees.';
export const COOLDOWN = 'Cool-down 8 min: slow walk and stretches for calves, thighs, hips and shoulders.';

// Three 4-week phases; index 0 = Monday … 6 = Sunday.
export const WORKOUT = {
  male: [
    { name: 'Phase 1: Build the base (weeks 1–4)', days: [
      ['Easy run 2 km', 'Push-ups 3 × 8', 'Squats 3 × 15', 'Plank 3 × 30 s'],
      ['Sprints 6 × 50 m at 70% effort', 'Standing broad jumps 3 × 5', 'Calf raises 3 × 20'],
      ['Dead hang from bar 4 × 20 s', 'Negative pull-ups 3 × 3', 'Cricket ball throws × 15', 'Lunges 3 × 10 each leg'],
      ['4 × 400 m with 2 min rest', 'Sit-ups 3 × 15'],
      ['Shot put technique × 12 throws', 'Push-ups 3 × 10', 'Box jumps 3 × 6', 'Dead hang 3 × 25 s'],
      ['Test day: time 100 m and 1500 m, record them below', 'High jump technique × 10'],
      ['Rest day: walk and stretch'],
    ] },
    { name: 'Phase 2: Get stronger and faster (weeks 5–8)', days: [
      ['Run 3 km steady', 'Push-ups 4 × 12', 'Squats 4 × 20', 'Plank 3 × 45 s'],
      ['Sprints 8 × 60 m at 85%', 'Long jump run-ups × 10', 'High jump × 12'],
      ['Pull-ups 4 sets (max − 1)', 'Rope climb practice 4 attempts', 'Cricket ball throws × 25'],
      ['5 × 400 m with 90 s rest', 'Leg raises 3 × 12'],
      ['Shot put × 20 throws', 'Lunge jumps 3 × 8', 'Pull-ups 3 sets', 'Farmer carry 3 × 40 m'],
      ['Test day: 3 events of your choice, record them', '1500 m at target pace (92 s per 400 m)'],
      ['Rest day: walk and stretch'],
    ] },
    { name: 'Phase 3: Test readiness (weeks 9–12)', days: [
      ['1500 m timed at race pace', 'Core circuit 3 rounds'],
      ['Block starts × 6, then 4 × 100 m at full effort with long rest', 'Long jump × 10'],
      ['Rope climb × 4', 'Pull-ups 3 × max', 'Shot put × 15'],
      ['6 × 300 m fast with 2 min rest'],
      ['High jump × 10', 'Cricket ball throws × 20', 'Light strength circuit'],
      ['Mock physical test: all 8 events in one morning, record every result'],
      ['Full rest'],
    ] },
  ],
  female: [
    { name: 'Phase 1: Build the base (weeks 1–4)', days: [
      ['Easy run or run-walk 1.5 km', 'Wall push-ups 3 × 10', 'Squats 3 × 12', 'Plank 3 × 20 s'],
      ['Sprints 6 × 40 m at 70%', 'Skipping 5 × 30 s', 'Standing broad jumps 3 × 5'],
      ['Throwball throws × 15', 'Shot put stance practice × 10', 'Lunges 3 × 8 each leg'],
      ['4 × 200 m with 90 s rest', 'Calf raises 3 × 15'],
      ['Skipping 4 × 1 min', 'Knee push-ups 3 × 8', 'Side shuffles 4 × 20 m'],
      ['Test day: time 100 m and 200 m, record them below', 'High jump technique × 8'],
      ['Rest day: walk and stretch'],
    ] },
    { name: 'Phase 2: Get stronger and faster (weeks 5–8)', days: [
      ['Run 2.5 km steady', 'Push-ups 3 × 10', 'Squats 4 × 15', 'Plank 3 × 40 s'],
      ['Sprints 8 × 60 m at 85%', 'Long jump run-ups × 10', 'Skipping 5 × 1 min'],
      ['Shot put × 20', 'Throwball throws × 25', 'Shoulder press 3 × 10'],
      ['4 × 200 m fast', 'Shuttle race 4 × (25 m × 4)'],
      ['High jump × 12', 'Skipping: 1 minute test × 3', 'Core circuit'],
      ['Test day: 3 events of your choice, record them'],
      ['Rest day: walk and stretch'],
    ] },
    { name: 'Phase 3: Test readiness (weeks 9–12)', days: [
      ['200 m timed × 2 with full rest', 'Core circuit 3 rounds'],
      ['Block starts × 6, then 4 × 100 m', 'Long jump × 10'],
      ['Shot put × 15', 'Throwball × 20', 'Skipping 1-minute test × 2'],
      ['Shuttle race timed × 4', '6 × 150 m fast'],
      ['High jump × 10', 'Light strength circuit'],
      ['Mock physical test: all 8 events in one morning, record every result'],
      ['Full rest'],
    ] },
  ],
};

export const SAFETY = 'Get a doctor’s check before starting if you have any heart, breathing, blood pressure or joint problem. Stop at once for chest pain, fainting or sharp pain. Learn rope climbing, shot put and jumps with a coach or on a proper pit or mat, and drink water.';
