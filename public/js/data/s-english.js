export const english1 = {
  id: 'english-1',
  title: 'English Grammar I: Basics',
  ml: 'Parts of speech, sentences, agreement, articles',
  part: 'english-gr',
  lessons: [
    {
      title: 'Parts of speech and types of sentences',
      body: `
## Eight parts of speech
| Part | Job | Example |
| Noun | names | **Ravi**, **honesty** |
| Pronoun | replaces a noun | he, they |
| Verb | action or state | run, is |
| Adjective | describes a noun | **tall** man |
| Adverb | describes a verb or adjective | runs **fast** |
| Preposition | shows relation | in, on, at |
| Conjunction | joins | and, but, because |
| Interjection | feeling | Alas! |

## Four sentence types
- **Statement** (declarative): The sun rises in the east.
- **Question** (interrogative): Where are you going?
- **Command / request** (imperative): Shut the door.
- **Exclamation**: What a beautiful day!
- Change: “It is a very good idea.” → “What a good idea!”`,
    },
    {
      title: 'Subject–verb agreement',
      body: `
- Singular subject → verb with **-s**: He **goes**. Plural → no -s: They **go**.
- **Each, every, everyone, either, neither, nobody** take a singular verb.
- “One of the boys **is**…” (singular verb).
- “A and B” → plural; “bread and butter” (one dish) → singular.
- With **or / nor**, the verb agrees with the **nearer** subject: Neither he nor his friends **are** here.
- With **as well as, along with, together with**, agree with the **first** subject: The captain, along with the players, **was** present.
- “The number of students **is**…” but “A number of students **are**…”.
- Always singular: news, mathematics, physics. Always plural: police, cattle, people.`,
    },
    {
      title: 'Articles, auxiliaries and question tags',
      body: `
## Articles
- **a** before a consonant **sound**, **an** before a vowel **sound**: **a** university, **an** hour, **an** MLA, **a** one-rupee note.
- **the**: rivers, seas, mountain ranges, newspapers, superlatives, unique things (the sun).
- No article: most country and city names, meals, games, languages.

## Modals
| Modal | Use |
| can / could | ability, polite request |
| may / might | permission, possibility |
| must | strong obligation |
| should / ought to | advice |
| used to | past habit |

## Question tags
- Positive sentence → negative tag, and the reverse: He is here, **isn’t he?**
- I am late, **aren’t I?** · Let us go, **shall we?** · Open the door, **will you?**
- With never, hardly, nothing (negative words) use a **positive** tag: He never lies, **does he?**`,
    },
  ],
  questions: [
    ['Choose the correct sentence', 'One of the boys is absent.', 'One of the boys are absent.', 'One of the boy is absent.', 'One of boys are absent.', '“One of” + plural noun + singular verb.'],
    ['Neither the teacher nor the students ___ present.', 'were', 'was', 'is', 'has', 'The verb agrees with the nearer subject, “students”.'],
    ['The captain, along with his players, ___ arrived.', 'has', 'have', 'are', 'were', 'Agree with “the captain”.'],
    ['The police ___ investigating the case.', 'are', 'is', 'was', 'has', '“Police” is plural.'],
    ['Each of the students ___ a book.', 'has', 'have', 'are having', 'were', '“Each” is singular.'],
    ['He is ___ honest man.', 'an', 'a', 'the', 'no article', '“Honest” starts with a vowel sound.'],
    ['She studies at ___ university.', 'a', 'an', 'the an', 'no article', '“University” begins with a “yu” sound.'],
    ['___ Ganga is a holy river.', 'The', 'A', 'An', 'No article', 'Names of rivers take “the”.'],
    ['I waited for ___ hour.', 'an', 'a', 'the a', 'no article', 'The h is silent.'],
    ['You are a student, ___?', 'aren’t you', 'are you', 'isn’t it', 'don’t you', 'Positive sentence, negative tag.'],
    ['Let us play, ___?', 'shall we', 'will we', 'do we', 'won’t you', 'Tag for “Let us”.'],
    ['He hardly speaks, ___?', 'does he', 'doesn’t he', 'is he', 'isn’t he', '“Hardly” is negative, so the tag is positive.'],
    ['I am right, ___?', 'aren’t I', 'am not I', 'isn’t it', 'don’t I', 'Fixed usage.'],
    ['___ I come in, sir?', 'May', 'Will', 'Shall', 'Must', 'Asking permission.'],
    ['You ___ wear a helmet while riding; it is the law.', 'must', 'may', 'might', 'could', 'Obligation.'],
    ['She sings beautifully. “Beautifully” is', 'an adverb', 'an adjective', 'a noun', 'a preposition', 'It describes “sings”.'],
    ['Honesty is the best policy. “Honesty” is', 'an abstract noun', 'an adjective', 'a proper noun', 'a verb', 'A quality.'],
    ['“What a lovely flower!” is', 'an exclamatory sentence', 'a declarative sentence', 'an imperative sentence', 'an interrogative sentence', 'It expresses feeling.'],
    ['The number of accidents ___ increased.', 'has', 'have', 'are', 'were', '“The number of” is singular.'],
    ['Bread and butter ___ my breakfast.', 'is', 'are', 'were', 'have', 'One combined dish.'],
  ],
};

