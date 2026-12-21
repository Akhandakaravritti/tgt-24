import { CommitteeHypothesis, ExamMetadata, WeightageRow } from '../types';

export const EXAM_METADATA_EN: ExamMetadata = {
  commission: 'Uttar Pradesh Education Service Selection Commission (UPESSC), Prayagraj',
  advtNo: 'Advertisement No. 07/2026',
  postName: 'Trained Graduate Teacher (TGT)',
  subjectName: 'Mathematics + Compulsory General Studies (GS)',
  subjectCode: 'Subject Code: 07 (Mathematics)',
  totalVacancies: 'Total 17,735 Posts (Boys Wing: 16,193 | Girls Wing: 1,542 | 2,349 Posts in Mathematics)',
  examDates: '23 & 24 December 2026 (Your Exam: 24 December 2026)',
  admitCardDate: '20 December 2026 (Expected — official portal upessc.up.gov.in)',
  citySlipDate: 'Released on 12 December 2026 (Exam City Intimation Slip)',
  totalQuestions: 120,
  gsQuestions: 30,
  mathQuestions: 90,
  totalMarks: 360,
  correctMarks: 3,
  wrongPenalty: '−1 Mark (1/3 Negative Marking — Applied for the First Time)',
  durationMinutes: 120,
  mode: 'Offline OMR Based (Black Ballpoint Pen Only)',
  interview: 'No Interview (100% Selection Based on 360-Mark Written Exam)',
  tieBreaker: [
    'First Preference on Equal Marks: Higher percentage in Graduation.',
    'Second Preference: Higher percentage in Training Qualification (B.Ed. or equivalent).',
    'Third Preference: Older candidate by age receives preference.'
  ],
  omrRules: [
    'Use only a Black Ballpoint Pen; gel pens or whitener are strictly prohibited.',
    'Darkening more than one bubble for a single question marks it wrong and deducts −1 mark (Negative Marking).',
    'Unattempted questions carry 0 marks with no deduction.',
    'The question paper is bilingual (Hindi & English) — standard commission rules apply in case of ambiguity.'
  ]
};

export const COMMITTEE_PROFILE_EN = {
  header: 'UPESSC 2026 Administrative & Paper-Setting Committee Profile (Prayagraj)',
  leadershipTimeline: [
    {
      period: 'September 2024 – September 2025',
      title: 'Prof. Kirti Pandey (First Chairperson)',
      detail: 'Sociology Professor at DDU Gorakhpur University; laid the foundation of the unified UPESSC and drafted the transparent syllabus and revised exam pattern. Resigned on 22 September 2025.'
    },
    {
      period: 'October 2025 – November 2025',
      title: 'Ram Suchit (Acting Chairperson)',
      detail: 'Handled interim operations as senior member and accelerated Assistant Professor (Advt. 51) and pending exam schedules.'
    },
    {
      period: 'December 2025 – Present (2026)',
      title: 'Prashant Kumar (Retd. IPS & Former DGP, Uttar Pradesh) — Current Chairperson',
      detail: 'After the appointment of the 1990-batch IPS officer and former UP DGP, the commission enforced a Zero-Tolerance Anti-Leak Protocol, AI surveillance, biometric verification, and multi-panel moderation.'
    }
  ],
  paperSetterDNA: [
    'The erstwhile UPSESSB used to ask 125 Mathematics questions (500 marks, no negative marking), where rote shortcuts and brute speed decided selection.',
    'The newly constituted UPESSC has brought question standards closer to UPPSC LT Grade & Assistant Professor (Advt. 51) via subject-expert panels from Allahabad University (Prayagraj), BHU (Varanasi), Lucknow, and Gorakhpur Universities.',
    'For the first time, the committee added 30 General Studies (GS) questions and 1/3 (−1 mark) negative marking — meaning blind guessing is eliminated and conceptual accuracy + time management decide the merit list.'
  ]
};

