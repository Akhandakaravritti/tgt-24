import { DayPlan } from '../types';

export const SEVEN_DAY_PLAN_EN: DayPlan[] = [
  {
    day: 1,
    dateLabel: '17 December 2026 (War Room Launch)',
    badge: 'Day 1 • 7 Days Left',
    theme: 'High-Weightage Core: Algebra, Matrices, Group Theory + UP Budget 2026',
    goalSummary: 'Build a rock-solid base for 21 probable Maths questions (M3 + M4) and 10 Current Affairs questions (GS1).',
    tasks: [
      {
        id: 'd1-t1',
        timeBlock: 'Morning (3 hrs)',
        title: 'M3: Matrices, Determinants, Eigenvalues & Theory of Equations',
        detail: 'Revise Rank, |adj A|, Cayley-Hamilton, Cramer’s Rule, symmetric functions of roots & solve 15 problems.',
        targetUnits: ['M3']
      },
      {
        id: 'd1-t2',
        timeBlock: 'Afternoon (2.5 hrs)',
        title: 'M4: Group Theory, Sets & Mappings',
        detail: 'Memorize cyclic group generators φ(n), element order, Lagrange’s theorem & injective/bijective function formulas.',
        targetUnits: ['M4']
      },
      {
        id: 'd1-t3',
        timeBlock: 'Evening (2 hrs)',
        title: 'GS1: UP Budget 2026-27, 14 Ramsar Sites & Padma/Nobel 2026',
        detail: 'Revise all 2026 awards, Asian Games (85 medals), and UP’s newest Ramsar sites via flashcards.',
        targetUnits: ['GS1']
      },
      {
        id: 'd1-t4',
        timeBlock: 'Night (1 hr)',
        title: 'Mini Drill: 30 Mixed MCQs (with +3/−1 marking)',
        detail: 'Audit every wrong answer to spot which committee trap caught you.',
        targetUnits: ['M3', 'M4', 'GS1']
      }
    ]
  },
  {
    day: 2,
    dateLabel: '18 December 2026',
    badge: 'Day 2 • 6 Days Left',
    theme: 'Coordinate Geometry Mega-Sprint (2D + 3D) + Polity / Education Acts',
    goalSummary: 'Lock in 18 probable Maths questions (M7 + M8) and Indian Polity & Education Laws (GS2).',
    tasks: [
      {
        id: 'd2-t1',
        timeBlock: 'Morning (3 hrs)',
        title: 'M7: Pair of Straight Lines, Circles & Conics',
        detail: 'All Δ=0 & h²−ab conditions, orthogonal circles, eccentricity & director circles of parabola/ellipse/hyperbola.',
        targetUnits: ['M7']
      },
      {
        id: 'd2-t2',
        timeBlock: 'Afternoon (2.5 hrs)',
        title: 'M8: 3D Geometry — Plane, Sphere, Cone & Cylinder',
        detail: 'Focus on skew-line shortest distance, orthogonal spheres & mutually perpendicular cone generators (a+b+c=0).',
        targetUnits: ['M8']
      },
      {
        id: 'd2-t3',
        timeBlock: 'Evening (2 hrs)',
        title: 'GS2: Indian National Movement, Constitution, Art. 21A, RTE & NEP 2020',
        detail: '1857 centers in UP, key Amendments (42, 44, 73, 86, 101, 106) & Census 2011 UP figures.',
        targetUnits: ['GS2']
      },
      {
        id: 'd2-t4',
        timeBlock: 'Night (1 hr)',
        title: '2D & 3D Flashcard Rotation (40 Cards)',
        detail: 'Rapid mental test of all geometric standard equations.',
        targetUnits: ['M7', 'M8']
      }
    ]
  },
  {
    day: 3,
    dateLabel: '19 December 2026',
    badge: 'Day 3 • 5 Days Left',
    theme: 'Calculus & Differential Equations + Science & Educational ICT',
    goalSummary: 'Complete 16 probable Calculus questions (M9 + M10) and 9 Science/ICT questions (GS3).',
    tasks: [
      {
        id: 'd3-t1',
        timeBlock: 'Morning (3 hrs)',
        title: 'M9: Limits, Leibnitz, Euler’s Theorem, Asymptotes & Curvature',
        detail: 'L’Hospital, Euler’s theorem for homogeneous functions, Cartesian & intrinsic radius of curvature ρ.',
        targetUnits: ['M9']
      },
      {
        id: 'd3-t2',
        timeBlock: 'Afternoon (2.5 hrs)',
        title: 'M10: Definite Integrals, Beta-Gamma & Differential Equations',
        detail: 'Wallis’ formula, Γ(1/2)=√π, order-degree edge cases, linear, Bernoulli, exact & Clairaut’s equations.',
        targetUnits: ['M10']
      },
      {
        id: 'd3-t3',
        timeBlock: 'Evening (2 hrs)',
        title: 'GS3: General Science (Vitamins/Diseases/Hormones) + Computer/ICT',
        detail: 'SWAYAM, DIKSHA, e-Pathshala, network topologies, protocols & environmental treaties.',
        targetUnits: ['GS3']
      },
      {
        id: 'd3-t4',
        timeBlock: 'Night (1 hr)',
        title: '25 PYQ Problems on Calculus & Differential Equations',
        detail: 'Use a strict 60-second timer per question.',
        targetUnits: ['M9', 'M10']
      }
    ]
  },
  {
    day: 4,
    dateLabel: '20 December 2026 (Admit Card Check Day)',
    badge: 'Day 4 • 4 Days Left',
    theme: 'Score-Booster: Trigonometry, Real Analysis, Probability, Commercial & Stats',
    goalSummary: 'Verify Admit Card & exam shift on upessc.up.gov.in; master 27 questions across M1, M2, M5, M6.',
    tasks: [
      {
        id: 'd4-t1',
        timeBlock: 'Morning (2.5 hrs)',
        title: 'M1 & M2: Commercial Maths (Banking/Tax) + Statistics (Index/Vital Stats)',
        detail: 'Banker’s discount, Fisher’s index, Time/Factor Reversal Tests, CBR/CDR & variance.',
        targetUnits: ['M1', 'M2']
      },
      {
        id: 'd4-t2',
        timeBlock: 'Afternoon (2.5 hrs)',
        title: 'M5: Real Analysis (Convergence & Rolle/Lagrange) + Probability',
        detail: 'p-series, D’Alembert, Cauchy root test, Bayes’ theorem & Binomial distribution.',
        targetUnits: ['M5']
      },
      {
        id: 'd4-t3',
        timeBlock: 'Evening (2 hrs)',
        title: 'M6: Trigonometry, De Moivre, Hyperbolic & Gregory’s Series',
        detail: 'sinh(ix), log(a+ib), R & r triangle relations & inverse circular functions.',
        targetUnits: ['M6']
      },
      {
        id: 'd4-t4',
        timeBlock: 'Night (30 min)',
        title: 'Official Portal Check (Admit Card Verification)',
        detail: 'Download Admit Card from upessc.up.gov.in and confirm shift timing (9:30 AM or 2:30 PM) & exam center.',
        targetUnits: []
      }
    ]
  },
  {
    day: 5,
    dateLabel: '21 December 2026',
    badge: 'Day 5 • 3 Days Left',
    theme: 'Vector Analysis + Statics/Dynamics + First Full 120-Question Mock Test',
    goalSummary: 'Finish M11 & M12 and attempt the full 120-question Master Mock Test under exam-like OMR clock.',
    tasks: [
      {
        id: 'd5-t1',
        timeBlock: 'Morning (2.5 hrs)',
        title: 'M11 & M12: Vector Calculus + Lami, Catenary, Projectile & Radial-Transverse',
        detail: 'div=0, curl=0, Gauss-Stokes theorems & Common Catenary relations (y²=c²+s²).',
        targetUnits: ['M11', 'M12']
      },
      {
        id: 'd5-t2',
        timeBlock: 'Afternoon (2 hrs — Strict Timer)',
        title: 'Full 120-Question Probable Master Mock Test (30 GS + 90 Maths)',
        detail: 'Run the 120-minute timer in the OMR Mock Test Simulator using the 3-Pass Strategy.',
        targetUnits: ['GS1', 'GS2', 'GS3', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12']
      },
      {
        id: 'd5-t3',
        timeBlock: 'Evening (2.5 hrs)',
        title: 'Mock Test Post-Mortem (Negative Marks Audit)',
        detail: 'Tag every wrong answer: calculation slip or trap? Re-read notes of weak units.',
        targetUnits: []
      }
    ]
  },
  {
    day: 6,
    dateLabel: '22 December 2026',
    badge: 'Day 6 • 2 Days Left',
    theme: 'PYQ Trend Mapping + Trap Elimination + Full Formula Mega-Revision',
    goalSummary: 'Revise all 60 PYQ questions, Hinglish short tricks, and the final GS 2026 capsule.',
    tasks: [
      {
        id: 'd6-t1',
        timeBlock: 'Morning (3 hrs)',
        title: 'Full Practice of 60 PYQ Archive (2011–2021 TGT + LT Grade + UPESSC GS)',
        detail: 'Observe how the 2026 committee adapted older 125-question concepts to negative marking.',
        targetUnits: ['M3', 'M7', 'M9', 'M10', 'GS1', 'GS2']
      },
      {
        id: 'd6-t2',
        timeBlock: 'Afternoon (2.5 hrs)',
        title: '100% Revision of Formula Sheet PDF & Flashcards',
        detail: 'Focus especially on Banking, Index Numbers, 3D Cone/Sphere, Catenary & Beta-Gamma formulas.',
        targetUnits: ['M1', 'M2', 'M8', 'M10', 'M12']
      },
      {
        id: 'd6-t3',
        timeBlock: 'Evening (2 hrs)',
        title: 'GS 30-Question Quick Capsule PDF Revision',
        detail: 'UP Budget, 14 Ramsar sites, Padma/Nobel 2026, Art. 21A, RTE, ICT topologies & Vitamins.',
        targetUnits: ['GS1', 'GS2', 'GS3']
      }
    ]
  },
  {
    day: 7,
    dateLabel: '23 December 2026 (Final Strike + 24 Dec Morning Checklist)',
    badge: 'Day 7 • Exam Tomorrow!',
    theme: 'Calm Mind, Zero New Burden, High-Yield Formulas + Exam Hall Kit',
    goalSummary: 'Do not read any new heavy topic; revise only flagged Trap flashcards and sleep on time.',
    tasks: [
      {
        id: 'd7-t1',
        timeBlock: 'Morning (2 hrs)',
        title: 'Final Cycle of Flagged "Review" Flashcards',
        detail: 'Revise only those formulas and facts you missed earlier.',
        targetUnits: []
      },
      {
        id: 'd7-t2',
        timeBlock: 'Afternoon (1.5 hrs)',
        title: '30 High-Probability GS + 30 One-Line Maths Formulas Rapid Fire',
        detail: 'Keep your mind sharp and confident; avoid heavy calculations.',
        targetUnits: ['GS1', 'GS2', 'GS3', 'M3', 'M7', 'M8']
      },
      {
        id: 'd7-t3',
        timeBlock: 'Evening 6:00 PM',
        title: 'Prepare Exam Hall Kit',
        detail: '2 Black Ballpoint Pens, 2 Admit Card copies, Original Photo ID (Aadhaar/PAN/DL), 2 passport photos, transparent water bottle.',
        targetUnits: []
      },
      {
        id: 'd7-t4',
        timeBlock: 'Night 10:00 PM (24 Dec Morning)',
        title: 'Full 7–8 Hours Sleep & 15-Min Morning Formula Glance',
        detail: 'Fill OMR details calmly in the first 15 minutes; strictly follow the 3-Pass rule (+3/−1)!',
        targetUnits: []
      }
    ]
  }
];
