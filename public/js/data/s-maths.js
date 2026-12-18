// Question format: [question, correct, wrong, wrong, wrong, explanation]. Options are shuffled at runtime.

export const numbers = {
  id: 'maths-1',
  title: 'Numbers, Fractions & Averages',
  ml: 'സംഖ്യകൾ, ഭിന്നം, ശരാശരി',
  part: 'maths',
  lessons: [
    {
      title: 'Numbers and divisibility',
      body: `
## Types of numbers
- **Natural**: 1, 2, 3, …   **Whole**: 0, 1, 2, …   **Integers**: …, -2, -1, 0, 1, 2, …
- **Rational**: can be written as p/q (q ≠ 0). **Irrational**: cannot (√2, π).
- **Prime**: exactly two factors (1 and itself). **2 is the only even prime.** 1 is neither prime nor composite.
- Primes up to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 (15 primes). There are 25 primes below 100.

## Divisibility rules (learn by heart)
| Divisor | Test |
| 2 | last digit is even |
| 3 | sum of digits divisible by 3 |
| 4 | last two digits divisible by 4 |
| 5 | ends in 0 or 5 |
| 6 | divisible by both 2 and 3 |
| 8 | last three digits divisible by 8 |
| 9 | sum of digits divisible by 9 |
| 11 | difference of sums of alternate digits is 0 or a multiple of 11 |

## Useful sums
- Sum of first n natural numbers = n(n+1)/2
- Sum of first n odd numbers = n²
- Sum of first n even numbers = n(n+1)
- Sum of squares = n(n+1)(2n+1)/6

## Order of operations: BODMAS
Brackets → Of → Division → Multiplication → Addition → Subtraction.
> Example: 20 - 12 ÷ 4 × 2 = 20 - 3 × 2 = 14.`,
    },
    {
      title: 'HCF, LCM, fractions, decimals and exponents',
      body: `
## HCF and LCM
- **HCF**: the biggest number that divides all. **LCM**: the smallest number all of them divide.
- For two numbers: **HCF × LCM = product of the two numbers**.
- HCF of fractions = HCF of numerators / LCM of denominators.
- LCM of fractions = LCM of numerators / HCF of denominators.
> "Largest tile / longest rope piece" → HCF. "Bells ring together again" → LCM.

## Fractions and decimals
- To compare fractions, cross-multiply: 5/7 and 7/9 → 5×9=45, 7×7=49, so 7/9 is bigger.
- Learn: 1/2=0.5, 1/4=0.25, 3/4=0.75, 1/5=0.2, 1/8=0.125, 1/3=0.333…

## Laws of exponents
| Rule | Example |
| aᵐ × aⁿ = aᵐ⁺ⁿ | 2³ × 2² = 2⁵ = 32 |
| aᵐ ÷ aⁿ = aᵐ⁻ⁿ | 5⁶ ÷ 5⁴ = 5² |
| (aᵐ)ⁿ = aᵐⁿ | (3²)³ = 3⁶ |
| a⁰ = 1 | 7⁰ = 1 |
| a⁻ⁿ = 1/aⁿ | 2⁻³ = 1/8 |

## Squares you must know
11²=121, 12²=144, 13²=169, 14²=196, 15²=225, 16²=256, 17²=289, 18²=324, 19²=361, 25²=625.`,
    },
    {
      title: 'Average',
      body: `
## Formula
- Average = Sum of values ÷ Number of values
- Sum = Average × Number (this is the key to most PSC problems)

## Shortcuts
- Average of first n natural numbers = (n+1)/2
- Average of first n even numbers = n+1; of first n odd numbers = n
- Average of consecutive numbers = (first + last)/2
- If every value increases by k, the average increases by k.

## Typical problem
The average age of 10 students is 15. When the teacher is included the average becomes 17. Teacher's age?
Total before = 150, total after = 11 × 17 = 187, so age = **37**.
> New person's value = new average + (old count × change in average). Here 17 + 10×2 = 37.

## Average speed
For equal distances at speeds a and b: average speed = 2ab/(a+b), **not** (a+b)/2.`,
    },
  ],
  questions: [
    ['Which is the only even prime number?', '2', '4', '1', '6', '2 has exactly two factors. Every other even number is divisible by 2 as well as 1 and itself.'],
    ['Which of these numbers is divisible by 9?', '5328', '5236', '4813', '6124', '5+3+2+8 = 18, which is divisible by 9.'],
    ['Which number is divisible by 11?', '2728', '2738', '1234', '3456', '(8+7) − (2+2) = 11, so 2728 = 11 × 248.'],
    ['Value of 36 ÷ 6 × 3 + 4 − 2', '20', '4', '12', '24', 'Divide and multiply left to right: 36÷6=6, 6×3=18; then 18+4−2 = 20.'],
    ['Sum of the first 20 natural numbers', '210', '200', '220', '190', 'n(n+1)/2 = 20×21/2 = 210.'],
    ['Sum of the first 15 odd numbers', '225', '210', '240', '256', 'Sum of first n odd numbers = n² = 225.'],
    ['HCF of 36 and 48', '12', '6', '18', '24', '36 = 2²×3², 48 = 2⁴×3. Common part = 2²×3 = 12.'],
    ['LCM of 12, 15 and 20', '60', '120', '30', '180', 'LCM = 2²×3×5 = 60.'],
    ['HCF of two numbers is 8 and LCM is 96. One number is 24. The other is', '32', '48', '16', '40', 'Other = HCF×LCM ÷ given = 8×96/24 = 32.'],
    ['Three bells ring at intervals of 6, 8 and 12 minutes. If they ring together now, after how many minutes will they ring together again?', '24', '48', '12', '36', 'LCM(6, 8, 12) = 24.'],
    ['Which fraction is the largest?', '7/9', '3/4', '5/7', '2/3', '7/9 ≈ 0.778, 3/4 = 0.75, 5/7 ≈ 0.714, 2/3 ≈ 0.667.'],
    ['0.125 written as a fraction is', '1/8', '1/4', '1/6', '2/15', '0.125 = 125/1000 = 1/8.'],
    ['Value of 2⁵ × 2³ ÷ 2⁶', '4', '2', '8', '16', '2^(5+3−6) = 2² = 4.'],
    ['Value of (3²)³ ÷ 3⁴', '9', '3', '27', '81', '3⁶ ÷ 3⁴ = 3² = 9.'],
    ['√0.0049 =', '0.07', '0.7', '0.007', '0.49', '0.07 × 0.07 = 0.0049.'],
    ['Average of 12, 18, 24, 30 and 36', '24', '22', '26', '20', 'Evenly spaced numbers: the average is the middle one.'],
    ['Average of the first 30 natural numbers', '15.5', '15', '16', '30', '(n+1)/2 = 31/2.'],
    ['Average of 5 numbers is 20. If one number is removed the average becomes 18. The removed number is', '28', '22', '20', '26', '100 − 4×18 = 28.'],
    ['Average age of 24 students is 14 years. Including the teacher it becomes 15. The teacher’s age is', '39', '38', '40', '35', '25×15 − 24×14 = 375 − 336 = 39.'],
    ['A man goes at 40 km/h and returns over the same road at 60 km/h. Average speed for the whole trip', '48 km/h', '50 km/h', '45 km/h', '52 km/h', '2×40×60/(40+60) = 48.'],
    ['The smallest number which when divided by 4, 5 and 6 leaves remainder 3 each time is', '63', '60', '57', '123', 'LCM(4,5,6) = 60; add the remainder 3.'],
    ['1 − 1/2 − 1/4 =', '1/4', '1/2', '3/4', '1/8', '4/4 − 2/4 − 1/4 = 1/4.'],
  ],
};

