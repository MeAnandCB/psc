export const reasoning1 = {
  id: 'reason-1',
  title: 'Series, Analogy, Odd One Out, Coding',
  ml: 'ശ്രേണി, സമാന ബന്ധം, ഒറ്റയാൻ, കോഡിംഗ്',
  part: 'reasoning',
  lessons: [
    {
      title: 'Number and letter series',
      body: `
## How to crack a series
Check in this order:
- **Differences** (2, 5, 8, 11 → +3)
- **Differences of differences** (2, 3, 6, 11, 18 → +1, +3, +5, +7)
- **Ratios** (3, 6, 12, 24 → ×2)
- **Squares / cubes** (1, 4, 9, 16 or 1, 8, 27, 64; also n²±1)
- **Mixed or alternate series** (two series woven together)
- **Fibonacci** type (each term = sum of previous two)

## Letter positions (memorise)
| A | E | J | O | T | Y | Z |
| 1 | 5 | 10 | 15 | 20 | 25 | 26 |
> Remember **EJOTY** = 5, 10, 15, 20, 25. Opposite letter position = 27 − position (A↔Z, B↔Y, M↔N).`,
    },
    {
      title: 'Analogy and odd one out',
      body: `
## Analogy (A : B :: C : ?)
Find the relation in the first pair and apply it to the second.
- Worker–tool (Carpenter : Saw)
- Country–capital, instrument–measurement (Barometer : Pressure)
- Young one (Cow : Calf), whole–part, cause–effect
- Number relations: n : n², n : n³, n : n(n+1)

## Odd one out
Find the property shared by three and missing in one: prime or composite, even or odd, square, category, letter pattern.
> Test more than one property before answering. The simplest rule that fits three items is usually right.`,
    },
    {
      title: 'Coding and decoding',
      body: `
## Common code types
- **Letter shift**: CAT → DBU (each +1)
- **Reverse order**: PEN → NEP
- **Opposite letters**: A→Z, B→Y
- **Number code**: letters replaced by positions, or their sum (CAB = 3+1+2 = 6)
- **Word substitution**: "sky is called water, water is called air…" → answer with the *new* name of the real object.

## Method
Write the word, write the code under it, note the shift for every letter, then apply the same shifts to the new word.`,
    },
  ],
  questions: [
    ['2, 5, 10, 17, 26, ?', '37', '35', '39', '36', 'n² + 1: 36 + 1 = 37. Differences 3, 5, 7, 9, 11.'],
    ['3, 7, 15, 31, 63, ?', '127', '126', '95', '129', 'Each term is doubled plus 1.'],
    ['1, 8, 27, 64, ?', '125', '100', '81', '216', 'Cubes: 5³ = 125.'],
    ['1, 1, 2, 3, 5, 8, ?', '13', '11', '12', '16', 'Fibonacci: 5 + 8.'],
    ['4, 9, 25, 49, 121, ?', '169', '144', '196', '225', 'Squares of primes: 13² = 169.'],
    ['AZ, BY, CX, ?', 'DW', 'DV', 'EV', 'DX', 'First letter goes forward, second goes backward.'],
    ['B, E, I, N, ?', 'T', 'S', 'R', 'U', 'Gaps +3, +4, +5, +6: N(14)+6 = 20 = T.'],
    ['Doctor : Hospital :: Teacher : ?', 'School', 'Book', 'Student', 'Lesson', 'Place of work.'],
    ['Thermometer : Temperature :: Barometer : ?', 'Atmospheric pressure', 'Humidity', 'Wind speed', 'Rainfall', 'A barometer measures air pressure.'],
    ['8 : 64 :: 11 : ?', '121', '111', '132', '88', 'n : n².'],
    ['Odd one out', '45', '17', '23', '31', '45 is composite; the others are prime.'],
    ['Odd one out', 'Carrot', 'Tomato', 'Brinjal', 'Pumpkin', 'Carrot is a root; the others are fruits of the plant.'],
    ['Odd one out', 'Whale', 'Shark', 'Sardine', 'Tuna', 'A whale is a mammal; the others are fish.'],
    ['Odd one out', '50', '64', '36', '49', '50 is not a perfect square. 64, 36 and 49 are.'],
    ['If CAT is coded as DBU, DOG is coded as', 'EPH', 'CNF', 'EPG', 'FQI', 'Each letter +1.'],
    ['If PEN = 16-5-14, then INK =', '9-14-11', '9-15-11', '8-14-11', '9-14-10', 'Letter positions.'],
    ['If FRIEND is coded HUMJTK, then CANDLE is coded', 'EDRIRL', 'DCQHQK', 'ESJFME', 'DEQJQM', 'Shifts +2, +3, +4, +5, +6, +7: E, D, R, I, R, L.'],
    ['If “red” means “blue”, “blue” means “green” and “green” means “white”, the colour of grass is', 'white', 'green', 'blue', 'red', 'Grass is green, and green is called white.'],
    ['In a code, MADRAS is NBESBT. How is BOMBAY written?', 'CPNCBZ', 'CPNCBX', 'ANLAZX', 'CQNCBZ', 'Each letter +1.'],
    ['121, 144, 169, ?, 225', '196', '189', '200', '184', 'Squares of 11 to 15.'],
  ],
};