export const COMMITTEE_HYPOTHESES_EN: CommitteeHypothesis[] = [
  {
    id: 'H1',
    title: '66-Second Time-Compression Filter',
    subtitle: '30 GS + 90 Maths in 120 Minutes = Only ~100 Minutes for Maths',
    reasoning: '30 GS questions take at least 15–20 minutes including reading and OMR bubbling. Solving 90 Maths questions in the remaining 100 minutes leaves ~66 seconds per question! Hence, the committee favors 2-step theorem identities, property checks, and condition-based questions over 10-line integrals.',
    actionRule: 'Never stall more than 90 seconds on any Maths question; extract answers in 20 seconds using standard identities (a+b+c=0, Δ=0, φ(n), Lami’s Theorem).'
  },
  {
    id: 'H2',
    title: 'Negative-Marking Distractor Trap Engineering',
    subtitle: '2 "tempting wrong decoys" in every question due to −1 penalty',
    reasoning: 'The committee targets classic student slips: (1) forgetting to normalize x²+y²+z² coefficients to 1 in a sphere, (2) sign (+/−) errors in Curl or partial derivatives, (3) confusing T = wy vs T₀ = wc in a catenary, (4) forgetting to clear radicals before finding Differential Equation degree, (5) old 10 UP Ramsar sites vs updated 14 Ramsar sites (Oct 2026).',
    actionRule: 'Never guess blindly when 0 options are eliminated (E = 0); always attempt when 2 options are eliminated (50-50 gives E = +1.0 mark).'
  },
  {
    id: 'H3',
    title: 'Hidden-Syllabus Mining',
    subtitle: 'Guaranteed marks from Commercial Maths (Banking/Tax) & Statistics (Vital Stats/Index Numbers)',
    reasoning: 'The official UPESSC syllabus explicitly lists Banking, Taxation, Vital Statistics, Index Numbers, and Common Catenary. Most candidates only revise Class 11–12 textbooks and miss these 10–12 easy, formula-direct questions.',
    actionRule: 'Lock down Banker’s Discount vs True Discount, Fisher’s Ideal Index, Crude Birth/Death Rate (CBR/CDR), and the 5 Common Catenary formulas.'
  },
  {
    id: 'H4',
    title: 'B.Sc.-Level Theorem Direct Application (LT-Grade Convergence)',
    subtitle: 'Group Theory, Convergence, Euler’s Theorem, Vector Calculus & 3D Cone/Sphere',
    reasoning: 'Since Maths questions dropped from 125 to 90, the committee wants to touch every syllabus unit. Expect 22–28 undergraduate-level questions testing definitions, conditions, or one-line theorems (generators of Zₙ = φ(n), Euler’s homogeneous theorem, solenoidal ∇·F=0, mutually perpendicular cone generators a+b+c=0).',
    actionRule: 'Memorize exact "Theorem Conditions" separately for every B.Sc. topic (3 conditions of Rolle’s theorem, Lagrange’s theorem, series convergence tests).'
  },
  {
    id: 'H5',
    title: 'UPESSC Advt. 51 Style GS Blueprint (30 Questions / 90 Marks)',
    subtitle: 'Triangle of 2026 Current Affairs + UP Special + Education Laws/ICT',
    reasoning: 'From UPESSC’s Assistant Professor (Advt. 51) pattern, GS prioritizes: (1) last 6–10 months of UP & National Current Affairs (UP Budget 2026-27, Nobel/Padma 2026, Asian Games 2026, T20 World Cup 2026), (2) Constitutional Articles on Education, NEP 2020 & RTE, and (3) Educational ICT (SWAYAM, DIKSHA, networks, cybersecurity).',
    actionRule: 'Target at least 21–24 correct out of 30 GS questions — this cushions you against tough Maths calculations.'
  },
  {
    id: 'H6',
    title: 'Expected Value Risk-Reward Balance',
    subtitle: '265–290+ out of 360 is the Safe Selection Zone',
    reasoning: 'With negative marking introduced for the first time, the cutoff percentage is expected to settle around 70–77% (255–280 / 360 marks), provided negative penalties are kept strictly controlled.',
    actionRule: 'Follow the 3-Pass OMR Strategy: Round 1 for 55–65 100%-sure questions, Round 2 for 25–30 45-second calculations, Round 3 only for 8–10 genuine 50-50 calls.'
  }
];