export const commercial = {
  id: 'maths-2',
  title: 'Percentage, Profit & Loss, Interest, Ratio',
  ml: 'ശതമാനം, ലാഭനഷ്ടം, പലിശ, അനുപാതം',
  part: 'maths',
  lessons: [
    {
      title: 'Percentage',
      body: `
## Basics
- x% of y = x×y/100. Note **x% of y = y% of x** (so 48% of 50 = 50% of 48 = 24).
| Fraction | Percent |
| 1/2 | 50% |
| 1/3 | 33⅓% |
| 1/4 | 25% |
| 1/5 | 20% |
| 1/6 | 16⅔% |
| 1/8 | 12½% |

## Change in percentage
- Percentage change = (change ÷ **original**) × 100
- Increase by a% then b%: net = a + b + ab/100 (use a minus sign for a decrease)
- +20% then −20% = −4% (never zero)
- If price rises by r%, reduce consumption by r/(100+r) × 100 % to keep the same spending.
> If A is 25% more than B, then B is **20%** less than A.`,
    },
    {
      title: 'Profit, loss and discount',
      body: `
## Definitions
- CP = cost price, SP = selling price, MP = marked price.
- Profit = SP − CP, Loss = CP − SP
- **Profit% and Loss% are always on CP**; **discount% is always on MP**.

## Formulas
- SP = CP × (100 + P%)/100   or   CP × (100 − L%)/100
- SP = MP × (100 − d%)/100
- Two discounts a% and b% together = a + b − ab/100
- Selling two items at the same price, one at x% gain and one at x% loss → **overall loss of x²/100 %**.

## Example
Bought ₹800, sold ₹920 → profit ₹120 → 120/800×100 = **15%**.
> Dishonest dealer using a false weight: gain% = (true − false)/false × 100. 900 g sold as 1 kg → 100/900 = 11⅑%.`,
    },
    {
      title: 'Simple and compound interest',
      body: `
## Simple interest (SI)
- SI = P × N × R / 100, Amount = P + SI
- Money doubles under SI when N × R = 100. It triples when N × R = 200.

## Compound interest (CI)
- Amount = P (1 + R/100)ⁿ, CI = Amount − P
- Half-yearly: rate R/2, periods 2n. Quarterly: R/4, 4n.
- **Difference CI − SI for 2 years = P (R/100)²**
- For 3 years: P (R/100)² (3 + R/100)
> Rule of 72: under CI money doubles in about 72/R years.`,
    },
    {
      title: 'Ratio and proportion',
      body: `
## Ratio
- a : b means a/b. Multiplying both by the same number does not change it.
- To divide N in the ratio a:b:c, each part = N × (own share)/(a+b+c).
- Combine a:b = 2:3 and b:c = 4:5 → make b equal (12): a:b:c = 8:12:15.

## Proportion
- a:b :: c:d means **ad = bc** (product of extremes = product of means).
- Mean proportional of a and b = √(ab). Third proportional of a, b = b²/a.

## Partnership
Profit is shared in the ratio of **capital × time**.`,
    },
  ],
  questions: [
    ['25% of 480', '120', '100', '125', '140', '480/4 = 120.'],
    ['What percent of 250 is 40?', '16%', '14%', '18%', '40%', '40/250×100 = 16.'],
    ['A number increased by 20% becomes 360. The number is', '300', '288', '320', '340', 'x × 1.2 = 360 ⇒ x = 300.'],
    ['A salary is raised 10% and then cut 10%. Net change', '1% decrease', 'No change', '1% increase', '2% decrease', '10 − 10 − 100/100 = −1%.'],
    ['If A’s income is 25% more than B’s, B’s income is less than A’s by', '20%', '25%', '15%', '30%', '25/125×100 = 20%.'],
    ['In an exam 40% is needed to pass. A candidate gets 180 marks and fails by 20. Maximum marks', '500', '400', '450', '600', '40% = 200, so 100% = 500.'],
    ['An article bought for ₹500 is sold for ₹575. Profit percent', '15%', '12%', '13%', '75%', '75/500×100 = 15%.'],
    ['By selling a chair for ₹680 a man loses 15%. Its cost price is', '₹800', '₹782', '₹750', '₹820', '680 = 85% of CP ⇒ CP = 800.'],
    ['Marked price ₹1200, discount 25%. Selling price', '₹900', '₹950', '₹875', '₹1175', '1200×0.75 = 900.'],
    ['Successive discounts of 20% and 10% equal a single discount of', '28%', '30%', '32%', '25%', '20+10−2 = 28%.'],
    ['Two items are sold at ₹990 each, one at 10% profit and one at 10% loss. Overall result', '1% loss', 'No profit no loss', '1% profit', '2% loss', 'Loss = x²/100 = 1%.'],
    ['Simple interest on ₹5000 at 8% per year for 3 years', '₹1200', '₹1000', '₹1300', '₹1299', '5000×3×8/100 = 1200.'],
    ['At what rate of simple interest will money double in 8 years?', '12.5%', '8%', '10%', '16%', 'NR = 100 ⇒ R = 100/8.'],
    ['Compound interest on ₹10000 at 10% for 2 years (yearly)', '₹2100', '₹2000', '₹2200', '₹1100', '10000×1.21 − 10000 = 2100.'],
    ['Difference between CI and SI on ₹8000 for 2 years at 5%', '₹20', '₹40', '₹80', '₹10', 'P(R/100)² = 8000 × 0.0025 = 20.'],
    ['Divide ₹720 in the ratio 4 : 5. The larger share is', '₹400', '₹320', '₹360', '₹450', '720×5/9 = 400.'],
    ['If a : b = 2 : 3 and b : c = 4 : 5 then a : c is', '8 : 15', '2 : 5', '6 : 15', '4 : 7', 'a:b:c = 8:12:15.'],
    ['Find x: 3 : 8 = x : 56', '21', '18', '24', '27', 'x = 3×56/8 = 21.'],
    ['The mean proportional between 4 and 25 is', '10', '14.5', '12', '100', '√(4×25) = 10.'],
    ['A invests ₹3000 for 12 months and B invests ₹4000 for 6 months. Ratio of their profits', '3 : 2', '3 : 4', '4 : 3', '2 : 1', '36000 : 24000 = 3 : 2.'],
    ['The price of sugar rises by 25%. To keep spending unchanged, consumption must be cut by', '20%', '25%', '15%', '30%', '25/125×100 = 20%.'],
  ],
};