export const english2 = {
  id: 'english-2',
  title: 'English Grammar II: Tenses, Voice, Speech',
  ml: 'Tenses, conditionals, prepositions, voice, speech',
  part: 'english-gr',
  lessons: [
    {
      title: 'Tenses and conditionals',
      body: `
| Tense | Form | Signal words |
| Simple present | go / goes | always, every day |
| Present continuous | is going | now |
| Present perfect | has gone | just, already, since, for |
| Simple past | went | yesterday, ago, last week |
| Past perfect | had gone | the earlier of two past actions |
| Future | will go | tomorrow |
- **since** + point of time (since 2020); **for** + length of time (for two years).

## Conditionals
| Type | If-clause | Main clause |
| Real | If it rains | I **will stay** |
| Unreal now | If I **were** rich | I **would help** |
| Unreal past | If he **had studied** | he **would have passed** |
> Never put “will” or “would” in the if-clause.`,
    },
    {
      title: 'Prepositions, correlatives, infinitive and gerund',
      body: `
## Prepositions
- **at** 5 o’clock, **on** Monday, **in** June.
- good **at**, afraid **of**, fond **of**, interested **in**, married **to**, angry **with** a person, die **of** a disease, depend **on**, prefer A **to** B, superior **to**.
- **between** two, **among** many. **beside** = next to; **besides** = in addition to.

## Correlatives
either…or · neither…nor · not only…but also · no sooner…**than** · hardly/scarcely…**when** · so…that · too…to.

## Infinitive and gerund
- Gerund (-ing) after: enjoy, avoid, finish, mind, suggest, look forward to.
- Infinitive (to + verb) after: want, decide, hope, promise, agree.`,
    },
    {
      title: 'Active–passive, direct–indirect, comparison, error correction',
      body: `
## Passive = object + be + past participle + by + subject
| Active | Passive |
| He writes a letter. | A letter is written by him. |
| He wrote a letter. | A letter was written by him. |
| He is writing a letter. | A letter is being written by him. |
| He has written a letter. | A letter has been written by him. |

## Reported speech (past reporting verb)
- is → was, will → would, can → could, went → had gone
- today → that day, tomorrow → the next day, yesterday → the previous day, here → there, this → that
- Questions: asked **if/whether** or the wh-word, with statement word order.
- Universal truths do not change.

## Degrees of comparison
tall, taller, tallest. Irregular: good/better/best, bad/worse/worst. Never “more better”. “He is **the** tallest boy **in** the class.” “Better **than** any **other** student.”`,
    },
  ],
  questions: [
    ['He ___ here since 2020.', 'has been working', 'is working', 'was working', 'works', 'Present perfect continuous with “since”.'],
    ['The train ___ before we reached the station.', 'had left', 'has left', 'leaves', 'was leave', 'Earlier past action.'],
    ['She ___ to Kochi yesterday.', 'went', 'has gone', 'goes', 'had go', '“Yesterday” needs the simple past.'],
    ['If it rains, we ___ at home.', 'will stay', 'would stay', 'stayed', 'would have stayed', 'Real condition.'],
    ['If I ___ a bird, I would fly.', 'were', 'am', 'will be', 'have been', 'Unreal present.'],
    ['If he had worked hard, he ___.', 'would have passed', 'would pass', 'will pass', 'had passed', 'Unreal past.'],
    ['She is good ___ mathematics.', 'at', 'on', 'with', 'for', '“good at”.'],
    ['He has been ill ___ Monday.', 'since', 'for', 'from', 'by', 'Point of time.'],
    ['Divide the sweets ___ the five children.', 'among', 'between', 'beside', 'within', 'More than two.'],
    ['No sooner did the bell ring ___ the students rushed out.', 'than', 'when', 'then', 'that', '“No sooner… than”.'],
    ['Hardly had I reached ___ it began to rain.', 'when', 'than', 'then', 'that', '“Hardly… when”.'],
    ['I enjoy ___ books.', 'reading', 'to read', 'read', 'to reading', '“enjoy” takes a gerund.'],
    ['I look forward to ___ you.', 'meeting', 'meet', 'be met', 'have met', '“look forward to” + -ing.'],
    ['Passive of “The police caught the thief.”', 'The thief was caught by the police.', 'The thief is caught by the police.', 'The thief has caught the police.', 'The thief was being catch by the police.', 'Simple past passive.'],
    ['Passive of “She is singing a song.”', 'A song is being sung by her.', 'A song is sung by her.', 'A song was being sung by her.', 'A song has been sung by her.', 'Present continuous passive.'],
    ['He said, “I am busy.” (indirect)', 'He said that he was busy.', 'He said that I am busy.', 'He said that he is being busy.', 'He told that I was busy.', 'Tense and pronoun change.'],
    ['She asked me, “Where do you live?” (indirect)', 'She asked me where I lived.', 'She asked me where did I live.', 'She asked me where do I live.', 'She asked where you live.', 'Statement word order.'],
    ['Kerala is greener than ___ state in India.', 'any other', 'any', 'all', 'the other', 'Exclude the thing being compared.'],
    ['Choose the correct sentence', 'He is senior to me.', 'He is senior than me.', 'He is more senior than me.', 'He is senior from me.', 'Senior, junior, superior take “to”.'],
    ['He is too weak ___ walk.', 'to', 'that', 'for', 'so', '“too… to”.'],
    ['Find the correct sentence', 'I saw him yesterday.', 'I have seen him yesterday.', 'I had see him yesterday.', 'I seen him yesterday.', 'A past time word takes the simple past.'],
  ],
};

