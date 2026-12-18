const modules = [
  {
    id: "foundations", number: "01", title: "Start here: your exam map", area: "Orientation", duration: "12 min", icon: "⌖",
    intro: "Build a calm, clear starting point: what the exam checks, how to study, and where to verify the rules.",
    objectives: ["Understand the usual building blocks of Kerala PSC uniformed-service written tests.", "Set up a repeatable study loop: learn, recall, practise, review.", "Know where to verify post-specific eligibility and syllabus."],
    lesson: [
      { heading: "First, identify the exact post", body: "Kerala PSC recruits for different police and uniformed-service posts, and their qualifications, age limits, physical standards, stages and syllabi can differ. Find the post name and category number on the current official notification before planning around any requirement." },
      { heading: "A useful way to prepare", body: "Study one small concept, close your notes and explain it in your own words. Answer questions without looking, then review why every wrong option is wrong. Return to difficult facts the next day and again later in the week. Short retrieval sessions are more useful than repeatedly rereading a page." },
      { heading: "Your recurring subject map", body: "Build general knowledge across Kerala and Indian history, geography, civics and constitution, economy, science and public health, arts, literature, sports and current affairs. Add arithmetic, mental ability, English and the language component shown in your notification. Use the official post syllabus as the final checklist.", fact: "No single subject-weight distribution applies to every recruitment. Do not rely on unofficial marks breakdowns in place of the post's notification and syllabus." }
    ],
    questions: [
      { prompt: "Where should you confirm the qualification and syllabus for a specific Kerala PSC post?", options: ["The latest official Kerala PSC notification for that post", "A social media post with no source", "A syllabus for a different recruitment"], answer: 0, explain: "The post-specific official notification and syllabus are the controlling source; similar post titles can have different conditions." },
      { prompt: "Which study loop best supports long-term recall?", options: ["Read the same notes once, then never test yourself", "Learn, recall without notes, practise, and review errors", "Study only the topics you already know"], answer: 1, explain: "Retrieval practice followed by error review helps reveal gaps and strengthen recall." },
      { prompt: "A physical standard from an older recruitment is always valid for the next one.", options: ["True", "False", "Only if it appears on a coaching poster"], answer: 1, explain: "Standards and selection stages are notification-specific. Check the current post notification." }
    ]
  },
  {
    id: "kerala-history", number: "02", title: "Kerala history & renaissance", area: "Kerala studies", duration: "18 min", icon: "⌂",
    intro: "Place Kerala's social reform movements and modern state formation on a clear timeline.",
    objectives: ["Connect major social reformers with their movements and ideas.", "Distinguish key milestones in Kerala's political history.", "Recall the sequence that led to the formation of Kerala state."],
    lesson: [
      { heading: "A social renaissance", body: "Kerala's nineteenth- and twentieth-century reform movements challenged caste exclusion, unequal access to education and restrictions on public space. Reformers used different approaches: education, organisation, spiritual critique, public action and writing. Learn the problem each movement addressed alongside its people and organisations." },
      { heading: "People and ideas to connect", body: "Sree Narayana Guru is associated with social equality and the principle 'One caste, one religion, one God for man.' Ayyankali campaigned for the rights and education of oppressed communities. Chattampi Swamikal questioned caste and orthodox authority. Sahodaran Ayyappan advocated fraternity and social equality. Vakkom Moulavi contributed to social and educational reform. Study reformers as people working in a shared historical context, not as isolated name-and-date cards." },
      { heading: "The state takes shape", body: "The Aikya Kerala movement sought the unification of Malayalam-speaking regions. Kerala state was formed on 1 November 1956, following the States Reorganisation Act. Travancore-Cochin, Malabar and Kasaragod's administrative history are useful context: learn which territory joined when from a reliable Kerala history source.", fact: "Memory hook: Kerala Piravi is observed on 1 November. When preparing dates, connect each date to the event rather than memorising date lists alone." }
    ],
    questions: [
      { prompt: "On what date was Kerala state formed?", options: ["1 November 1956", "15 August 1947", "26 January 1950"], answer: 0, explain: "Kerala state was formed on 1 November 1956; Kerala Piravi is observed on this date." },
      { prompt: "Which reformer is associated with the principle 'One caste, one religion, one God for man'?", options: ["Ayyankali", "Sree Narayana Guru", "Vakkom Moulavi"], answer: 1, explain: "The principle is associated with Sree Narayana Guru and his social reform work." },
      { prompt: "The Aikya Kerala movement primarily sought:", options: ["Unification of Malayalam-speaking regions", "A new national currency", "A separate language for Malabar"], answer: 0, explain: "Aikya Kerala called for the unification of Malayalam-speaking regions." }
    ]
  },
  {
    id: "constitution", number: "03", title: "Indian constitution & civics", area: "Indian polity", duration: "20 min", icon: "▤",
    intro: "Learn the constitutional framework, fundamental rights and the institutions that govern India.",
    objectives: ["Identify the Preamble's key commitments.", "Differentiate Fundamental Rights and Directive Principles.", "Understand the roles of Parliament, the executive and courts."],
    lesson: [
      { heading: "The constitutional foundation", body: "The Constitution of India was adopted on 26 November 1949 and came into force on 26 January 1950. Its Preamble describes India as a sovereign, socialist, secular, democratic republic and sets out justice, liberty, equality and fraternity as guiding commitments." },
      { heading: "Rights and responsibilities", body: "Fundamental Rights are set out in Part III. They include equality, freedom, protection against exploitation, freedom of religion, cultural and educational rights, and constitutional remedies. Fundamental Duties are in Part IVA. Directive Principles, in Part IV, guide the state; they are not enforceable in court in the same way as Fundamental Rights." },
      { heading: "Who does what?", body: "Parliament makes Union laws and includes the President and two Houses. The executive administers government under the constitutional framework. An independent judiciary interprets law and adjudicates disputes. The Constitution divides legislative powers between Union and states, with a Concurrent List for subjects where both may legislate, subject to constitutional rules.", fact: "Quick distinction: Rights (Part III) are justiciable; Directive Principles (Part IV) are fundamental to governance but are not enforceable by courts on their own." }
    ],
    questions: [
      { prompt: "When did the Constitution of India come into force?", options: ["26 January 1950", "26 November 1949", "15 August 1947"], answer: 0, explain: "It was adopted on 26 November 1949 and came into force on 26 January 1950." },
      { prompt: "Fundamental Rights are principally contained in which part of the Constitution?", options: ["Part III", "Part IV", "Part IVA"], answer: 0, explain: "Part III contains the Fundamental Rights." },
      { prompt: "Which statement about Directive Principles is correct?", options: ["They are in Part IV and guide the state", "They are in Part III and are all individually enforceable", "They replace Fundamental Duties"], answer: 0, explain: "Directive Principles are in Part IV; they are fundamental in governance but are not enforceable by courts on their own." }
    ]
  },
  {
    id: "geography", number: "04", title: "Kerala & Indian geography", area: "Geography", duration: "17 min", icon: "◌",
    intro: "Build a map-first understanding of Kerala's landscape, rivers, climate and physical regions.",
    objectives: ["Trace Kerala's three broad physiographic divisions.", "Explain the role of the Western Ghats and monsoons.", "Use maps to connect rivers, districts and neighbouring states."],
    lesson: [
      { heading: "Three landscapes, one state", body: "Kerala is commonly described through three physiographic divisions: the coastal lowlands, the midlands and the highlands. The Western Ghats rise along much of the eastern boundary and strongly influence rainfall, watersheds, biodiversity and settlement." },
      { heading: "Rivers and rainfall", body: "Kerala's west-flowing rivers run from the Western Ghats toward the Arabian Sea. The state experiences the southwest monsoon and the northeast monsoon, with rainfall varying by season and location. Connect each river to its source region and direction of flow on an outline map rather than learning disconnected lists." },
      { heading: "Map study that sticks", body: "On a blank map, locate Kerala's boundaries, neighbouring states, Arabian Sea, Western Ghats, major rivers and districts. Then redraw the map from memory and check it against an atlas. Keep physical geography separate from administrative boundaries while revising.", fact: "Active recall exercise: draw three horizontal bands—lowland, midland, highland—and annotate how elevation and distance from the Ghats change from west to east." }
    ],
    questions: [
      { prompt: "Which mountain range runs along much of Kerala's eastern side?", options: ["Western Ghats", "Aravalli Range", "Vindhya Range"], answer: 0, explain: "The Western Ghats lie along much of Kerala's eastern boundary." },
      { prompt: "Which sea borders Kerala to the west?", options: ["Arabian Sea", "Bay of Bengal", "Red Sea"], answer: 0, explain: "Kerala's western coastline faces the Arabian Sea." },
      { prompt: "Kerala's broad physiographic divisions are commonly described as:", options: ["Coastal lowlands, midlands and highlands", "Desert, plateau and glacier", "Delta, tundra and steppe"], answer: 0, explain: "These three divisions describe Kerala's broad west-to-east landscape." }
    ]
  },
  {
    id: "science", number: "05", title: "Everyday science & public health", area: "General science", duration: "19 min", icon: "✳",
    intro: "Understand foundational physics, chemistry, biology and practical health concepts.",
    objectives: ["Apply simple principles of force, energy, heat and electricity.", "Connect common materials with basic chemical properties.", "Review health, nutrition, infection prevention and the human body."],
    lesson: [
      { heading: "Physics in everyday life", body: "Force can change an object's motion or shape. Work is done when a force produces displacement. Energy changes form—for example, an electric motor converts electrical energy into motion. Review units and everyday examples for speed, force, work and power; distinguish each quantity carefully." },
      { heading: "Chemistry around you", body: "Matter has physical and chemical properties. Acids and bases can be distinguished by their properties and indicators. During a chemical change, new substances form; a physical change alters form or state without changing the substance's chemical identity. Connect these ideas to familiar household examples." },
      { heading: "Health and biology", body: "The human body depends on organ systems working together. A balanced diet supplies nutrients, safe water and sanitation prevent disease, and vaccination helps the immune system respond to specific infections. Distinguish viruses from bacteria and learn prevention routes from trusted public-health sources.", fact: "Use current public-health guidance from official health authorities for real-world medical decisions. Exam notes are for learning, not personal medical advice." }
    ],
    questions: [
      { prompt: "Which energy transformation happens in a simple electric motor?", options: ["Electrical energy to motion", "Sound energy to mass", "Heat to chemical elements"], answer: 0, explain: "An electric motor converts electrical energy into mechanical motion." },
      { prompt: "Which is an example of a physical change?", options: ["Ice melting", "Iron rusting", "Wood burning"], answer: 0, explain: "Melting changes water's state but not its chemical identity." },
      { prompt: "Vaccination primarily helps the body by:", options: ["Preparing an immune response to a specific infection", "Replacing the need for clean water", "Treating every illness after symptoms begin"], answer: 0, explain: "Vaccines train the immune system to recognize particular pathogens." }
    ]
  },
  {
    id: "maths", number: "06", title: "Arithmetic & mental ability", area: "Quantitative aptitude", duration: "22 min", icon: "＋",
    intro: "Strengthen core calculations, number sense, logical patterns and exam-time problem solving.",
    objectives: ["Calculate percentages, ratios and averages with clear working.", "Solve simple profit, interest, time and distance questions.", "Practise number series and reasoning without guesswork."],
    lesson: [
      { heading: "Work in small steps", body: "Write down what the question gives you and what it asks for. For percentages, convert p% to p/100. For a ratio, multiply every part by the same number to form equivalent ratios. For averages, use total = average × number of values. Estimate first to spot arithmetic mistakes." },
      { heading: "A worked percentage example", body: "Find 15% of 240. Ten per cent is 24; five per cent is 12; so fifteen per cent is 24 + 12 = 36. A second method is 240 × 15 ÷ 100. Practise both and check that your answer is a plausible fraction of the original." },
      { heading: "Reasoning and time strategy", body: "In a number series, compare differences before assuming a multiplication rule. In a word problem, keep units visible. Skip a problem temporarily if you are stuck; secure marks on questions you can solve before returning. Accuracy under time pressure comes from repeated timed practice.", fact: "A useful check: a 25% increase followed by a 25% decrease does not return to the original value. Calculate the second percentage from the changed amount." }
    ],
    questions: [
      { prompt: "What is 15% of 240?", options: ["36", "24", "48"], answer: 0, explain: "10% of 240 is 24 and 5% is 12; together that is 36." },
      { prompt: "The average of 6, 8 and 10 is:", options: ["8", "24", "10"], answer: 0, explain: "(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8." },
      { prompt: "A book marked ₹200 is discounted by 10%. What is the sale price?", options: ["₹180", "₹190", "₹220"], answer: 0, explain: "10% of ₹200 is ₹20; subtract the discount to get ₹180." }
    ]
  },
  {
    id: "languages", number: "07", title: "English & language skills", area: "Language", duration: "18 min", icon: "Aa",
    intro: "Practise grammar, vocabulary and comprehension while checking your post's language-paper requirements.",
    objectives: ["Recognise common subject–verb agreement and tense errors.", "Use context clues and sentence structure to improve comprehension.", "Plan separate practice for English and the language component in your syllabus."],
    lesson: [
      { heading: "English: accuracy before speed", body: "A singular subject normally takes a singular verb in the present tense: 'She walks.' A plural subject normally takes a plural verb: 'They walk.' Identify the subject first, especially when extra phrases separate it from the verb. Review articles, prepositions, tenses and common error correction." },
      { heading: "Vocabulary and comprehension", body: "For an unfamiliar word, examine its surrounding sentence and prefix or suffix. Read the question before returning to the relevant passage. Separate the author's stated idea from your own assumptions. Improve spelling and word use by keeping a small revision list of mistakes." },
      { heading: "Your language paper", body: "The language requirements may differ by post and recruitment. Use the post-specific official syllabus to check whether Malayalam, English or another language is tested and at what level. Practise the prescribed grammar, vocabulary, reading and translation formats; do not assume one common pattern for every post.", fact: "Small correction: 'She walk to work every day' should be 'She walks to work every day.' The singular subject 'she' takes 'walks'." }
    ],
    questions: [
      { prompt: "Choose the grammatically correct sentence.", options: ["She walks to work every day.", "She walk to work every day.", "She walking to work every day."], answer: 0, explain: "In the simple present, 'she' takes the singular verb form 'walks'." },
      { prompt: "Choose the correct article: 'He is ___ honest officer.'", options: ["an", "a", "the"], answer: 0, explain: "'Honest' starts with a vowel sound, so use 'an'." },
      { prompt: "What is the best first step when a language syllabus varies by post?", options: ["Check that post's official syllabus", "Use a friend's unrelated exam notes", "Assume every post has the same paper"], answer: 0, explain: "Start with the exact recruitment's official syllabus and practise its listed language skills." }
    ]
  },
  {
    id: "exam-readiness", number: "08", title: "Current affairs & exam readiness", area: "Revision and strategy", duration: "15 min", icon: "✧",
    intro: "Turn trusted daily reading, spaced revision and notification checks into an exam-ready routine.",
    objectives: ["Make concise, dated current-affairs notes from reliable sources.", "Use a weekly cycle to revisit material and repair weak topics.", "Check recruitment-specific instructions before each selection stage."],
    lesson: [
      { heading: "A reliable current-affairs routine", body: "Read a small number of stories from primary or authoritative sources. Record the date, what happened, where, and why it matters. Separate confirmed facts from commentary. For government initiatives, go to the relevant ministry or department's original release. Recheck a developing story before treating an early report as settled." },
      { heading: "Revise to remember", body: "After each lesson, recall key ideas without notes. Revisit them the next day, later in the week and again in a monthly review. Keep an error log: write the concept you missed, the correct reasoning, and a short question that would help you recall it next time." },
      { heading: "The official notification is your checklist", body: "Before applying, confirm the post name, category number, application deadline, qualifications, age conditions, physical measurements, physical-efficiency tests, document requirements and selection stages from the current official notification. Requirements can change between posts and recruitments. Prepare physically and seek qualified advice if you have a medical concern.", fact: "App current-affairs source links take you to official publishers. This offline-first study app does not fetch or claim to verify live news automatically." }
    ],
    questions: [
      { prompt: "What makes a useful current-affairs study note?", options: ["A dated summary checked against a reliable source", "An unsourced forwarded message", "A prediction presented as a confirmed event"], answer: 0, explain: "Record the date, key facts and source; distinguish verified information from opinion or early reports." },
      { prompt: "Where do post-specific physical standards come from?", options: ["The current official notification for that recruitment", "A fixed rule assumed to apply to every post", "An old social media image"], answer: 0, explain: "Use the exact recruitment's current official notification; standards may vary." },
      { prompt: "A strong weekly revision routine should:", options: ["Revisit lessons and correct errors at spaced intervals", "Avoid all self-testing", "Study only new topics and never review"], answer: 0, explain: "Spaced review and an error log help retain information and address weak areas." }
    ]
  }
];