export const reasoning2 = {
  id: 'reason-2',
  title: 'Relations, Direction, Clock, Calendar, Signs',
  ml: 'ബന്ധങ്ങൾ, ദിശ, ക്ലോക്ക്, കലണ്ടർ',
  part: 'reasoning',
  lessons: [
    {
      title: 'Blood relations and direction sense',
      body: `
## Blood relations
- Draw a small family tree. Use **+** for male, **−** for female, a line down for a child, = for husband–wife.
- Father's brother = uncle; mother's brother = maternal uncle; spouse's sister = sister-in-law.
- Start from the **end** of the sentence: "my father's only son" = me (if I am male).

## Direction
- Clockwise: N → E → S → W. Right turn = clockwise, left turn = anticlockwise.
- Draw the path. Shortest distance uses Pythagoras: √(a² + b²). Triples: 3-4-5, 5-12-13, 8-15-17.
> Morning sun is in the **East**, so your shadow falls **West**. Evening: shadow falls East.`,
    },
    {
      title: 'Clock problems',
      body: `
## Angles
- Minute hand: 6° per minute. Hour hand: 0.5° per minute.
- **Angle = |30H − 5.5M|** (if above 180°, subtract from 360°).
- Hands coincide 11 times in 12 hours (22 times a day). They are at right angles 44 times a day.

## Mirror image
- Mirror time = **11:60 − actual time**. Example: 3:15 appears as 8:45.
- For times between 11 and 1 use 23:60 − actual time.`,
    },
    {
      title: 'Calendar, ranking and maths signs',
      body: `
## Calendar
- Odd days = remainder when days are divided by 7.
- Ordinary year: 365 days = **1 odd day**. Leap year: 366 = **2 odd days**.
- Leap year: divisible by 4; century years must be divisible by 400 (2000 yes, 1900 no).
- Month odd days: Jan 3, Feb 0/1, Mar 3, Apr 2, May 3, Jun 2, Jul 3, Aug 3, Sep 2, Oct 3, Nov 2, Dec 3.
> Today + 100 days: 100 ÷ 7 leaves 2, so move 2 weekdays ahead.

## Ranking
Total = rank from top + rank from bottom − 1.

## Mathematical signs
Rewrite the expression with the new meanings first, then apply BODMAS.

## Number observation and clerical checks
- Dictionary order: compare words letter by letter from the left.
- “How many 7s are followed by 3?”: scan once, marking each pair.
- To spot an exact copy, compare the code in blocks of two or three characters.`,
    },
  ],
  questions: [
    ['Pointing to a man, Ravi says, “He is the son of my father’s only son.” The man is Ravi’s', 'son', 'brother', 'nephew', 'father', '“My father’s only son” is Ravi himself.'],
    ['A is B’s sister. C is B’s mother. D is C’s father. How is A related to D?', 'Granddaughter', 'Daughter', 'Grandmother', 'Niece', 'A is C’s daughter and C is D’s daughter.'],
    ['My mother’s brother’s son is my', 'cousin', 'nephew', 'uncle', 'brother-in-law', 'Children of parents’ siblings are cousins.'],
    ['A woman says, “His mother is the only daughter of my mother.” The woman is the man’s', 'mother', 'sister', 'aunt', 'grandmother', 'The only daughter of her mother is herself.'],
    ['Walk 3 km north, then 4 km east. Shortest distance from the start', '5 km', '7 km', '1 km', '6 km', '√(9+16) = 5.'],
    ['Facing east, a boy turns right, then right again, then left. He now faces', 'South', 'West', 'North', 'East', 'East → South → West → South.'],
    ['In the morning a man’s shadow falls to his right. He is facing', 'South', 'North', 'East', 'West', 'The shadow falls west. West is on your right when you face south.'],
    ['Angle between the hands of a clock at 3:00', '90°', '60°', '120°', '75°', '|30×3 − 0| = 90.'],
    ['Angle between the hands at 4:30', '45°', '30°', '60°', '15°', '|120 − 165| = 45.'],
    ['A clock shows 4:20. Its mirror image shows', '7:40', '8:40', '7:20', '8:20', '11:60 − 4:20 = 7:40.'],
    ['How many times do the hands of a clock coincide in 24 hours?', '22', '24', '12', '44', '11 times every 12 hours.'],
    ['If today is Friday, what day is it after 61 days?', 'Wednesday', 'Tuesday', 'Thursday', 'Monday', '61 mod 7 = 5; Friday + 5 = Wednesday.'],
    ['Which is a leap year?', '2000', '1900', '2100', '2022', 'Century years must be divisible by 400.'],
    ['26 January 2027 falls on (1 January 2027 is a Friday)', 'Tuesday', 'Monday', 'Wednesday', 'Thursday', '25 days later; 25 mod 7 = 4; Friday + 4 = Tuesday.'],
    ['Ram is 7th from the top and 28th from the bottom in his class. Number of students', '34', '35', '33', '36', '7 + 28 − 1 = 34.'],
    ['If + means ×, − means ÷, × means − and ÷ means +, then 8 + 6 − 4 × 3 ÷ 5 =', '14', '12', '10', '16', '8×6÷4 − 3 + 5 = 12 − 3 + 5 = 14.'],
    ['Arrange in dictionary order and pick the third: Police, Polite, Policy, Polish', 'Polish', 'Police', 'Policy', 'Polite', 'Police, Policy, Polish, Polite.'],
    ['In a row of 40, A is 15th from the left. His position from the right is', '26th', '25th', '27th', '24th', '40 − 15 + 1 = 26.'],
    ['How many 7s are followed immediately by 3 in: 7 3 5 7 7 3 2 7 1 3 7 3', '3', '2', '4', '5', 'The pairs “7 3” occur at the start, the middle and the end.'],
    ['Which option is exactly the same as 4829157?', '4829157', '4829517', '4892157', '4828157', 'Clerical ability: compare digit by digit.'],
  ],
};