export const english3 = {
  id: 'english-3',
  title: 'English Vocabulary',
  ml: 'Synonyms, antonyms, idioms, one-word substitutes',
  part: 'english-voc',
  lessons: [
    {
      title: 'Plurals, gender, collective nouns and word formation',
      body: `
| Singular | Plural |
| child | children |
| criterion | criteria |
| phenomenon | phenomena |
| thesis | theses |
| brother-in-law | brothers-in-law |
- Gender: nephew/niece, hero/heroine, monk/nun, bachelor/spinster, horse/mare, drake/duck.
- Collective: a **flock** of birds, **herd** of cattle, **bunch** of keys, **pack** of wolves, **swarm** of bees, **fleet** of ships.
- Prefixes: un-happy, dis-honest, il-legal, im-possible, ir-regular, mis-take.
- Compounds: blackboard, mother-tongue, passer-by.`,
    },
    {
      title: 'Synonyms, antonyms, phrasal verbs',
      body: `
| Word | Synonym | Antonym |
| abundant | plentiful | scarce |
| brave | courageous | cowardly |
| ancient | old | modern |
| generous | liberal | stingy |
| humble | modest | proud |
| transparent | clear | opaque |
| victory | triumph | defeat |

| Phrasal verb | Meaning |
| give up | stop, surrender |
| look after | take care of |
| put off | postpone |
| call off | cancel |
| bring up | raise a child |
| look into | investigate |
| turn down | reject |
| run over | knock down with a vehicle |`,
    },
    {
      title: 'One-word substitutes, idioms, foreign phrases, spelling, abbreviations',
      body: `
| Phrase | One word |
| one who cannot read or write | illiterate |
| government by the people | democracy |
| one who believes in God / not | theist / atheist |
| a doctor for the eyes | ophthalmologist |
| one who walks on foot | pedestrian |
| that which cannot be avoided | inevitable |

## Idioms
once in a blue moon (rarely) · a piece of cake (very easy) · at the eleventh hour (last moment) · break the ice (start a conversation) · burn the midnight oil (study late).

## Foreign phrases
bona fide (genuine) · status quo (present state) · vice versa (the other way round) · ad hoc (for this purpose) · prima facie (at first sight) · suo motu (on its own).

## Often confused
principal (chief) / principle (rule) · stationary (still) / stationery (paper) · advice (noun) / advise (verb).

## Spelling favourites
accommodation, committee, occurrence, privilege, separate, receive, necessary, embarrass.

## Abbreviations
FIR: First Information Report · CBI: Central Bureau of Investigation · IPS: Indian Police Service · NCRB: National Crime Records Bureau · CCTNS: Crime and Criminal Tracking Network and Systems.`,
    },
  ],
  questions: [
    ['Synonym of “abundant”', 'plentiful', 'scarce', 'rare', 'absent', 'Plenty.'],
    ['Antonym of “transparent”', 'opaque', 'clear', 'bright', 'thin', 'Cannot be seen through.'],
    ['Antonym of “generous”', 'stingy', 'kind', 'liberal', 'noble', 'Unwilling to give.'],
    ['Plural of “criterion”', 'criteria', 'criterions', 'criterias', 'criterium', 'Greek plural.'],
    ['Feminine of “nephew”', 'niece', 'aunt', 'cousin', 'daughter', 'Niece.'],
    ['A ___ of keys', 'bunch', 'flock', 'herd', 'swarm', 'Collective noun.'],
    ['The meeting was put off. “Put off” means', 'postponed', 'cancelled', 'started', 'attended', '“Call off” is cancel.'],
    ['The police will look ___ the matter.', 'into', 'after', 'up', 'out', '“look into” = investigate.'],
    ['One who does not believe in God', 'atheist', 'theist', 'agnostic', 'pagan', 'Atheist.'],
    ['A person who walks on foot', 'pedestrian', 'passenger', 'traveller', 'tourist', 'Pedestrian.'],
    ['“Once in a blue moon” means', 'very rarely', 'every month', 'at night', 'very often', 'Idiom.'],
    ['“At the eleventh hour” means', 'at the last moment', 'at eleven o’clock', 'very early', 'after the event', 'Idiom.'],
    ['“Status quo” means', 'the existing state of affairs', 'a high position', 'a legal order', 'the other way round', 'Latin.'],
    ['“Suo motu” means', 'on its own motion', 'without proof', 'at first sight', 'after death', 'Courts take up cases suo motu.'],
    ['Choose the correct spelling', 'accommodation', 'accomodation', 'acommodation', 'accommadation', 'Two c’s and two m’s.'],
    ['Choose the correct spelling', 'occurrence', 'occurence', 'ocurrence', 'occurrance', 'Double c, double r.'],
    ['The ___ of the school addressed the students.', 'principal', 'principle', 'principel', 'princeple', 'Principal = head.'],
    ['Opposite of “legal”', 'illegal', 'unlegal', 'dislegal', 'irlegal', 'il- before l.'],
    ['FIR stands for', 'First Information Report', 'First Investigation Report', 'Final Information Report', 'Formal Information Record', 'Registered by police.'],
    ['A swarm of', 'bees', 'wolves', 'ships', 'cattle', 'Bees or insects.'],
  ],
};