const dailyQuestions = [
  { prompt: "Kerala state was formed in which year?", options: ["1956", "1947", "1950"], answer: 0, explain: "Kerala state was formed on 1 November 1956." },
  { prompt: "The Constitution of India came into force on:", options: ["26 January 1950", "26 November 1949", "15 August 1947"], answer: 0, explain: "It came into force on 26 January 1950." },
  { prompt: "What is 20% of 350?", options: ["70", "35", "85"], answer: 0, explain: "One fifth of 350 is 70." },
  { prompt: "Which sea lies to the west of Kerala?", options: ["Arabian Sea", "Bay of Bengal", "Caspian Sea"], answer: 0, explain: "Kerala's western coast faces the Arabian Sea." },
  { prompt: "Choose the correct sentence.", options: ["They are ready for the test.", "They is ready for the test.", "They was ready for the test."], answer: 0, explain: "The plural subject 'they' takes 'are' in the present tense." },
  { prompt: "Fundamental Rights are mainly contained in:", options: ["Part III", "Part IV", "Part IVA"], answer: 0, explain: "Part III of the Constitution contains the Fundamental Rights." },
  { prompt: "The average of 12, 16 and 20 is:", options: ["16", "48", "18"], answer: 0, explain: "(12 + 16 + 20) ÷ 3 = 16." },
  { prompt: "Which range strongly shapes Kerala's eastern landscape?", options: ["Western Ghats", "Aravalli Range", "Himalayas"], answer: 0, explain: "The Western Ghats extend along much of Kerala's eastern side." },
  { prompt: "An electric motor converts electrical energy primarily into:", options: ["Mechanical energy", "Chemical energy", "Nuclear energy"], answer: 0, explain: "An electric motor produces mechanical motion." },
  { prompt: "Which is associated with Sree Narayana Guru?", options: ["Social equality and reform", "The discovery of penicillin", "The first Indian satellite"], answer: 0, explain: "Sree Narayana Guru was a leading Kerala social reformer." },
  { prompt: "Find 15% of 200.", options: ["30", "15", "45"], answer: 0, explain: "0.15 × 200 = 30." },
  { prompt: "Which date is Kerala Piravi?", options: ["1 November", "1 January", "15 August"], answer: 0, explain: "Kerala Piravi is observed on 1 November, marking the formation of Kerala." },
  { prompt: "A physical change usually:", options: ["Changes form or state without creating a new substance", "Always creates a new chemical substance", "Changes the number of protons in every atom"], answer: 0, explain: "A physical change alters form or state without changing chemical identity." },
  { prompt: "The Aikya Kerala movement aimed to:", options: ["Unify Malayalam-speaking regions", "Create a new currency", "Change India's national emblem"], answer: 0, explain: "The movement sought a unified Kerala for Malayalam-speaking regions." },
  { prompt: "Choose the correct article: 'She is ___ engineer.'", options: ["an", "a", "the"], answer: 0, explain: "'Engineer' begins with a vowel sound, so use 'an'." }
];

