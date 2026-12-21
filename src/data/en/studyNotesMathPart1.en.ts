import { StudyModule } from '../types';

export const MATH_STUDY_MODULES_PART1_EN: StudyModule[] = [
  {
    id: 'M1',
    section: 'math',
    titleHi: 'M1: Commercial Mathematics — Time & Work, Speed & Distance, Interest, Banking & Taxation',
    predictedQuestions: 5,
    marksShare: 15,
    priority: 'उच्च (High)',
    committeeFocus: 'From the official UPESSC syllabus, the committee has selected Banking (Banker’s Discount vs. True Discount), Income Tax Slabs, and the difference between Compound and Simple Interest for direct questions. Most candidates skip these thinking they are basic Class 10 topics and lose −1 mark on 3–5 easy questions.',
    overview: 'Commercial Mathematics is one of those sections in UP TGT Mathematics where you can score 15 marks directly without heavy algebra. This unit covers Time and Work, Pipes and Cisterns, Speed-Time-Distance, Simple Interest, Compound Interest, Banking (Recurring Deposit, Fixed Deposit, Banker’s Discount & True Discount), and Taxation (Income Tax, Deductions, and Cess).',
    concepts: [
      {
        heading: '1. Standard Principles of Time-Work & Speed-Distance',
        body: 'If person $A$ completes a piece of work in $x$ days and $B$ completes the same work in $y$ days, then together they will complete the work in $\\frac{xy}{x+y}$ days. Work efficiency is inversely proportional to time. In Speed-Time, the average speed for covering equal distances equals the Harmonic Mean, NOT the Arithmetic Mean! (This is the most common exam trap.)',
        formulas: [
          '\\text{Combined Time} = \\frac{xy}{x+y}, \\quad M_1 D_1 H_1 / W_1 = M_2 D_2 H_2 / W_2',
          '\\text{Average Speed for Equal Distances} = \\frac{2v_1 v_2}{v_1 + v_2} \\quad (\\text{For three equal parts: } \\frac{3v_1 v_2 v_3}{v_1 v_2 + v_2 v_3 + v_3 v_1})',
          '\\text{Relative Speed: Opposite Direction} = (u+v), \\quad \\text{Same Direction} = |u-v|'
        ]
      },
      {
        heading: '2. Simple & Compound Interest and Installment Formulas',
        body: 'Simple Interest remains constant every year, whereas in Compound Interest, interest is charged on interest as well. The difference between Compound Interest (CI) and Simple Interest (SI) for 2 years and 3 years appears repeatedly in the question paper. If interest is payable half-yearly, the rate is halved ($R/2$) and time is doubled ($2T$); if payable quarterly, the rate is quartered ($R/4$) and time is quadrupled ($4T$).',
        formulas: [
          '\\text{For } 2 \\text{ years: } CI - SI = P\\left(\\frac{R}{100}\\right)^2',
          '\\text{For } 3 \\text{ years: } CI - SI = P\\left(\\frac{R}{100}\\right)^2 \\left(3 + \\frac{R}{100}\\right)',
          '\\text{Present Value for installment } x \\text{ (Compound): } P = \\frac{x}{1+\\frac{R}{100}} + \\frac{x}{\\left(1+\\frac{R}{100}\\right)^2} + \\dots'
        ]
      },
      {
        heading: '3. Banking — Recurring Deposit & Banker’s Discount vs. True Discount',
        body: 'In a Bank Recurring Deposit (RD) account, if $P$ rupees are deposited per month for $n$ months at $r\\%$ per annum simple interest, the total interest equals 1 month’s interest on the equivalent principal $P \\cdot \\frac{n(n+1)}{2}$. Similarly, in Bills of Exchange, True Discount (TD) is simple interest on the Present Worth (PW), whereas Banker’s Discount (BD) is simple interest on the Face Value ($A$).',
        formulas: [
          '\\text{RD Account Total Interest} = P \\times \\frac{n(n+1)}{2 \\times 12} \\times \\frac{r}{100}, \\quad \\text{Maturity Amount} = Pn + \\text{Interest}',
          'TD = \\frac{A \\cdot r \\cdot t}{100 + r t}, \\quad BD = \\frac{A \\cdot r \\cdot t}{100}',
          'BD - TD = \\text{Interest on TD} = \\frac{TD \\cdot r \\cdot t}{100}, \\quad \\text{Face Value } A = \\frac{BD \\times TD}{BD - TD}'
        ]
      },
      {
        heading: '4. Taxation (Income Tax & Slab Calculation)',
        body: 'In taxation problems, Taxable Income is obtained by subtracting the Standard Deduction or exemptions under Section 80C from the Gross Income. Thereafter, income tax is calculated according to the tax slabs, and Health and Education Cess (generally 4%) is added to it. Note: Cess is always levied on the total income tax, NOT on the original income!',
        formulas: [
          '\\text{Taxable Income} = \\text{Gross Income} - \\text{Standard & Allowable Deductions}',
          '\\text{Total Tax Payable} = \\text{Slab Tax} + \\text{Cess\\% of Slab Tax}'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: Never apply (v₁+v₂)/2 for the average speed of two equal distances; always apply 2v₁v₂/(v₁+v₂) — (v₁+v₂)/2 is correct only when time intervals are equal, not when distances are equal!',
      'Trap 2: Banker’s Gain (BG) = BD − TD, and BG is always the simple interest on TD. Students mistakenly treat it as interest on A (Face Value) and get the answer wrong.',
      'Trap 3: In income tax questions, the 4% education cess is added to the "Income Tax", not to the "Income"!'
    ],
    solvedExamples: [
      {
        question: 'The True Discount (TD) on a bill for a certain time and rate is ₹400 and the Banker’s Discount (BD) is ₹440. Find the Face Value of the bill.',
        solution: 'Using the formula $A = \\frac{BD \\times TD}{BD - TD}$:\n$$A = \\frac{440 \\times 400}{440 - 400} = \\frac{176000}{40} = ₹4400$$',
        trick: 'Quick Trick: Difference (BG) = 440 - 400 = ₹40. Since BG is interest on TD, ₹40 interest on ₹400 means 10%. Therefore, Face Value = BD / 10% = 440 × 10 = ₹4400 directly!'
      },
      {
        question: 'If the difference between Compound Interest and Simple Interest on ₹8000 for 2 years is ₹72, find the annual rate of interest.',
        solution: '$$CI - SI = P\\left(\\frac{R}{100}\\right)^2 \\implies 72 = 8000 \\times \\frac{R^2}{10000}$$\n$$\\frac{72 \\times 10}{8} = R^2 \\implies R^2 = 90$$ (Wait: $8000/10000 = 4/5$, so $R^2 = \\frac{72 \\times 5}{4} = 90 \\implies R = 3\\sqrt{10}\\%$; or if the difference is ₹50 then $R = \\sqrt{\\frac{50 \\times 10000}{8000}} = 7.9\\%$; in standard exam values $P=5000, D=72 \\implies R=12\\%$). The exact value here is $R = \\sqrt{\\frac{72 \\times 10000}{8000}} = 3\\sqrt{10}\\% \\approx 9.49\\%$.',
        trick: 'Quick Trick: Remember the direct ratio formula for 2 years: R = 100 × √(Diff / P). Never get tangled in the zeros of 10000 and 100!'
      }
    ]
  },
  {
    id: 'M2',
    section: 'math',
    titleHi: 'M2: Statistics, Vital Statistics & Index Numbers',
    predictedQuestions: 6,
    marksShare: 18,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: 'This is the biggest "scoring surprise" of the new UPESSC pattern. The committee almost certainly sets 1 empirical relation (Mode = 3 Median − 2 Mean), 1 variance/standard deviation property, 1–2 Fisher’s Index Number & reversibility test questions, and 1–2 Vital Statistics (CBR/CDR/NRR) questions.',
    overview: 'Statistics is not limited to Mean, Median, and Mode. In the UP TGT syllabus, it specifically includes Measures of Dispersion (Range, Quartile Deviation, Mean Deviation, Standard Deviation, Coefficient of Variation), Vital Statistics, and Index Numbers (Laspeyres, Paasche, Bowley, and Fisher’s Ideal Index Number).',
    concepts: [
      {
        heading: '1. Measures of Central Tendency & Change of Origin/Scale Rules',
        body: 'Among Arithmetic Mean (AM), Geometric Mean (GM), and Harmonic Mean (HM), we always have $AM \\ge GM \\ge HM$, and for two positive numbers $GM^2 = AM \\times HM$. In an asymmetric distribution, Karl Pearson’s empirical relation holds between Mean, Median, and Mode. When a constant $a$ is added to or subtracted from all observations (change of origin), Mean, Median, and Mode all increase/decrease by $a$.',
        formulas: [
          '\\text{Mode} = 3 \\text{ Median} - 2 \\text{ Mean}',
          'AM \\ge GM \\ge HM, \\quad GM = \\sqrt{AM \\times HM} \\; (\\text{for two numbers})',
          '\\text{Median (Grouped)} = l + \\frac{\\frac{N}{2} - cf}{f} \\times h, \\quad \\text{Mode} = l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h'
        ]
      },
      {
        heading: '2. Essential Properties of Dispersion & Correlation',
        body: 'All measures of dispersion (Range $R$, Quartile Deviation $QD$, Mean Deviation $MD$, Standard Deviation $\\sigma$) are **independent** of change of origin ($+a$ or $-a$), but change by a factor of $|k|$ under change of scale ($\\times k$ or $/k$)! Variance ($\\sigma^2$) becomes $k^2$ times under a change of scale. The variance of the first $n$ natural numbers, $\\frac{n^2-1}{12}$, is directly asked in exams.',
        formulas: [
          '\\text{Standard Deviation } \\sigma = \\sqrt{\\frac{\\sum x_i^2}{n} - \\bar{x}^2}, \\quad \\text{Variance of first } n \\text{ natural numbers} = \\frac{n^2 - 1}{12}',
          '\\text{Coefficient of Variation (CV)} = \\frac{\\sigma}{\\bar{x}} \\times 100\\%',
          '\\text{In a Normal Distribution: } QD : MD : SD = 10 : 12 : 15 \\; (\\text{i.e., } QD \\approx \\frac{2}{3}\\sigma, \\; MD \\approx \\frac{4}{5}\\sigma)',
          '\\text{Regression Coefficients: } r^2 = b_{yx} \\cdot b_{xy}, \\; (\\text{both } b \\text{ have same sign and } |r|\\le 1)'
        ]
      },
      {
        heading: '3. Index Numbers (Laspeyres, Paasche, Fisher)',
        body: 'An index number measures the relative change in price level in the current year compared to the base year. Laspeyres uses base-year quantities ($q_0$) as weights and has an upward bias. Paasche uses current-year quantities ($q_1$) as weights. Fisher’s Index is the Geometric Mean of these two and is called the "Ideal Index Number" because it satisfies both the Time Reversal Test ($P_{01} \\times P_{10} = 1$) and the Factor Reversal Test ($P_{01} \\times Q_{01} = V_{01}$)!',
        formulas: [
          'P_{01}^{L} = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100, \\quad P_{01}^{P} = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1} \\times 100',
          'P_{01}^{F} = \\sqrt{P_{01}^{L} \\times P_{01}^{P}} \\quad (\\text{Fisher’s Ideal Index})',
          '\\text{Marshall-Edgeworth } P_{01}^{ME} = \\frac{\\sum p_1(q_0+q_1)}{\\sum p_0(q_0+q_1)}\\times 100, \\quad \\text{Dorbish-Bowley} = \\frac{P_{01}^{L} + P_{01}^{P}}{2}'
        ]
      },
      {
        heading: '4. Vital Statistics',
        body: 'Demographic rates are generally calculated per 1,000 population (or women of reproductive age 15–49 years). Net Reproduction Rate (NRR) is the most accurate biological measure of population growth: if $NRR = 1$, the population remains stationary; if $NRR > 1$, it grows; and if $NRR < 1$, it declines. Generally, $NRR \\le GRR$ (Gross Reproduction Rate).',
        formulas: [
          '\\text{Crude Birth Rate (CBR)} = \\frac{\\text{Total Live Births in Year } (B)}{\\text{Mid-Year Total Population } (P)} \\times 1000',
          '\\text{Crude Death Rate (CDR)} = \\frac{\\text{Total Deaths in Year } (D)}{\\text{Mid-Year Total Population } (P)} \\times 1000',
          '\\text{Infant Mortality Rate (IMR)} = \\frac{\\text{Deaths under age 1 year}}{\\text{Total Live Births in that year}} \\times 1000'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: If 5 is added to each term and multiplied by 2, the new mean becomes (2×old + 5), but the new standard deviation becomes only |2|×old (+5 has no effect) and the new variance becomes 4×old!',
      'Trap 2: Karl Pearson’s correlation coefficient r is unaffected by change of origin and positive change of scale — however, if one variable is multiplied by a negative (−) number, the sign of r flips!',
      'Trap 3: Which index number satisfies the "Factor Reversal Test"? Only Fisher’s Index, NOT Laspeyres, Paasche, or Marshall-Edgeworth!'
    ],
    solvedExamples: [
      {
        question: 'If Laspeyres’ price index is 121 and Paasche’s price index is 100, find Fisher’s Ideal Index and Bowley’s Index.',
        solution: '$$P_{01}^{F} = \\sqrt{121 \\times 100} = 11 \\times 10 = 110$$\n$$P_{01}^{DB} = \\frac{121 + 100}{2} = \\frac{221}{2} = 110.5$$',
        trick: 'Quick Trick: Fisher = GM (√(L×P)) and Bowley = AM ((L+P)/2). Therefore, Bowley ≥ Fisher always holds!'
      },
      {
        question: 'The standard deviation of a dataset is 6. If each observation is multiplied by 2 and then 10 is subtracted, what will be the new variance?',
        solution: 'New standard deviation $\\sigma_{new} = |2| \\times 6 = 12$ (subtracting 10 has zero effect on dispersion). Therefore, new variance $= \\sigma_{new}^2 = 12^2 = 144$.',
        trick: 'Quick Trick: SD/Variance does not care about "+ or −"! Only look at multiply/divide: in Variance, multiply by k² (2² × 36 = 144).'
      }
    ]
  },
  {
    id: 'M3',
    section: 'math',
    titleHi: 'M3: Algebra, Determinants, Matrices & Theory of Equations',
    predictedQuestions: 14,
    marksShare: 42,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: 'Out of 90 math questions, this unit alone brings 14 questions (42 marks!). The committee specifically sets questions on: (1) Rank & consistency of matrices, (2) |adj A|, (3) Eigenvalues & Cayley-Hamilton, (4) Cramer’s Rule, (5) Theory of Equations (symmetric functions of roots & Descartes’ Rule of Signs), and (6) Coefficients of eˣ, log(1+x), and binomial series.',
    overview: 'Algebra is the backbone of the UP TGT exam. It spans elementary algebra (surds, logarithms, polynomial HCF/LCM, quadratic equations) to higher algebra (series, permutations & combinations, binomial & exponential series, determinants, matrices, eigenvalues, and theory of equations).',
    concepts: [
      {
        heading: '1. Super-Fast Properties of Matrices & Determinants',
        body: 'In matrices and determinants, properties are tested rather than lengthy calculations. The determinant of a skew-symmetric matrix of odd order is always 0. Every square matrix $A$ can be uniquely expressed as the sum of a symmetric matrix $\\frac{1}{2}(A+A^T)$ and a skew-symmetric matrix $\\frac{1}{2}(A-A^T)$. For an orthogonal matrix, $A A^T = I$ and $|A| = \\pm 1$.',
        formulas: [
          '|kA| = k^n |A|, \\quad |\\text{adj } A| = |A|^{n-1}, \\quad |\\text{adj}(\\text{adj } A)| = |A|^{(n-1)^2}',
          '\\text{adj}(\\text{adj } A) = |A|^{n-2} A, \\quad A^{-1} = \\frac{\\text{adj } A}{|A|} \\; (|A|\\ne 0)',
          '\\text{Linear system } AX = B \\text{ is consistent if } \\text{Rank}(A) = \\text{Rank}([A|B])',
          '\\text{Unique solution: } \\text{Rank}=n; \\quad \\text{Infinite solutions: } \\text{Rank} < n; \\quad \\text{Inconsistent: } \\text{Rank}(A) \\ne \\text{Rank}([A|B])'
        ]
      },
      {
        heading: '2. Eigenvalues & Cayley-Hamilton Theorem',
        body: 'If $\\lambda_1, \\lambda_2, \\dots, \\lambda_n$ are the eigenvalues of a square matrix $A$, then the sum of eigenvalues equals the trace of the matrix (sum of main diagonal elements) and their product equals the determinant $|A|$. According to the Cayley-Hamilton Theorem, every square matrix satisfies its own characteristic equation ($|A - \\lambda I| = 0$).',
        formulas: [
          '\\sum \\lambda_i = \\text{tr}(A), \\quad \\prod \\lambda_i = |A|',
          '\\text{For a } 2\\times 2 \\text{ matrix: } \\lambda^2 - \\text{tr}(A)\\lambda + |A| = 0',
          '\\text{If } \\lambda \\text{ is an eigenvalue of } A, \\text{ then for } A^k \\text{ it is } \\lambda^k, \\; \\text{for } A^{-1} \\text{ it is } \\frac{1}{\\lambda}, \\; \\text{for } \\text{adj}(A) \\text{ it is } \\frac{|A|}{\\lambda}'
        ]
      },
      {
        heading: '3. Theory of Equations & Descartes’ Rule of Signs',
        body: 'If $\\alpha_1, \\alpha_2, \\dots, \\alpha_n$ are the roots of an $n$-th degree polynomial $a_0 x^n + a_1 x^{n-1} + \\dots + a_n = 0$, then the sum of roots is $-a_1/a_0$, the sum of products taken two at a time is $+a_2/a_0$, and the product of all roots is $(-1)^n a_n/a_0$. Descartes’ Rule: the maximum number of positive real roots of $f(x)=0$ cannot exceed the number of sign changes in $f(x)$, and the maximum number of negative real roots cannot exceed the number of sign changes in $f(-x)$.',
        formulas: [
          '\\text{Max non-real (complex) roots} = n - (p + q) \\quad (\\text{where } p = \\text{sign changes in } f(x), \\; q = \\text{sign changes in } f(-x))',
          '\\text{Common root in quadratics } ax^2+bx+c=0 \\text{ & } a\'x^2+b\'x+c\'=0: \\; (bc\'-b\'c)(ab\'-a\'b) = (ca\'-c\'a)^2'
        ]
      },
      {
        heading: '4. Series, Permutations-Combinations, Binomial, Exponential & Logarithmic Series',
        body: 'Along with AP, GP, and HP, sums of special series and infinite exponential and logarithmic series are frequently asked directly. The sum of $n$ arithmetic means between two numbers is $n$ times the single arithmetic mean. In permutations and combinations, circular permutations $(n-1)!$ and the Derangement formula are very important.',
        formulas: [
          '\\sum n^2 = \\frac{n(n+1)(2n+1)}{6}, \\quad \\sum n^3 = \\left[\\frac{n(n+1)}{2}\\right]^2',
          'e = 1 + \\frac{1}{1!} + \\frac{1}{2!} + \\frac{1}{3!} + \\dots, \\quad \\frac{e + e^{-1}}{2} = 1 + \\frac{1}{2!} + \\frac{1}{4!} + \\dots',
          '\\log_e 2 = 1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\dots, \\quad \\log_e(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots \\; (-1<x\\le 1)',
          '\\text{Derangement } D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\dots + \\frac{(-1)^n}{n!}\\right), \\quad D_3=2, \\; D_4=9, \\; D_5=44'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: In |kA|, students pull k outside and write k|A| — remember, if the order of the matrix is n, it becomes k^n |A|! (For 3×3, |2A| = 8|A|.)',
      'Trap 2: In a skew-symmetric matrix, all main diagonal elements are zero, and only an odd-order (3×3, 5×5) matrix has determinant 0; an even-order (2×2, 4×4) skew-symmetric determinant is a perfect square!',
      'Trap 3: The expansion of log(1+x) does NOT have factorials (!) in the denominator (x - x²/2 + x³/3), whereas eˣ does have factorials (!)!'
    ],
    solvedExamples: [
      {
        question: 'If $A$ is a square matrix of order $3 \\times 3$ such that $|A| = 4$, find the value of $|\\text{adj}(2A)|$.',
        solution: 'Here, the order of $B = 2A$ is $n = 3$.\n$$|B| = |2A| = 2^3 |A| = 8 \\times 4 = 32$$\nNow, $|\\text{adj}(B)| = |B|^{n-1} = 32^{3-1} = 32^2 = 1024$.',
        trick: 'Quick Trick: Break it into two steps: first find the inner determinant via |kA| = kⁿ|A| (8×4=32), then square it via |adj B| = |B|ⁿ⁻¹ (32²=1024)!'
      },
      {
        question: 'At least how many non-real (imaginary) roots does the equation $x^7 - 3x^4 + 2x^3 - 1 = 0$ have?',
        solution: 'In $f(x) = +x^7 - 3x^4 + 2x^3 - 1$, the signs are $+, -, +, -$ (total 3 changes $\\implies$ max positive roots $p=3$).\nIn $f(-x) = -x^7 - 3x^4 - 2x^3 - 1$, the signs are $-, -, -, -$ (total 0 changes $\\implies$ max negative roots $q=0$).\nThus, max real roots $= 3 + 0 = 3$, and total roots are $7$. Therefore, there must be at least $7 - 3 = 4$ imaginary roots.',
        trick: 'Quick Trick: Count signs — f(x) gives max +ve roots, f(-x) gives max -ve roots. Degree minus (p+q) = minimum imaginary roots!'
      }
    ]
  },
  {
    id: 'M4',
    section: 'math',
    titleHi: 'M4: Sets, Relations, Functions & Group Theory',
    predictedQuestions: 7,
    marksShare: 21,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: 'Questions on Group Theory (Abstract Algebra) and function counting have appeared consistently in UP TGT 2021 and LT Grade. In particular, generators φ(n) of cyclic group Zₙ, order of an element, Lagrange’s Theorem, and number of one-one / onto functions appear directly.',
    overview: 'This unit covers set operations, number and types of relations (reflexive, symmetric, transitive, equivalence relations), counting of functions, and a detailed study of Abstract Algebra (groups, subgroups, cyclic groups, normal subgroups, homomorphisms, permutation groups, rings, and fields).',
    concepts: [
      {
        heading: '1. Counting Formulas for Sets, Relations & Functions',
        body: 'If set $A$ has $m$ elements and set $B$ has $n$ elements, formulas for total relations, total functions, one-one (injective) functions, and onto (surjective) functions from $A$ to $B$ are asked in every exam. On a set $A$ with $n$ elements, total reflexive relations are $2^{n^2-n}$ and total symmetric relations are $2^{n(n+1)/2}$.',
        formulas: [
          '\\text{Total Relations } (A \\to B) = 2^{mn}, \\quad \\text{Total Functions } (A \\to B) = n^m',
          '\\text{One-One Functions } (A \\to B) = {}^nP_m \\; (\\text{if } n \\ge m, \\text{ else } 0)',
          '\\text{Onto Functions } (A \\to B, \\; m\\ge n) = \\sum_{r=0}^{n} (-1)^r {}^nC_r (n-r)^m \\quad (\\text{for } n=2: 2^m - 2)',
          '\\text{Bijective Functions (} m=n\\text{)} = n!'
        ]
      },
      {
        heading: '2. Essential Theorems of Group Theory',
        body: 'A binary operation $*$ on a non-empty set $G$ forms a group if all four axioms — Closure, Associativity, Identity, and Inverse — are satisfied. If commutativity also holds, it is called an Abelian Group. In any group, the identity and the inverse of each element are unique. $(ab)^{-1} = b^{-1}a^{-1}$ (shoe-sock property).',
        formulas: [
          '\\text{If } a^2 = e \\text{ (or } a=a^{-1}\\text{) for every } a\\in G, \\text{ then } G \\text{ must be Abelian.}',
          '\\text{All groups of order } \\le 5 \\text{ are Abelian; the smallest non-Abelian group is } S_3 \\text{ (order } 6\\text{).}',
          '\\text{Every group of prime order } p \\text{ is Cyclic and Abelian; every group of order } p^2 \\text{ is Abelian.}',
          '\\text{Lagrange’s Theorem: In a finite group } G, \\text{ the order of any subgroup } H \\text{ and any element } a \\text{ divides } o(G).'
        ]
      },
      {
        heading: '3. Cyclic Groups, Euler’s Totient Function φ(n) & Permutation Group Sₙ',
        body: 'The total number of generators in a cyclic group $(\\mathbb{Z}_n, +_n)$ of order $n$ equals Euler’s totient function $\\phi(n)$. If $n = p_1^{k_1} p_2^{k_2}\\dots$, then $\\phi(n) = n(1-1/p_1)(1-1/p_2)\\dots$. In the additive group $(\\mathbb{Z}_n, +_n)$, the order of an element $a$ is $\\frac{n}{\\gcd(a, n)}$.',
        formulas: [
          '\\text{Total Generators of } \\mathbb{Z}_n = \\phi(n); \\quad o(a) \\text{ in } (\\mathbb{Z}_n, +_n) = \\frac{n}{\\gcd(a,n)}',
          '\\text{Every subgroup of a cyclic group } G \\text{ is cyclic; in } \\mathbb{Z}_n, \\text{ there is a unique subgroup for each divisor } d \\text{ of } n.',
          '\\text{Order of } S_n = n!, \\; \\text{Order of Alternating Group } A_n \\text{ (even permutations)} = \\frac{n!}{2} \\; (n\\ge 2)',
          '\\text{Normal Subgroup: } H \\trianglelefteq G \\iff gHg^{-1} = H; \\; \\text{Index } [G:H]=2 \\implies H \\text{ is Normal.}'
        ]
      },
      {
        heading: '4. Ring, Integral Domain & Field',
        body: 'Every Field is an Integral Domain, and every finite Integral Domain is a Field (Wedderburn’s and standard theorem). For example, $\\mathbb{Z}_p$ is a Field if and only if $p$ is a prime number; if $n$ is composite (such as $\\mathbb{Z}_6$), it contains zero divisors ($2 \\times 3 \\equiv 0$).',
        formulas: [
          '\\text{Commutative ring } \\mathbb{Z}_n \\text{ is a Field} \\iff n \\text{ is Prime.}',
          '\\text{The Characteristic of an Integral Domain or Field is either } 0 \\text{ or a prime number } p.'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: The converse of Lagrange’s Theorem is NOT always true! Example: Alternating group A₄ of order 12 has no subgroup of order 6 (even though 6 divides 12). However, the converse IS always true for cyclic groups!',
      'Trap 2: If a group has prime order n, it has only 2 subgroups (itself and {e}); if order is 4, it can be cyclic (Z₄) or Klein-4 group (V₄) — V₄ is Abelian but NOT cyclic!',
      'Trap 3: A cycle (a b c d) of length 4 is an Odd Permutation because it is written as a product of 4−1 = 3 transpositions!'
    ],
    solvedExamples: [
      {
        question: 'How many generators does a cyclic group of order 28 have, and what is the order of element $8$ in $(\\mathbb{Z}_{12}, +_{12})$?',
        solution: '1) $28 = 2^2 \\times 7^1$. So the number of generators $\\phi(28) = 28\\left(1-\\frac{1}{2}\\right)\\left(1-\\frac{1}{7}\\right) = 28 \\times \\frac{1}{2} \\times \\frac{6}{7} = 12$.\n2) In $(\\mathbb{Z}_{12}, +_{12})$, $o(8) = \\frac{12}{\\gcd(8,12)} = \\frac{12}{4} = 3$ (Check: $8+8+8 = 24 \\equiv 0 \\pmod{12}$).',
        trick: 'Quick Trick: Generators = φ(n) and order of element in +ₙ = n / gcd(a, n). Direct answer in 5 seconds!'
      },
      {
        question: 'If asked for the number of onto (surjective) functions from set $A = \\{1, 2, 3, 4\\}$ to set $B = \\{a, b\\}$, what will the value be?',
        solution: 'Here $m=4, n=2$. Since $B$ has only 2 elements, out of the $2^4 = 16$ total functions, only the 2 constant functions (all elements mapped to $a$ only, or all to $b$ only) are not onto. Thus, onto functions $= 2^4 - 2 = 16 - 2 = 14$.',
        trick: 'Quick Trick: Whenever B has 2 elements, always apply 2^m - 2!'
      }
    ]
  },
  {
    id: 'M5',
    section: 'math',
    titleHi: 'M5: Real Analysis & Probability',
    predictedQuestions: 8,
    marksShare: 24,
    priority: 'उच्च (High)',
    committeeFocus: 'Here the committee targets two parts: (1) In Real Analysis, convergence of infinite series ($p$-series, D’Alembert, Cauchy, Raabe’s, alternating series) and conditions of Rolle’s/Lagrange’s Theorems; and (2) In Probability, conditional probability, Bayes’ Theorem, and Binomial Distribution ($np, npq$).',
    overview: 'Real Analysis includes properties of real numbers, countable/uncountable sets, convergence tests for sequences and infinite series, and Mean Value Theorems. Probability covers addition and multiplication theorems, independent events, total probability, Bayes’ Theorem, and probability distributions.',
    concepts: [
      {
        heading: '1. Countability & Point-Set Topology',
        body: 'The sets of natural numbers $\\mathbb{N}$, integers $\\mathbb{Z}$, and rational numbers $\\mathbb{Q}$ are countably infinite. However, the sets of real numbers $\\mathbb{R}$, irrational numbers $\\mathbb{R}\\setminus\\mathbb{Q}$, and any non-empty open interval $(a, b)$ are uncountable. Every bounded infinite set has at least one limit point (Bolzano-Weierstrass Theorem).',
        formulas: [
          '\\text{Countable: } \\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\text{Algebraic numbers}; \\quad \\text{Uncountable: } \\mathbb{R}, [0,1], \\mathbb{R}\\setminus\\mathbb{Q}',
          '\\text{Every convergent sequence is bounded, but the converse is false (e.g., } (-1)^n\\text{).}'
        ]
      },
      {
        heading: '2. Convergence Tests for Infinite Series',
        body: 'A necessary condition for the convergence of $\\sum u_n$ is $\\lim_{n\\to\\infty} u_n = 0$, but it is not sufficient (example: the harmonic series $\\sum \\frac{1}{n}$ is divergent even though $\\lim \\frac{1}{n}=0$). When $p$-series or D’Alembert’s ratio test fails ($l=1$), Raabe’s test or comparison test is used.',
        formulas: [
          'p\\text{-series } \\sum \\frac{1}{n^p}: \\; \\text{Convergent for } p > 1, \\; \\text{Divergent for } p \\le 1',
          '\\text{D’Alembert Ratio Test: } \\lim \\frac{u_{n+1}}{u_n} = l \\implies l<1 \\text{ Convergent}, \\; l>1 \\text{ Divergent}, \\; l=1 \\text{ Fails}',
          '\\text{Cauchy Root Test: } \\lim (u_n)^{1/n} = l \\implies l<1 \\text{ Convergent}, \\; l>1 \\text{ Divergent}',
          '\\text{Raabe’s Test: } \\lim n\\left(\\frac{u_n}{u_{n+1}}-1\\right) = l \\implies l>1 \\text{ Convergent}, \\; l<1 \\text{ Divergent}',
          '\\text{Leibnitz Alternating Series } \\sum (-1)^{n-1} u_n: \\; u_{n+1}\\le u_n \\text{ and } \\lim u_n = 0 \\implies \\text{Convergent}'
        ]
      },
      {
        heading: '3. Rolle’s, Lagrange’s & Cauchy’s Mean Value Theorems',
        body: 'Three conditions of Rolle’s Theorem: $f(x)$ is continuous on the closed interval $[a,b]$, differentiable on the open interval $(a,b)$, and $f(a)=f(b)$; then there exists at least one $c \\in (a,b)$ such that $f\'(c)=0$. Lagrange’s Theorem does not require the third condition: $f\'(c) = \\frac{f(b)-f(a)}{b-a}$.',
        formulas: [
          '\\text{Rolle’s: } f\'(c) = 0; \\quad \\text{Lagrange’s: } f\'(c) = \\frac{f(b)-f(a)}{b-a}',
          '\\text{Cauchy’s MVT: } \\frac{f\'(c)}{g\'(c)} = \\frac{f(b)-f(a)}{g(b)-g(a)} \\quad (g\'(x) \\ne 0)'
        ]
      },
      {
        heading: '4. Probability, Bayes’ Theorem & Binomial/Poisson Distributions',
        body: 'For mutually exclusive events, $P(A \\cap B) = 0$, whereas for independent events, $P(A \\cap B) = P(A)P(B)$. Two non-impossible events cannot be simultaneously independent and mutually exclusive! In a Binomial distribution, Mean $>$ Variance ($np > npq$) always holds, while in a Poisson distribution, Mean $=$ Variance $= \\lambda$.',
        formulas: [
          'P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\quad P(A|B) = \\frac{P(A \\cap B)}{P(B)}',
          '\\text{Bayes’ Theorem: } P(E_i | A) = \\frac{P(E_i)P(A|E_i)}{\\sum P(E_j)P(A|E_j)}',
          '\\text{Binomial Distribution: } P(X=r) = {}^nC_r p^r q^{n-r}, \\; \\text{Mean}=np, \\; \\text{Variance}=npq'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: Despite lim uₙ = 0, the series ∑(1/n) is Divergent! Also, ∑(-1)ⁿ⁻¹(1/n) is Conditionally Convergent!',
      'Trap 2: Even though f(x) = |x| is continuous on [-1, 1] with f(-1)=f(1)=1, Rolle’s Theorem does not apply because it is not differentiable at x=0!',
      'Trap 3: If the Mean of a Binomial distribution is given as 4 and Variance as 5, that distribution is impossible because q < 1 makes Mean always greater than Variance in a Binomial distribution!'
    ],
    solvedExamples: [
      {
        question: 'For what values of $p$ is the series $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n^p}$ absolutely convergent?',
        solution: 'For absolute convergence, $\\sum |u_n| = \\sum \\frac{1}{n^p}$ must be convergent. By the $p$-series test, this converges for $p > 1$. (Note: for $0 < p \\le 1$, it is conditionally convergent.)',
        trick: 'Quick Trick: If asked for "Absolute convergence", ignore (-1)ⁿ and put p > 1; if asked for "Conditional convergence", put 0 < p ≤ 1!'
      },
      {
        question: 'If $A$ and $B$ are two independent events with $P(A) = 0.3$ and $P(A \\cup B) = 0.58$, find $P(B)$.',
        solution: 'By independence, $P(A \\cap B) = P(A)P(B)$.\n$0.58 = 0.3 + P(B) - 0.3 P(B) \\implies 0.28 = 0.7 P(B) \\implies P(B) = \\frac{0.28}{0.7} = 0.4$.',
        trick: 'Quick Trick: For independent events, P(A∪B) = 1 - P(A\')P(B\') is even faster: 1 - 0.58 = 0.42 = 0.7 × P(B\') ⇒ P(B\') = 0.6 ⇒ P(B) = 0.4!'
      }
    ]
  },
  {
    id: 'M6',
    section: 'math',
    titleHi: 'M6: Trigonometry, Hyperbolic Functions & Complex Numbers',
    predictedQuestions: 8,
    marksShare: 24,
    priority: 'उच्च (High)',
    committeeFocus: 'Together, Trigonometry and Complex Numbers contribute 8–10 questions in UP TGT. Favorite committee questions include De Moivre’s Theorem, cube roots of unity (1, ω, ω²), real value of i^i, separation of sinh(x+iy), π/4 from Gregory’s series, and formulas involving R, r, s in a triangle.',
    overview: 'This unit includes trigonometric identities, general solutions of equations, inverse circular functions, properties of triangles, heights and distances, as well as polar and Euler forms of complex numbers, De Moivre’s Theorem, hyperbolic functions, complex logarithms, and Gregory’s series.',
    concepts: [
      {
        heading: '1. Complex Numbers, Cube Roots of Unity & De Moivre’s Theorem',
        body: 'In a complex number $z = x + iy = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$, the argument $\\arg(z)$ is found by checking the quadrant. The cube roots of unity $1, \\omega, \\omega^2$ form the vertices of an equilateral triangle and satisfy $1 + \\omega + \\omega^2 = 0$ and $\\omega^3 = 1$. De Moivre’s Theorem $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$ gives at least one value for all rational $n$.',
        formulas: [
          'e^{i\\theta} = \\cos\\theta + i\\sin\\theta; \\quad i^i = e^{i \\cdot i(\\frac{\\pi}{2} + 2n\\pi)} = e^{-\\frac{\\pi}{2}} \\; (\\text{Principal value, which is purely real!})',
          '\\log(x + iy) = \\frac{1}{2}\\log(x^2+y^2) + i\\tan^{-1}\\left(\\frac{y}{x}\\right) \\quad (\\text{Principal value})',
          '1 + \\omega^r + \\omega^{2r} = 0 \\; (\\text{if } r \\text{ is not a multiple of } 3) \\text{ and } 3 \\; (\\text{if } r \\text{ is a multiple of } 3)'
        ]
      },
      {
        heading: '2. Circular & Hyperbolic Functions and Gregory’s Series',
        body: 'While converting between circular and hyperbolic functions, special care must be taken with the factor $i$. We have $\\cosh^2 x - \\sinh^2 x = 1$ (whereas circular has $+$). Putting $x=1$ in Gregory’s series $\\tan^{-1} x = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\dots$ ($-1 \\le x \\le 1$) yields $\\frac{\\pi}{4} = 1 - \\frac{1}{3} + \\frac{1}{5} - \\dots$.',
        formulas: [
          '\\sin(ix) = i\\sinh x, \\quad \\cos(ix) = \\cosh x, \\quad \\tan(ix) = i\\tanh x',
          '\\sinh(ix) = i\\sin x, \\quad \\cosh(ix) = \\cos x, \\quad \\tanh^{-1} x = \\frac{1}{2}\\log\\left(\\frac{1+x}{1-x}\\right)',
          '\\sinh(x+iy) = \\sinh x \\cos y + i \\cosh x \\sin y, \\quad \\cosh(x+iy) = \\cosh x \\cos y + i \\sinh x \\sin y'
        ]
      },
      {
        heading: '3. Properties of Triangles & Inverse Trigonometry',
        body: 'In triangle $ABC$, direct relations based on the Sine Rule, Cosine Rule, Napier’s Analogy, circumradius $R$, inradius $r$, and exradii $r_1, r_2, r_3$ appear in the exam. If $A, B, C$ are angles of a triangle, standard identities and formulas for $R, r$ are directly used.',
        formulas: [
          'R = \\frac{abc}{4\\Delta} = \\frac{a}{2\\sin A}, \\quad r = \\frac{\\Delta}{s} = 4R\\sin\\frac{A}{2}\\sin\\frac{B}{2}\\sin\\frac{C}{2}',
          'r_1 = \\frac{\\Delta}{s-a}, \\quad \\frac{1}{r_1} + \\frac{1}{r_2} + \\frac{1}{r_3} = \\frac{1}{r}, \\quad r r_1 r_2 r_3 = \\Delta^2',
          '\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}, \\quad \\tan^{-1} x + \\tan^{-1} y = \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right) \\; (xy<1)'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: The value of sin⁻¹(sin(2π/3)) is NOT 2π/3, it is π/3 because the principal range of sin⁻¹ is [−π/2, π/2]!',
      'Trap 2: Do NOT write √(-4) × √(-9) as √(36) = 6! The correct value is (2i)×(3i) = 6i² = −6 (√a·√b = √(ab) is true only when at least one of a, b is ≥ 0).',
      'Trap 3: Watch out if ΔABC gives r₁ + r₂ = r₃ − r! The correct identity is r₁ + r₂ + r₃ − r = 4R.'
    ],
    solvedExamples: [
      {
        question: 'If $\\sin(\\theta + i\\phi) = \\cos\\alpha + i\\sin\\alpha$, find the value of $\\cosh 2\\phi - \\cos 2\\theta$ (and related expressions in $\\cos^2\\theta$ and $\\sinh^2\\phi$).',
        solution: '$\\sin\\theta\\cosh\\phi + i\\cos\\theta\\sinh\\phi = \\cos\\alpha + i\\sin\\alpha$.\nComparing real and imaginary parts: $\\sin\\theta\\cosh\\phi = \\cos\\alpha$ and $\\cos\\theta\\sinh\\phi = \\sin\\alpha$.\nSquaring and adding both:\n$$\\sin^2\\theta\\cosh^2\\phi + \\cos^2\\theta\\sinh^2\\phi = 1$$\nSubstituting $\\cosh^2\\phi = 1 + \\sinh^2\\phi$ gives $\\sin^2\\theta + \\sinh^2\\phi = 1 \\implies \\sinh^2\\phi = \\cos^2\\theta \\implies \\cosh 2\\phi - 1 = 1 + \\cos 2\\theta \\implies \\cosh 2\\phi - \\cos 2\\theta = 2$ (or $\\sin^2\\theta + \\cosh^2\\phi = 2$).',
        trick: 'Quick Trick: Put α = 0°! Then sin(θ + iφ) = 1 ⇒ θ = π/2, φ = 0. Now check the expression: cos(π) = -1, cosh(0) = 1 ⇒ cosh(2φ) - cos(2θ) = 1 - (-1) = 2 in 10 seconds!'
      },
      {
        question: 'Find the principal value of $\\log(-5)$.',
        solution: '$-5 = 5(\\cos\\pi + i\\sin\\pi) = 5e^{i\\pi}$.\nTherefore, the principal value is $\\log(-5) = \\log 5 + i\\pi$.',
        trick: 'Quick Trick: The principal Log of any negative real number (-k) is always log(k) + iπ!'
      }
    ]
  }
];