export const applied = {
  id: 'maths-3',
  title: 'Time & Work, Distance, Mensuration, Progressions',
  ml: 'സമയവും പ്രവൃത്തിയും, ദൂരം, വിസ്തീർണ്ണം',
  part: 'maths',
  lessons: [
    {
      title: 'Time and work, pipes',
      body: `
## Core idea
If A finishes in x days, A's **one-day work = 1/x**.
- A and B together: xy/(x+y) days.
- M₁ × D₁ × H₁ = M₂ × D₂ × H₂ (same work).

## LCM method (fast)
A: 12 days, B: 18 days. Take total work = LCM = 36 units. A = 3 units/day, B = 2 units/day. Together 5 units/day → 36/5 = **7.2 days**.

## Pipes
Filling pipe = positive work, emptying pipe (leak) = negative work.
> Wages are shared in the ratio of work done, that is, in the ratio of one-day works.`,
    },
    {
      title: 'Time, speed and distance',
      body: `
## Formulas
- Distance = Speed × Time
- km/h → m/s: multiply by **5/18**. m/s → km/h: multiply by **18/5**.
| km/h | m/s |
| 18 | 5 |
| 36 | 10 |
| 54 | 15 |
| 72 | 20 |
| 90 | 25 |

## Trains
- Passing a pole/man: distance = train length.
- Passing a platform/bridge: distance = train length + platform length.
- Two trains: opposite directions → add speeds; same direction → subtract speeds.

## Boats
Downstream = boat + stream; upstream = boat − stream. Boat speed = (down + up)/2; stream = (down − up)/2.`,
    },
    {
      title: 'Mensuration',
      body: `
## Plane figures
| Shape | Area | Perimeter |
| Square (side a) | a² | 4a |
| Rectangle | l × b | 2(l+b) |
| Triangle | ½ × base × height | sum of sides |
| Equilateral triangle | (√3/4)a² | 3a |
| Circle (radius r) | πr² | 2πr |
| Trapezium | ½ (a+b) h | sum of sides |
| Rhombus | ½ d₁d₂ | 4a |

## Solids
| Solid | Volume | Total surface area |
| Cube | a³ | 6a² |
| Cuboid | lbh | 2(lb+bh+hl) |
| Cylinder | πr²h | 2πr(r+h) |
| Cone | ⅓πr²h | πr(r+l) |
| Sphere | (4/3)πr³ | 4πr² |

## Scaling
If each side is doubled: perimeter ×2, area ×4, volume ×8.
> 1 litre = 1000 cm³, 1 m³ = 1000 litres, 1 hectare = 10,000 m².`,
    },
    {
      title: 'Progressions',
      body: `
## Arithmetic progression (AP)
Constant difference d. Example 3, 7, 11, 15 …
- nth term = a + (n−1)d
- Sum of n terms = n/2 [2a + (n−1)d] = n/2 (first + last)

## Geometric progression (GP)
Constant ratio r. Example 2, 6, 18, 54 …
- nth term = a rⁿ⁻¹
- Sum of n terms = a(rⁿ − 1)/(r − 1)
> Three numbers in AP: take them as a−d, a, a+d; their sum is 3a.`,
    },
  ],
  questions: [
    ['A can do a work in 10 days and B in 15 days. Together they finish in', '6 days', '8 days', '12.5 days', '5 days', '10×15/25 = 6.'],
    ['12 men finish a job in 15 days. How many days will 20 men take?', '9', '10', '12', '25', '12×15 = 20×D ⇒ D = 9.'],
    ['A and B together take 12 days; A alone takes 20 days. B alone takes', '30 days', '32 days', '24 days', '18 days', '1/12 − 1/20 = 1/30.'],
    ['A pipe fills a tank in 6 hours and another empties it in 12 hours. With both open it fills in', '12 hours', '18 hours', '9 hours', '4 hours', '1/6 − 1/12 = 1/12.'],
    ['A does twice as much work as B and together they finish in 14 days. A alone takes', '21 days', '28 days', '42 days', '18 days', 'A does 2/3 of the work per combined day: 14 × 3/2 = 21.'],
    ['90 km/h equals', '25 m/s', '20 m/s', '30 m/s', '15 m/s', '90×5/18 = 25.'],
    ['A car travels 240 km in 4 hours. Time for 420 km at the same speed', '7 hours', '6 hours', '8 hours', '6.5 hours', 'Speed 60 km/h; 420/60 = 7.'],
    ['A 150 m train at 54 km/h crosses a pole in', '10 s', '15 s', '8 s', '12 s', '54 km/h = 15 m/s; 150/15 = 10.'],
    ['A 200 m train crosses a 300 m bridge in 25 seconds. Its speed is', '72 km/h', '60 km/h', '54 km/h', '90 km/h', '500/25 = 20 m/s = 72 km/h.'],
    ['Downstream speed 14 km/h, upstream 8 km/h. Speed of the stream', '3 km/h', '11 km/h', '6 km/h', '4 km/h', '(14−8)/2 = 3.'],
    ['Walking at 5 km/h a student is 12 minutes late; at 6 km/h he is on time. Distance to school', '6 km', '5 km', '7.2 km', '4 km', 'd/5 − d/6 = 12/60 ⇒ d/30 = 1/5 ⇒ d = 6.'],
    ['Perimeter of a square is 48 cm. Its area', '144 cm²', '96 cm²', '576 cm²', '48 cm²', 'Side 12, area 144.'],
    ['Area of a circle of radius 7 cm (π = 22/7)', '154 cm²', '44 cm²', '147 cm²', '308 cm²', '22/7×49 = 154.'],
    ['Volume of a cube is 125 cm³. Its total surface area', '150 cm²', '100 cm²', '125 cm²', '75 cm²', 'Side 5; 6×25 = 150.'],
    ['If the radius of a circle is doubled, its area becomes', '4 times', '2 times', '8 times', '3 times', 'Area varies as r².'],
    ['A tank 2 m × 1.5 m × 1 m holds', '3000 litres', '300 litres', '30000 litres', '1500 litres', '3 m³ = 3000 L.'],
    ['10th term of the AP 3, 7, 11, …', '39', '43', '35', '40', '3 + 9×4 = 39.'],
    ['Sum of the first 10 terms of 2, 4, 6, …', '110', '100', '120', '90', '10/2 × (2+20) = 110.'],
    ['Next term of 3, 6, 12, 24, …', '48', '36', '30', '42', 'GP with ratio 2.'],
    ['How many terms are in the AP 5, 8, 11, …, 62?', '20', '19', '21', '18', '(62−5)/3 + 1 = 20.'],
  ],
};