const officialLinks = [
  { type: "Recruitment · Primary source", title: "Kerala Public Service Commission", description: "Search notifications, category numbers, application dates, examination programmes and candidate instructions on the official commission website.", url: "https://www.keralapsc.gov.in/", linkText: "Open Kerala PSC ↗" },
  { type: "Exams · Primary source", title: "PSC candidate portal", description: "Use your registered candidate profile for applications and official examination-related services. Keep login credentials private.", url: "https://thulasi.psc.kerala.gov.in/thulasi/", linkText: "Open candidate portal ↗" },
  { type: "Kerala · Government updates", title: "Kerala PRD", description: "Read press releases and government announcements published by Kerala's Information & Public Relations Department.", url: "https://prd.kerala.gov.in/", linkText: "Open Kerala PRD ↗" },
  { type: "India · Government updates", title: "Press Information Bureau", description: "Check releases from India's ministries and government departments at the official PIB publisher.", url: "https://pib.gov.in/", linkText: "Open PIB ↗" },
  { type: "Economy · Primary source", title: "Reserve Bank of India", description: "Consult RBI releases, policy information and official financial data rather than unsourced summaries.", url: "https://www.rbi.org.in/", linkText: "Open RBI ↗" },
  { type: "Public health · Primary source", title: "Ministry of Health & Family Welfare", description: "Find official national health programmes, advisories and public-health information.", url: "https://mohfw.gov.in/", linkText: "Open MoHFW ↗" }
];