export const WEIGHTAGE_MATRIX_EN: WeightageRow[] = [
  {
    unitId: 'GS1',
    unitName: 'GS-1: 2026 Current Affairs & Uttar Pradesh Special',
    section: 'gs',
    pyq2016Count: '0 (No GS)',
    pyq2021Count: '0 (No GS)',
    predicted2026: 10,
    marks2026: 30,
    priority: 'अति उच्च',
    committeeReason: 'Direct facts from UP Budget 2026-27, 14 Ramsar sites, Padma/Nobel 2026, Asian Games 2026 & ISRO.'
  },
  {
    unitId: 'GS2',
    unitName: 'GS-2: History, Polity, Education Acts, Geography & Economy',
    section: 'gs',
    pyq2016Count: '0 (No GS)',
    pyq2021Count: '0 (No GS)',
    predicted2026: 11,
    marks2026: 33,
    priority: 'अति उच्च',
    committeeReason: '1857 Revolt in UP, Article 21A/RTE/NEP 2020, Census 2011 & Indian Economy.'
  },
  {
    unitId: 'GS3',
    unitName: 'GS-3: General Science, Health, Environment & ICT',
    section: 'gs',
    pyq2016Count: '0 (No GS)',
    pyq2021Count: '0 (No GS)',
    predicted2026: 9,
    marks2026: 27,
    priority: 'उच्च',
    committeeReason: 'Vitamins/hormones, environmental protocols & Educational ICT (SWAYAM, DIKSHA, networking/security).'
  },
  {
    unitId: 'M1',
    unitName: 'M1: Commercial Maths (Work-Time, Interest, Banking, Taxation)',
    section: 'math',
    pyq2016Count: '6–8',
    pyq2021Count: '5–7',
    predicted2026: 5,
    marks2026: 15,
    priority: 'उच्च',
    committeeReason: 'Banker’s Discount vs True Discount and practical Income Tax / Compound Interest formulas.'
  },
  {
    unitId: 'M2',
    unitName: 'M2: Statistics, Vital Statistics & Index Numbers',
    section: 'math',
    pyq2016Count: '7–9',
    pyq2021Count: '6–8',
    predicted2026: 6,
    marks2026: 18,
    priority: 'अति उच्च',
    committeeReason: 'Fisher’s Ideal Index, Time/Factor Reversal Tests, CBR/CDR & Mean-Median-Mode relation.'
  },
  {
    unitId: 'M3',
    unitName: 'M3: Algebra, Determinants, Matrices & Theory of Equations',
    section: 'math',
    pyq2016Count: '18–22',
    pyq2021Count: '17–20',
    predicted2026: 14,
    marks2026: 42,
    priority: 'अति उच्च',
    committeeReason: 'Matrix Rank, Eigenvalues, Cayley-Hamilton, |adj A| & series summation.'
  },
  {
    unitId: 'M4',
    unitName: 'M4: Sets, Relations, Functions & Group Theory',
    section: 'math',
    pyq2016Count: '8–10',
    pyq2021Count: '7–9',
    predicted2026: 7,
    marks2026: 21,
    priority: 'अति उच्च',
    committeeReason: 'Generators of cyclic group φ(n), element order, Lagrange’s theorem & injective/bijective function counts.'
  },
  {
    unitId: 'M5',
    unitName: 'M5: Real Analysis & Probability',
    section: 'math',
    pyq2016Count: '9–11',
    pyq2021Count: '9–12',
    predicted2026: 8,
    marks2026: 24,
    priority: 'उच्च',
    committeeReason: 'Series convergence tests, Rolle’s/Lagrange’s MVT & Conditional Probability/Bayes/Binomial.'
  },
  {
    unitId: 'M6',
    unitName: 'M6: Trigonometry, Hyperbolic Functions & Complex Numbers',
    section: 'math',
    pyq2016Count: '12–15',
    pyq2021Count: '10–13',
    predicted2026: 8,
    marks2026: 24,
    priority: 'उच्च',
    committeeReason: 'De Moivre’s theorem, cube roots of unity (ω), sinh/cosh transformations, Gregory’s series & triangle properties.'
  },
  {
    unitId: 'M7',
    unitName: 'M7: 2D Coordinate Geometry (Pair of Lines, Circle, Conics)',
    section: 'math',
    pyq2016Count: '14–18',
    pyq2021Count: '14–17',
    predicted2026: 11,
    marks2026: 33,
    priority: 'अति उच्च',
    committeeReason: 'General 2nd-degree classification (Δ, h²−ab), orthogonal circles, director circles of parabola/ellipse/hyperbola.'
  },
  {
    unitId: 'M8',
    unitName: 'M8: 3D Geometry (Plane, Sphere, Cone & Cylinder)',
    section: 'math',
    pyq2016Count: '8–10',
    pyq2021Count: '8–11',
    predicted2026: 7,
    marks2026: 21,
    priority: 'अति उच्च',
    committeeReason: 'Skew line shortest distance, orthogonal spheres, mutually perpendicular cone generators (a+b+c=0) & cylinder.'
  },
  {
    unitId: 'M9',
    unitName: 'M9: Differential Calculus (Limits, Leibnitz, Euler, Asymptotes, Curvature)',
    section: 'math',
    pyq2016Count: '10–13',
    pyq2021Count: '10–12',
    predicted2026: 8,
    marks2026: 24,
    priority: 'अति उच्च',
    committeeReason: 'Euler’s partial differentiation, asymptotes, radius of curvature ρ & maxima-minima.'
  },
  {
    unitId: 'M10',
    unitName: 'M10: Integral Calculus, Beta-Gamma & Differential Equations',
    section: 'math',
    pyq2016Count: '11–13',
    pyq2021Count: '10–13',
    predicted2026: 8,
    marks2026: 24,
    priority: 'अति उच्च',
    committeeReason: 'Definite integral properties, Wallis’ formula, Beta-Gamma, order-degree, exact & Clairaut’s equations.'
  },
  {
    unitId: 'M11',
    unitName: 'M11: Vector Analysis (Triple Product, Grad, Div, Curl)',
    section: 'math',
    pyq2016Count: '5–7',
    pyq2021Count: '5–7',
    predicted2026: 4,
    marks2026: 12,
    priority: 'मध्यम',
    committeeReason: 'Solenoidal (div=0), irrotational (curl=0), directional derivative & Gauss/Stokes theorem identities.'
  },
  {
    unitId: 'M12',
    unitName: 'M12: Statics & Dynamics (Lami, Catenary, Projectile, SHM)',
    section: 'math',
    pyq2016Count: '10–13',
    pyq2021Count: '10–12',
    predicted2026: 4,
    marks2026: 12,
    priority: 'उच्च',
    committeeReason: 'Common Catenary (s = c tan ψ), radial/transverse acceleration, projectile & impact.'
  }
];