const storageKey = "vellam-psc-study-v1";
const freshState = () => ({ completed: [], bestScore: 0, dailyRecords: {}, notes: [], reminder: "", lastVisit: "", streak: 0, sectionResults: {} });
let state = loadState();
let activeView = "dashboard";
let activeModule = null;
let practiceAnswers = {};
let practiceSeconds = 15 * 60;
let practiceInterval = null;
let toastTimeout;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    return { ...freshState(), ...(saved && typeof saved === "object" ? saved : {}) };
  } catch (error) {
    console.warn("Saved study progress could not be read.", error);
    return freshState();
  }
}
function saveState() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch (error) { notify("Your browser could not save this update. Check local storage is available."); console.error("Could not save study progress.", error); }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function prettyDate(date = new Date(), options = { weekday: "long", month: "long", day: "numeric" }) {
  return new Intl.DateTimeFormat("en-IN", options).format(date);
}
function dayIndex(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000);
}
function currentDailySet() {
  const start = (dayIndex() * 5) % dailyQuestions.length;
  return Array.from({ length: 5 }, (_, i) => dailyQuestions[(start + i) % dailyQuestions.length]);
}
function dailyDone() { return Boolean(state.dailyRecords[todayKey()]); }
function completedCount() { return state.completed.filter(id => modules.some(module => module.id === id)).length; }
function unlockedIndex() { return Math.min(completedCount(), modules.length - 1); }
function moduleUnlocked(index) { return index === 0 || state.completed.includes(modules[index - 1].id); }
function updateStreak() {
  const today = todayKey();
  if (state.lastVisit === today) return;
  const yesterday = todayKey(new Date(Date.now() - 86400000));
  state.streak = state.lastVisit === yesterday ? (state.streak || 0) + 1 : 1;
  state.lastVisit = today;
  saveState();
}
function notify(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 3200);
}
function setView(view) {
  if (practiceInterval && view !== "practice") { clearInterval(practiceInterval); practiceInterval = null; }
  activeView = view;
  activeModule = null;
  render();
}
function openModule(id) {
  const index = modules.findIndex(module => module.id === id);
  if (index < 0 || !moduleUnlocked(index)) return;
  activeModule = id;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function render() {
  const labels = { dashboard: "Overview", path: "Study path", practice: "Daily practice", current: "Current affairs", notes: "My notebook", fitness: "Physical prep" };
  document.querySelector("#breadcrumb-current").textContent = activeModule ? "Lesson" : labels[activeView] || "Overview";
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.view === activeView));
  document.querySelector("#nav-progress").textContent = `${completedCount()}/8`;
  document.querySelector("#sidebar-streak").textContent = `${state.streak} day${state.streak === 1 ? "" : "s"} streak`;
  document.querySelector("#today-label").textContent = prettyDate();
  const root = document.querySelector("#view-root");
  if (activeModule) root.innerHTML = renderLesson(modules.find(module => module.id === activeModule));
  else if (activeView === "dashboard") root.innerHTML = renderDashboard();
  else if (activeView === "path") root.innerHTML = renderPath();
  else if (activeView === "practice") root.innerHTML = renderPractice();
  else if (activeView === "current") root.innerHTML = renderCurrent();
  else if (activeView === "notes") root.innerHTML = renderNotes();
  else if (activeView === "fitness") root.innerHTML = renderFitness();
  bindViewEvents();
}
function renderDashboard() {
  const count = completedCount();
  const firstModule = modules.find((module, index) => !state.completed.includes(module.id) && moduleUnlocked(index));
  const lesson = firstModule ? `<span class="tag">${firstModule.area}</span><strong>${firstModule.title}</strong><small>${firstModule.duration} · Lesson + quick check</small>` : `<span class="tag">Study path complete</span><strong>Brilliant work. Keep revising.</strong><small>Revisit any lesson or take today's practice set.</small>`;
  const action = firstModule ? `<button class="button button-green lesson-action" data-open-module="${firstModule.id}">Continue <span>→</span></button>` : `<button class="button button-green lesson-action" data-view="practice">Practise today <span>→</span></button>`;
  const weeklyRows = Array.from({ length: 5 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (4 - i));
    const key = todayKey(date);
    const done = Boolean(state.dailyRecords[key]);
    return `<div class="week-row"><span class="day-dot ${done ? "done" : ""}">${done ? "✓" : prettyDate(date, { weekday: "narrow" })}</span><div><strong>${i === 4 ? "Today" : prettyDate(date, { weekday: "long" })}</strong><small>${done ? `${state.dailyRecords[key].score}/5 daily practice` : "A short practice session"}</small></div><span class="week-status">${done ? "Complete" : "—"}</span></div>`;
  }).join("");
  return `<section class="hero"><div class="hero-copy"><span class="eyebrow">YOUR KERALA PSC JOURNEY · ONE DAY AT A TIME</span><h1>A little every day<br>goes a long way.</h1><p>Build your foundations. Practise with purpose. Grow into the uniformed-service exam with confidence.</p><button class="button button-dark" data-view="practice">Start today's practice <span>→</span></button></div><div class="hero-illustration" aria-hidden="true"><div class="sun"></div><div class="hill"></div><div class="hero-book"></div></div></section>
  <div class="section-heading"><div><span class="eyebrow">YOUR PROGRESS</span><h2>Keep your momentum</h2></div><button class="text-link" data-view="path">View study path →</button></div>
  <section class="stats-grid">
    <div class="stat-card"><div class="stat-top"><span>Lessons completed</span><span class="stat-icon">▤</span></div><span class="stat-value">${count}<span class="stat-unit">of ${modules.length}</span></span></div>
    <div class="stat-card"><div class="stat-top"><span>Daily practice today</span><span class="stat-icon">◷</span></div><span class="stat-value">${dailyDone() ? `${state.dailyRecords[todayKey()].score}/5` : "Not yet"}<span class="stat-unit">${dailyDone() ? "questions" : "5 questions"}</span></span></div>
    <div class="stat-card"><div class="stat-top"><span>Best daily score</span><span class="stat-icon">✳</span></div><span class="stat-value">${state.bestScore}<span class="stat-unit">of 5</span></span></div>
    <div class="stat-card"><div class="stat-top"><span>Study streak</span><span class="stat-icon">↗</span></div><span class="stat-value">${state.streak}<span class="stat-unit">day${state.streak === 1 ? "" : "s"}</span></span></div>
  </section>
  <section class="dashboard-grid" style="margin-top:13px">
    <div class="panel"><div class="panel-title"><h3>Your next lesson</h3><span>${count}/${modules.length} complete</span></div><div class="continue-card"><div class="lesson-art">${firstModule ? firstModule.icon : "✧"}</div><div class="lesson-copy">${lesson}</div>${action}</div><div class="progress-track"><div class="progress-fill" style="width:${count / modules.length * 100}%"></div></div><div class="progress-caption"><span>Your learning path</span><span>${Math.round(count / modules.length * 100)}%</span></div></div>
    <div class="panel"><div class="panel-title"><h3>This week's rhythm</h3><span>Last 5 days</span></div><div class="week-list">${weeklyRows}</div></div>
  </section>
  <section class="current-strip"><span class="current-mark">◉</span><div style="flex:1"><strong>Today's current affairs, from the source</strong><p>Read original updates from Kerala PRD, PIB and other official publishers. This study desk won't present unverified headlines as live news.</p></div><button class="text-link" data-view="current">Open sources →</button></section>`;
}
function renderPath() {
  const cards = modules.map((module, index) => {
    const complete = state.completed.includes(module.id);
    const unlocked = moduleUnlocked(index);
    const stateLabel = complete ? `<span>✓ Complete</span>` : unlocked ? `<button data-open-module="${module.id}">Start lesson →</button>` : `<span class="locked-text">🔒 Locked</span>`;
    return `<article class="module-card ${unlocked ? "" : "is-locked"}"><div class="module-number">${complete ? "✓" : module.number}</div><div><h3>${module.title}</h3><p>${module.intro}</p><div class="module-meta"><span>${module.area}</span><span>·</span><span>${module.duration}</span><span>·</span><span>3-question check</span></div></div><div class="module-state">${stateLabel}</div></article>`;
  }).join("");
  return `<header class="page-heading"><div><span class="eyebrow">FROM FIRST STEPS TO EXAM DAY</span><h1>Your study path</h1><p>Eight short, sequenced modules take you from exam foundations to revision strategy. Score at least 2 out of 3 in each lesson check to open the next one. Your progress stays on this device.</p></div><button class="button button-quiet" data-view="practice">Daily practice →</button></header><div class="path-layout"><section class="module-list">${cards}</section><aside><div class="side-panel"><span class="eyebrow">THE STUDY LOOP</span><h3>Learn. Recall. Review.</h3><p>Read a focused lesson, answer without your notes, then use the explanation to understand the reasoning—not just the right letter.</p><div class="learning-tip"><span>✳</span><span>Missed a question? Revisit the idea in your next study session and try again.</span></div></div><div class="side-panel"><span class="eyebrow">A QUICK REMINDER</span><h3>Check your post's syllabus.</h3><p>This path covers shared foundations. The current Kerala PSC notification is the authority on the exact exam, eligibility, physical standards and selection stages for your post.</p><div class="learning-tip"><span>↗</span><span><a href="https://www.keralapsc.gov.in/" target="_blank" rel="noopener noreferrer">Open the official Kerala PSC website</a></span></div></div></aside></div>`;
}
function renderLesson(module) {
  const body = module.lesson.map((section) => `<section><h2>${section.heading}</h2><p>${section.body}</p>${section.fact ? `<div class="fact-box"><strong>Remember</strong> · ${section.fact}</div>` : ""}</section>`).join("");
  const questions = module.questions.map((question, qi) => `<div class="question-block"><p class="question-prompt">${qi + 1}. ${question.prompt}</p><div class="option-list">${question.options.map((option, oi) => `<label class="option"><input type="radio" name="lesson-${module.id}-${qi}" value="${oi}"><span>${option}</span></label>`).join("")}</div></div>`).join("");
  return `<article class="lesson-view"><button class="back-link" data-view="path">← Back to study path</button><header class="lesson-header"><span class="eyebrow">${module.number} · ${module.area.toUpperCase()} · ${module.duration.toUpperCase()}</span><h1>${module.title}</h1><p>${module.intro}</p></header><div class="lesson-content"><h2>By the end, you can…</h2><ul>${module.objectives.map(item => `<li>${item}</li>`).join("")}</ul>${body}</div><form class="quiz-card" id="lesson-quiz" data-module="${module.id}"><span class="eyebrow">QUICK CHECK · ALL 3 QUESTIONS</span><h2>Can you recall it?</h2><p>Choose one answer for every question. Get at least 2 right to unlock the next lesson.</p>${questions}<div class="quiz-feedback" id="lesson-feedback"></div><button class="button button-green" type="submit">Check my answers →</button></form></article>`;
}
function renderPractice() {
  if (dailyDone()) {
    const record = state.dailyRecords[todayKey()];
    const retry = `<button class="button button-green" data-retry-practice>Practise again →</button>`;
    return `<header class="page-heading"><div><span class="eyebrow">A SMALL SESSION, EVERY DAY</span><h1>Daily practice</h1><p>Five mixed questions help keep yesterday's learning fresh.</p></div></header><section class="result-card"><div class="result-score">${record.score}<span style="font-size:21px;color:#92988b">/5</span></div><h2>${record.score >= 4 ? "Strong work. Keep it up." : "A steady step forward."}</h2><p>You completed today's practice. Your result is saved on this device. Come back tomorrow for a fresh set.</p>${retry}</section>`;
  }
  const questions = currentDailySet().map((question, qi) => `<div class="question-block"><p class="question-prompt">${qi + 1}. ${question.prompt}</p><div class="option-list">${question.options.map((option, oi) => `<label class="option"><input type="radio" name="daily-${qi}" value="${oi}"><span>${option}</span></label>`).join("")}</div></div>`).join("");
  return `<header class="page-heading"><div><span class="eyebrow">A SMALL SESSION, EVERY DAY</span><h1>Daily practice</h1><p>Five mixed questions pulled from the study foundations. Learn from each explanation, whether you get it right or not.</p></div></header><div class="practice-banner"><div><strong>One focused round</strong><br><span>Five questions · History, civics, maths, science & language</span></div><span class="timer" id="practice-timer">15:00</span></div><form class="quiz-card" id="daily-quiz"><span class="eyebrow">${escapeHtml(prettyDate())} · DAILY SET</span><h2>Take a breath, then begin.</h2><p>Your answers and result stay in this browser.</p>${questions}<div class="quiz-feedback" id="daily-feedback"></div><button class="button button-green" type="submit">Finish today's practice →</button></form>`;
}
function renderCurrent() {
  const cards = officialLinks.map(link => `<a class="resource-card" href="${link.url}" target="_blank" rel="noopener noreferrer"><span class="resource-type">${link.type}</span><h3>${link.title}</h3><p>${link.description}</p><span class="resource-open">${link.linkText}</span></a>`).join("");
  return `<header class="page-heading"><div><span class="eyebrow">READ WIDELY · VERIFY AT THE SOURCE</span><h1>Current affairs</h1><p>A reliable starting shelf for today's reading, Kerala updates and recruitment notices.</p></div></header><div class="notice"><strong>About updates:</strong> This app does not fetch or claim to verify live headlines automatically. Open the official publisher below for the latest release, note the date and source, and save what you learn in your notebook. Always check Kerala PSC notices directly for recruitment updates.</div><section class="resource-grid">${cards}</section><div class="panel" style="margin-top:14px"><div class="panel-title"><h3>Make one story stick</h3><button class="text-link" data-view="notes">Open notebook →</button></div><p style="margin:0;color:#858a80;font-size:11px;line-height:1.75">For each useful update, note: <strong>What happened?</strong> · <strong>When?</strong> · <strong>Which official source?</strong> · <strong>Why might it matter?</strong> Add the entry to your notebook so you can revise it later.</p></div>`;
}
function renderNotes() {
  const notes = [...state.notes].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const entries = notes.length ? notes.map(note => `<article class="note-entry"><time>${escapeHtml(prettyDate(new Date(note.createdAt), { day: "numeric", month: "long", year: "numeric" }))}</time><h3>${escapeHtml(note.title)}</h3><p>${escapeHtml(note.body)}</p></article>`).join("") : `<div class="empty-state">Your notebook is ready. Save a current-affairs story, a tricky fact or a lesson you want to revisit.</div>`;
  return `<header class="page-heading"><div><span class="eyebrow">YOUR PRIVATE REVISION SPACE</span><h1>My notebook</h1><p>Keep concise current-affairs notes, memorable facts and corrections in one place. Notes are saved only in this browser.</p></div></header><div class="notice">For current affairs, include the publisher and date in your note. Avoid copying claims from unverified forwards.</div><form class="note-form" id="note-form"><label class="field-label" for="note-title">A short title</label><input id="note-title" maxlength="100" placeholder="e.g. Kerala government update — 18 Dec"><label class="field-label" for="note-body">Key facts and source</label><textarea id="note-body" maxlength="1500" placeholder="What happened? When? Which reliable source? Why is it worth remembering?"></textarea><button class="button button-green" type="submit">Save to my notebook →</button></form><section class="note-list">${entries}</section>`;
}
function renderFitness() {
  return `<header class="page-heading"><div><span class="eyebrow">BUILD THE HABIT · TRAIN SAFELY</span><h1>Physical preparation</h1><p>A sustainable starting framework for general fitness. The exact physical measurements, events and qualifying standards depend on the post-specific notification.</p></div></header><div class="notice"><strong>Important:</strong> This is general fitness education, not an official physical-test syllabus, medical advice or a guarantee of qualification. Confirm every event, standard, exemption and medical requirement in the current Kerala PSC notification. If you have a health concern, speak with a qualified healthcare professional before training.</div><section class="fitness-layout"><article class="fitness-card"><span class="eyebrow">BUILD A BASE</span><h3>Start below your limit.</h3><p>If you are new to exercise, begin with a comfortable walking pace, short sessions and rest days. Increase duration or intensity gradually—never both sharply at once.</p><ul><li>Walk regularly at a pace where you can speak.</li><li>Add basic mobility and bodyweight strength progressively.</li><li>Warm up, cool down, hydrate and prioritise sleep.</li></ul></article><article class="fitness-card"><span class="eyebrow">KEEP A LOG</span><h3>Consistency over intensity.</h3><p>Track date, activity, approximate duration, how it felt and recovery. Rest when unwell or injured. Pain, dizziness, chest discomfort or unusual breathlessness are reasons to stop and seek appropriate medical advice.</p><ul><li>Choose repeatable sessions that fit your current fitness.</li><li>Build a weekly routine with recovery time.</li><li>Use properly fitted footwear and safe surroundings.</li></ul></article><article class="fitness-card wide"><span class="eyebrow">BEFORE A PHYSICAL TEST</span><h3>Read the current notification—not a forwarded chart.</h3><p>Kerala PSC recruitment notifications specify the applicable measurement standards, physical-efficiency events, qualifying conditions, documents and selection arrangements for a post. These may differ by category and recruitment. Verify the official notice for your exact category number, and use any official instructions or published corrections. For safe event-specific preparation, seek an appropriately qualified coach.</p><a class="button button-quiet" href="https://www.keralapsc.gov.in/" target="_blank" rel="noopener noreferrer">Check Kerala PSC notifications ↗</a></article></section>`;
}
function bindViewEvents() {
  document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", event => {
    event.preventDefault();
    const view = button.dataset.view;
    if (view) setView(view);
    document.querySelector("#sidebar").classList.remove("open");
  }));
  document.querySelectorAll("[data-open-module]").forEach(button => button.addEventListener("click", () => openModule(button.dataset.openModule)));
  document.querySelectorAll("[data-retry-practice]").forEach(button => button.addEventListener("click", () => {
    delete state.dailyRecords[todayKey()];
    saveState();
    render();
  }));
  const lessonForm = document.querySelector("#lesson-quiz");
  if (lessonForm) lessonForm.addEventListener("submit", submitLesson);
  const dailyForm = document.querySelector("#daily-quiz");
  if (dailyForm) {
    practiceSeconds = 15 * 60;
    startTimer();
    dailyForm.addEventListener("submit", submitDaily);
  }
  const noteForm = document.querySelector("#note-form");
  if (noteForm) noteForm.addEventListener("submit", submitNote);
}
function startTimer() {
  if (practiceInterval) clearInterval(practiceInterval);
  practiceInterval = setInterval(() => {
    const timer = document.querySelector("#practice-timer");
    if (!timer) { clearInterval(practiceInterval); practiceInterval = null; return; }
    practiceSeconds = Math.max(0, practiceSeconds - 1);
    timer.textContent = `${String(Math.floor(practiceSeconds / 60)).padStart(2, "0")}:${String(practiceSeconds % 60).padStart(2, "0")}`;
    if (practiceSeconds === 0) { clearInterval(practiceInterval); practiceInterval = null; notify("Time is up. Finish when you are ready; there is no penalty for learning."); }
  }, 1000);
}
function submitLesson(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const module = modules.find(item => item.id === form.dataset.module);
  const results = module.questions.map((question, qi) => {
    const selected = form.querySelector(`input[name="lesson-${module.id}-${qi}"]:checked`);
    return selected ? Number(selected.value) : -1;
  });
  if (results.includes(-1)) {
    const feedback = document.querySelector("#lesson-feedback");
    feedback.textContent = "Choose one answer for each question before checking your work.";
    feedback.classList.add("error");
    return;
  }
  const score = results.reduce((sum, answer, index) => sum + (answer === module.questions[index].answer ? 1 : 0), 0);
  form.querySelectorAll(".option").forEach(label => {
    const input = label.querySelector("input");
    const questionIndex = Number(input.name.split("-").at(-1));
    if (Number(input.value) === module.questions[questionIndex].answer) label.classList.add("correct");
    else if (input.checked) label.classList.add("incorrect");
  });
  const feedback = document.querySelector("#lesson-feedback");
  feedback.classList.remove("error");
  if (score >= 2) {
    if (!state.completed.includes(module.id)) state.completed.push(module.id);
    state.sectionResults[module.id] = score;
    saveState();
    const next = modules[modules.findIndex(item => item.id === module.id) + 1];
    feedback.textContent = next ? `You got ${score}/3. ${next.title} is now unlocked. Read the explanations above, then continue when you're ready.` : `You got ${score}/3. You've completed the full study path—revisit lessons and keep practising.`;
    notify(next ? "Lesson complete — the next section is unlocked." : "Study path complete — excellent work.");
    renderProgressOnly();
  } else {
    state.sectionResults[module.id] = score;
    saveState();
    feedback.textContent = `You got ${score}/3. At least 2 are needed to unlock the next lesson. Read the highlighted answers and explanations, review the lesson, then try again.`;
  }
}
function renderProgressOnly() {
  document.querySelector("#nav-progress").textContent = `${completedCount()}/8`;
  document.querySelector("#sidebar-streak").textContent = `${state.streak} day${state.streak === 1 ? "" : "s"} streak`;
}
function submitDaily(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const questions = currentDailySet();
  const answers = questions.map((_, qi) => {
    const selected = form.querySelector(`input[name="daily-${qi}"]:checked`);
    return selected ? Number(selected.value) : -1;
  });
  if (answers.includes(-1)) {
    const feedback = document.querySelector("#daily-feedback");
    feedback.textContent = "Answer all five questions before finishing your daily set.";
    feedback.classList.add("error");
    return;
  }
  const score = answers.reduce((sum, answer, index) => sum + (answer === questions[index].answer ? 1 : 0), 0);
  questions.forEach((question, qi) => form.querySelectorAll(`input[name="daily-${qi}"]`).forEach(input => {
    const label = input.closest(".option");
    if (Number(input.value) === question.answer) label.classList.add("correct");
    else if (input.checked) label.classList.add("incorrect");
  }));
  state.dailyRecords[todayKey()] = { score, completedAt: new Date().toISOString() };
  state.bestScore = Math.max(state.bestScore, score);
  saveState();
  if (practiceInterval) { clearInterval(practiceInterval); practiceInterval = null; }
  const feedback = document.querySelector("#daily-feedback");
  feedback.classList.remove("error");
  feedback.textContent = `You scored ${score}/5. Green answers show the correct choice. Your daily result is saved.`;
  notify(`Daily practice complete — ${score}/5. Keep showing up.`);
  setTimeout(() => { if (activeView === "practice" && !activeModule) render(); }, 1400);
}
function submitNote(event) {
  event.preventDefault();
  const titleField = document.querySelector("#note-title");
  const bodyField = document.querySelector("#note-body");
  const title = titleField.value.trim();
  const body = bodyField.value.trim();
  if (!title || !body) { notify("Add a short title and your key facts before saving."); return; }
  state.notes.push({ title, body, createdAt: new Date().toISOString() });
  saveState();
  render();
  notify("Saved to your notebook on this device.");
}
function openReminder() {
  const dialog = document.querySelector("#reminder-modal");
  document.querySelector("#reminder-time").value = state.reminder || "19:00";
  const status = document.querySelector("#reminder-state");
  status.textContent = state.reminder ? `Your daily reminder is set for ${state.reminder}.` : "No daily reminder set yet.";
  if (!dialog.open) dialog.showModal();
}
async function saveReminder(event) {
  if (event) event.preventDefault();
  const time = document.querySelector("#reminder-time").value;
  if (!time) { notify("Choose a reminder time first."); return; }
  if (!("Notification" in window)) {
    notify("This browser does not support notifications. Your chosen time was not saved.");
    return;
  }
  if (Notification.permission === "denied") {
    notify("Notifications are blocked in browser settings. Allow them for this site, then try again.");
    return;
  }
  if (Notification.permission !== "granted") {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      notify("Notification permission was not granted, so the reminder was not saved.");
      return;
    }
  }
  state.reminder = time;
  saveState();
  document.querySelector("#reminder-state").textContent = `Daily reminder set for ${time}. Keep this app open for the reminder to run.`;
  document.querySelector("#reminder-modal").close();
  notify(`Daily reminder set for ${time}. Keep this app open for it to run.`);
  checkReminder();
}
function checkReminder() {
  if (!state.reminder || !("Notification" in window) || Notification.permission !== "granted") return;
  const now = new Date();
  const currentMinute = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const firedKey = `vellam-reminder-fired-${todayKey()}`;
  if (currentMinute === state.reminder && localStorage.getItem(firedKey) !== "yes") {
    localStorage.setItem(firedKey, "yes");
    if (!dailyDone()) new Notification("A little practice goes a long way", { body: "Your Kerala PSC daily practice is ready when you are." });
    else new Notification("Your study nudge", { body: "Today's practice is done. Take a moment to review a lesson." });
  }
}
document.querySelectorAll(".nav-link").forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
document.querySelector("#mobile-menu").addEventListener("click", () => document.querySelector("#sidebar").classList.toggle("open"));
document.querySelector("#reminder-shortcut").addEventListener("click", openReminder);
document.querySelector("#reminder-form").addEventListener("submit", saveReminder);
document.querySelector("#reminder-modal").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
updateStreak();
render();
checkReminder();
setInterval(checkReminder, 30000);
