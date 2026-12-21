import { AudiobookChapter } from '../components/AudiobooksView';

export const MATH_AUDIOBOOKS: AudiobookChapter[] = [
  {
    id: 'AB-M1',
    unitId: 'M1',
    section: 'subject',
    titleHi: 'M1: वाणिज्य गणित — बैंकिंग, कराधान व ब्याज सूत्र',
    titleEn: 'M1: Commercial Math — Banking, Taxation & Interest Formulas',
    durationLabel: '3 min',
    scriptHi: [
      'इकाई 1: वाणिज्य गणित। UPESSC टीजीटी गणित में यहाँ से लगभग 5 प्रश्न आने की प्रबल संभावना है।',
      'पहला नियम औसत चाल का है। यदि दो बराबर दूरियाँ v1 और v2 चाल से तय की जाएं, तो औसत चाल 2 v1 v2 बटा v1 प्लस v2 होती है, न कि दोनों चालों का साधारण औसत।',
      'दूसरा नियम चक्रवृद्धि व साधारण ब्याज अंतर का है। 2 वर्ष का अंतर D2 बराबर P गुणा R बटा 100 का वर्ग होता है। 3 वर्ष और 2 वर्ष के अंतर का अनुपात D3 बटा D2 बराबर 3 प्लस R बटा 100 होता है।',
      'तीसरा नियम बैंकिंग व बट्टा का है। वास्तविक बट्टा यानी True Discount वर्तमान मूल्य पर लगता है, जबकि बैंकर्स बट्टा यानी Banker Discount अंकित मूल्य पर लगता है। दोनों का अंतर BG, TD पर मिलने वाले ब्याज के बराबर होता है। अंकित राशि A बराबर BD गुणा TD बटा BD माइनस TD होती है।',
      'आवर्ती जमा यानी RD खाते में कुल ब्याज बराबर P गुणा n ब्रैकेट n प्लस 1 बटा 24, गुणा दर बटा 100 होता है।',
      'कराधान यानी Income Tax में सबसे बड़ा जाल यह है कि 4 प्रतिशत स्वास्थ्य एवं शिक्षा उपकर हमेशा आयकर पर लगता है, न कि कुल आय पर।'
    ],
    scriptEn: [
      'Unit 1: Commercial Mathematics. Expect around 5 direct questions from this unit in UPESSC TGT Maths.',
      'First key rule: Average speed over equal distances with speeds v1 and v2 is the harmonic mean, 2 v1 v2 divided by v1 plus v2, never the arithmetic average.',
      'Second rule: Difference between Compound Interest and Simple Interest for 2 years is P times R by 100 whole squared. The ratio of 3-year difference to 2-year difference equals 3 plus R by 100.',
      'Third rule on Banking and Discounts: True Discount is calculated on Present Worth, whereas Banker Discount is calculated on Face Value. Banker Gain equals BD minus TD, which is simple interest on True Discount. Face Value equals BD times TD divided by BD minus TD.',
      'For Recurring Deposit accounts, total simple interest equals P times n into n plus 1 by 24, times rate by 100.',
      'Taxation trap alert: The 4 percent Health and Education Cess is always calculated on the income tax amount, never on the gross or taxable income.'
    ]
  },
  {
    id: 'AB-M2',
    unitId: 'M2',
    section: 'subject',
    titleHi: 'M2: सांख्यिकी, जन्म-मृत्यु सांख्यिकी व फिशर सूचकांक',
    titleEn: 'M2: Statistics, Vital Statistics & Fisher Index Numbers',
    durationLabel: '3 min',
    scriptHi: [
      'इकाई 2: सांख्यिकी, जन्म-मृत्यु सांख्यिकी एवं सूचकांक। यह UPESSC के नए पैटर्न का सबसे स्कोरिंग अध्याय है जहाँ से 6 प्रश्न संभावित हैं।',
      'कार्ल पियर्सन का आनुभविक संबंध: बहुलक बराबर 3 गुना माध्यिका माइनस 2 गुना माध्य। दो धनात्मक संख्याओं में समांतर माध्य, गुणोत्तर माध्य से बड़ा या बराबर होता है, और गुणोत्तर माध्य का वर्ग बराबर AM गुणा HM।',
      'विक्षेपण की सभी मापें जैसे परास, चतुर्थक विचलन, माध्य विचलन और मानक विचलन मूल बिंदु के परिवर्तन यानी जोड़ने या घटाने से स्वतंत्र होती हैं। यदि y बराबर a x प्लस b हो, तो नया मानक विचलन मोड a गुना पुराना मानक विचलन होगा और प्रसरण a वर्ग गुना हो जाएगा।',
      'प्रथम n प्राकृत संख्याओं का प्रसरण n वर्ग माइनस 1 बटा 12 होता है। विचरण गुणांक यानी CV बराबर मानक विचलन बटा माध्य गुणा 100 प्रतिशत।',
      'सूचकांक में लास्पेयरे आधार वर्ष की मात्रा q0 लेता है और पाशे वर्तमान वर्ष की मात्रा q1 लेता है। फिशर का आदर्श सूचकांक इन दोनों का गुणोत्तर माध्य यानी अंडर रूट लास्पेयरे गुणा पाशे होता है। केवल फिशर सूचकांक ही समय और तत्व उत्क्रमणीयता दोनों परीक्षण पास करता है।',
      'जन्म-मृत्यु सांख्यिकी में अशोधित जन्म दर CBR बराबर जीवित जन्म बटा मध्य-वर्ष जनसंख्या गुणा 1000 होता है, जबकि शिशु मृत्यु दर IMR में हर में जीवित जन्म आते हैं।'
    ],
    scriptEn: [
      'Unit 2: Statistics, Vital Statistics, and Index Numbers. Expect around 6 high-scoring questions here.',
      'Karl Pearson empirical relation: Mode equals 3 Median minus 2 Mean. Always remember AM is greater than or equal to GM, which is greater than or equal to HM.',
      'All measures of dispersion, including range, quartile deviation, mean deviation, and standard deviation, are independent of change of origin. For y equals a x plus b, new standard deviation is absolute value of a times old standard deviation, and variance scales by a squared.',
      'Variance of the first n natural numbers is n squared minus 1 divided by 12. Coefficient of variation equals sigma over mean times 100 percent.',
      'In Index Numbers, Laspeyres uses base year quantity q0, while Paasche uses current year quantity q1. Fisher Ideal Index is the geometric mean, square root of Laspeyres times Paasche. Only Fisher satisfies both Time Reversal and Factor Reversal Tests.',
      'In Vital Statistics, Crude Birth Rate is live births divided by mid-year population times 1000, whereas Infant Mortality Rate divides infant deaths by live births times 1000.'
    ]
  },
  {
    id: 'AB-M3',
    unitId: 'M3',
    section: 'subject',
    titleHi: 'M3: बीजगणित, आव्यूह, आइगेन मान व समीकरण सिद्धांत',
    titleEn: 'M3: Algebra, Matrices, Eigenvalues & Theory of Equations',
    durationLabel: '4 min',
    scriptHi: [
      'इकाई 3: बीजगणित, आव्यूह और सारणिक। यह सबसे बड़ा खंड है जिससे 14 प्रश्न यानी 42 अंक आने का अनुमान है।',
      'कोटि n के वर्ग आव्यूह A के लिए: k A का सारणिक बराबर k की घात n गुणा A का सारणिक। adj A का सारणिक बराबर A के सारणिक की घात n माइनस 1। दो बार adj लगाने पर घात n माइनस 1 का वर्ग हो जाती है।',
      'विषम कोटि के विषम-सममित आव्यूह का सारणिक सदैव शून्य होता है। लांबिक आव्यूह के सारणिक का मान प्लस या माइनस 1 होता है।',
      'आइगेन मानों का योग आव्यूह के ट्रेस के बराबर और गुणनफल सारणिक के बराबर होता है। केली-हैमिल्टन प्रमेय के अनुसार प्रत्येक वर्ग आव्यूह अपने स्वयं के अभिलाक्षणिक समीकरण को संतुष्ट करता है।',
      'समीकरण सिद्धांत में डेसकार्टेस का चिह्न नियम: धनात्मक मूलों की अधिकतम संख्या f x के चिह्न परिवर्तनों से अधिक नहीं होती, और ऋणात्मक मूल f माइनस x से मिलते हैं। न्यूनतम काल्पनिक मूल डिग्री माइनस p प्लस q होते हैं।',
      'अव्यवस्था यानी Derangement के मानक मान याद रखें: D2 बराबर 1, D3 बराबर 2, D4 बराबर 9, और D5 बराबर 44। अनंत श्रेणियों में समेशन n स्क्वेयर बटा n फैक्टोरियल का मान 2 e होता है, तथा 1 बटा 1 गुणा 2 प्लस 1 बटा 3 गुणा 4 इत्यादि का योग log 2 होता है।'
    ],
    scriptEn: [
      'Unit 3: Algebra, Matrices, Determinants, and Theory of Equations. This is the single largest unit with roughly 14 questions worth 42 marks.',
      'For an n by n square matrix A: determinant of kA equals k to the power n times determinant of A. Determinant of adjoint A equals det A to the power n minus 1. Nested adjoint gives power n minus 1 whole squared.',
      'The determinant of an odd-order skew-symmetric matrix is always zero. An orthogonal matrix always has determinant plus or minus 1.',
      'Sum of eigenvalues equals the trace of the matrix, and product of eigenvalues equals the determinant. By Cayley-Hamilton theorem, every square matrix satisfies its own characteristic equation.',
      'By Descartes Rule of Signs, maximum positive real roots come from sign changes in f of x, and negative roots from f of minus x. Minimum imaginary roots equal degree minus p plus q.',
      'Memorize key derangement values: D2 is 1, D3 is 2, D4 is 9, and D5 is 44. For infinite series, sum of n squared over n factorial equals 2e, and alternating harmonic series equals natural log of 2.'
    ]
  },
  {
    id: 'AB-M4',
    unitId: 'M4',
    section: 'subject',
    titleHi: 'M4: समुच्चय, फलन एवं समूह सिद्धांत (Group Theory)',
    titleEn: 'M4: Sets, Functions & Group Theory',
    durationLabel: '3 min',
    scriptHi: [
      'इकाई 4: समुच्चय, फलन और समूह सिद्धांत। यहाँ से लगभग 7 प्रश्न आते हैं।',
      'यदि समुच्चय A में m और B में n अवयव हों, तो कुल संबंध 2 की घात m n, कुल फलन n की घात m, और यदि B में केवल 2 अवयव हों तो आच्छादक फलनों की संख्या 2 की घात m माइनस 2 होती है।',
      'समूह सिद्धांत में कोटि 1 से 5 तक के सभी समूह सदैव आबेली होते हैं। सबसे छोटा गैर-आबेली समूह S3 है जिसकी कोटि 6 होती है। अभाज्य कोटि p और p वर्ग कोटि के सभी समूह आबेली होते हैं।',
      'कोटि n के चक्रीय समूह के जनकों की संख्या ऑयलर टोटिएंट फलन phi n होती है। योज्य समूह Z n में किसी अवयव a की कोटि n बटा gcd a और n होती है।',
      'नेगेटिव मार्किंग जाल: लैग्रांज प्रमेय का विलोम असत्य है, जिसका सबसे प्रसिद्ध उदाहरण कोटि 12 का एकांतर समूह A4 है जिसमें कोटि 6 का कोई उपसमूह नहीं होता।',
      'अंतिम नियम: क्रमविनिमेय वलय Z n एक क्षेत्र यानी Field तभी बनता है जब n एक अभाज्य संख्या हो।'
    ],
    scriptEn: [
      'Unit 4: Sets, Relations, Functions, and Group Theory. Expect around 7 questions.',
      'If set A has m elements and B has n elements, total relations equal 2 to the power mn, total functions equal n to the power m, and onto functions when n equals 2 are 2 to the power m minus 2.',
      'Every group of order up to 5 is Abelian. The smallest non-Abelian group is S3 of order 6. Every group of prime order p or order p squared is Abelian.',
      'Number of generators of a cyclic group of order n is Euler phi of n. In additive group Z n, the order of element a is n divided by gcd of a and n.',
      'Negative marking trap: The converse of Lagrange theorem fails in the alternating group A4 of order 12, which has no subgroup of order 6.',
      'Also remember: Commutative ring Z n is a Field if and only if n is a prime number.'
    ]
  },
  {
    id: 'AB-M5',
    unitId: 'M5',
    section: 'subject',
    titleHi: 'M5: वास्तविक विश्लेषण एवं प्रायिकता',
    titleEn: 'M5: Real Analysis & Probability',
    durationLabel: '3 min',
    scriptHi: [
      'इकाई 5: वास्तविक विश्लेषण एवं प्रायिकता से लगभग 8 प्रश्न आने की संभावना है।',
      'गणनीयता में प्राकृत संख्याएं N, पूर्णांक Z और परिमेय संख्याएं Q गणनीय हैं, जबकि वास्तविक संख्याएं R, अपरिमेय संख्याएं और कोई भी खुला अंतराल a से b अगणनीय होते हैं।',
      'अभिसरण में p-श्रेणी 1 बटा n की घात p, p बड़ा है 1 पर अभिसारी और p छोटा या बराबर 1 पर अपसारी होती है। हार्मोनिक श्रेणी 1 बटा n में n-वां पद शून्य पर जाने के बावजूद वह अपसारी है। एकांतर श्रेणी सशर्त अभिसारी हो सकती है।',
      'रोले की प्रमेय में c हमेशा खुले अंतराल a से b के भीतर होना चाहिए, सीमा बिंदु मान्य नहीं होते।',
      'प्रायिकता में द्विपद बंटन का माध्य n p और प्रसरण n p q होता है, इसलिए माध्य सदैव प्रसरण से बड़ा होता है। जबकि पॉइसन बंटन में माध्य और प्रसरण बराबर होते हैं। स्वतंत्र घटनाओं में P A यूनियन B बराबर 1 माइनस P A डैश गुणा P B डैश।'
    ],
    scriptEn: [
      'Unit 5: Real Analysis and Probability, carrying roughly 8 questions.',
      'Sets N, Z, and Q are countably infinite, whereas R, irrationals, and any non-empty open interval are uncountable.',
      'For p-series 1 over n to the power p, it converges for p greater than 1 and diverges for p less than or equal to 1. The harmonic series 1 over n diverges even though its nth term goes to zero. Alternating series like minus 1 to the n over root n are conditionally convergent.',
      'In Rolle theorem and Lagrange Mean Value theorem, the point c must strictly lie in the open interval a to b, never on the boundary.',
      'In Binomial distribution, mean is np and variance is npq, so mean is always strictly greater than variance. In Poisson distribution, mean equals variance.'
    ]
  },
  {
    id: 'AB-M6',
    unitId: 'M6',
    section: 'subject',
    titleHi: 'M6: त्रिकोणमिति, अतिपरवलयिक फलन व सम्मिश्र संख्याएँ',
    titleEn: 'M6: Trigonometry, Hyperbolic Functions & Complex Numbers',
    durationLabel: '3 min',
    scriptHi: [
      'इकाई 6: त्रिकोणमिति और सम्मिश्र संख्याएं, अनुमानित 8 प्रश्न।',
      'इकाई के घनमूलों में 1 प्लस ओमेगा प्लस ओमेगा स्क्वेयर बराबर 0 और ओमेगा क्यूब बराबर 1 होता है।',
      'मुख्य कोणांक हमेशा माइनस पाई से पाई के बीच रहता है। तीसरे चतुर्थांश में कोणांक माइनस ब्रैकेट पाई माइनस अल्फा होता है। i की घात i का मुख्य मान e की घात माइनस पाई बटा 2 होता है जो शुद्ध वास्तविक संख्या है।',
      'अतिपरवलयिक फलन में cosh स्क्वेयर x माइनस sinh स्क्वेयर x बराबर 1 होता है, और sin i x बराबर i sinh x तथा cos i x बराबर cosh x।',
      'ग्रेगरी श्रेणी से 1 माइनस 1 बटा 3 प्लस 1 बटा 5 माइनस 1 बटा 7 बराबर पाई बटा 4। और यदि त्रिभुज की भुजाएँ 13, 14, 15 हों तो क्षेत्रफल 84, अर्धपरिमाप 21 और अंतःत्रिज्या r बराबर 4 होती है।'
    ],
    scriptEn: [
      'Unit 6: Trigonometry and Complex Numbers, roughly 8 questions.',
      'For cube roots of unity, 1 plus omega plus omega squared equals 0 and omega cubed equals 1.',
      'Principal argument lies strictly in minus pi to pi. In the third quadrant, use minus of pi minus alpha. Principal value of i to the power i is e to the power minus pi by 2, which is purely real.',
      'In hyperbolic functions, cosh squared x minus sinh squared x equals 1. Also sin of ix equals i sinh x, and cos of ix equals cosh x.',
      'By Gregory series, 1 minus 1/3 plus 1/5 minus 1/7 equals pi by 4. For a triangle with sides 13, 14, 15, area is 84, semiperimeter is 21, and inradius r equals 4.'
    ]
  },
  {
    id: 'AB-M7',
    unitId: 'M7',
    section: 'subject',
    titleHi: 'M7: 2D निर्देशांक ज्यामिति — रेखा-युग्म, वृत्त व शांकव',
    titleEn: 'M7: 2D Coordinate Geometry — Lines, Circles & Conics',
    durationLabel: '3 min',
    scriptHi: [
      'इकाई 7: 2D निर्देशांक ज्यामिति से लगभग 11 प्रश्न यानी 33 अंक संभावित हैं।',
      'व्यापक द्विघात समीकरण में पहले डेल्टा जांचें। यदि डेल्टा बराबर 0 है तो वह रेखा-युग्म है, जहाँ a प्लस b बराबर 0 पर लम्बवत और h वर्ग बराबर a b पर समांतर रेखाएं होती हैं। यदि डेल्टा शून्य न हो, तो h वर्ग बराबर ab पर परवलय, छोटा होने पर दीर्घवृत्त, बड़ा होने पर अतिपरवलय और a प्लस b बराबर 0 पर समकोणीय अतिपरवलय।',
      'दो वृत्त लम्बकोणीय होंगे यदि 2 g1 g2 प्लस 2 f1 f2 बराबर c1 प्लस c2। बाह्य स्पर्श पर 3 उभयनिष्ठ स्पर्श रेखाएं बनती हैं।',
      'परवलय y स्क्वेयर बराबर 4ax की नाभीय जीवा के सिरों पर t1 गुणा t2 बराबर माइनस 1 होता है।',
      'दीर्घवृत्त का नियामक वृत्त x वर्ग प्लस y वर्ग बराबर a वर्ग प्लस b वर्ग, तथा अतिपरवलय व संयुग्मी अतिपरवलय में 1 बटा e1 वर्ग प्लस 1 बटा e2 वर्ग बराबर 1। आयताकार अतिपरवलय की उत्केन्द्रता अंडर रूट 2 होती है।'
    ],
    scriptEn: [
      'Unit 7: 2D Coordinate Geometry, carrying around 11 questions and 33 marks.',
      'Always check Delta first in the general second-degree equation. If Delta is zero, it is a pair of straight lines: perpendicular if a plus b is zero, parallel if h squared equals ab. If Delta is non-zero, h squared equal to, less than, or greater than ab gives parabola, ellipse, and hyperbola respectively.',
      'Two circles are orthogonal if 2 g1 g2 plus 2 f1 f2 equals c1 plus c2. When two circles touch externally, there are exactly 3 common tangents.',
      'For a focal chord of a parabola, the parameters satisfy t1 times t2 equals minus 1.',
      'Director circle of an ellipse is x squared plus y squared equals a squared plus b squared. For a hyperbola and its conjugate, 1 over e1 squared plus 1 over e2 squared equals 1. Rectangular hyperbola always has eccentricity root 2.'
    ]
  },
  {
    id: 'AB-M8',
    unitId: 'M8',
    section: 'subject',
    titleHi: 'M8: 3D ज्यामिति — समतल, गोला, शंकु एवं बेलन',
    titleEn: 'M8: 3D Geometry — Planes, Spheres, Cones & Cylinders',
    durationLabel: '3 min',
    scriptHi: [
      'इकाई 8: 3D ज्यामिति से लगभग 7 प्रश्न यानी 21 अंक पूछे जाते हैं।',
      'यदि कोई रेखा घन के चारों विकर्णों से अल्फा, बीटा, गामा, डेल्टा कोण बनाए, तो उनके cos वर्गों का योग 4 बटा 3 और sin वर्गों का योग 8 बटा 3 होता है।',
      'समांतर समतलों के बीच की दूरी निकालते समय x, y, z के गुणांक समान बनाना आवश्यक है। इसी प्रकार गोले की त्रिज्या निकालने से पहले x वर्ग, y वर्ग और z वर्ग के गुणांक 1 बनाएं।',
      'गोले व समतल के प्रतिच्छेदन से बने वृत्त की त्रिज्या अंडर रूट बड़ा R वर्ग माइनस p वर्ग होती है। दो गोलों की लम्बकोणीयता शर्त 2 u1 u2 प्लस 2 v1 v2 प्लस 2 w1 w2 बराबर d1 प्लस d2।',
      'मूल बिंदु शीर्ष वाले शंकु का समीकरण द्वितीय घात का समघातीय समीकरण होता है। तीन परस्पर लम्ब जनक होने का प्रतिबंध a प्लस b प्लस c बराबर 0 है, जो परीक्षा में सबसे अधिक आता है।'
    ],
    scriptEn: [
      'Unit 8: 3D Coordinate Geometry, carrying around 7 questions.',
      'If a line makes angles alpha, beta, gamma, delta with the four diagonals of a cube, sum of cosines squared is 4 by 3, and sum of sines squared is 8 by 3.',
      'Before finding distance between parallel planes, ensure x, y, z coefficients match. Similarly, before finding sphere radius, divide so coefficients of x squared, y squared, z squared are 1.',
      'Radius of the circle formed by intersecting a sphere of radius R and a plane at distance p is square root of R squared minus p squared.',
      'A cone with vertex at the origin is a homogeneous second-degree equation. The condition for three mutually perpendicular generators is simply a plus b plus c equals zero.'
    ]
  },
  {
    id: 'AB-M9',
    unitId: 'M9',
    section: 'subject',
    titleHi: 'M9: अवकल कलन — सीमा, लिब्नित्ज़, ऑयलर, अनन्तस्पर्शी व वक्रता',
    titleEn: 'M9: Differential Calculus — Limits, Euler, Asymptotes & Curvature',
    durationLabel: '3 min',
    scriptHi: [
      'इकाई 9: अवकल कलन से लगभग 8 प्रश्न संभावित हैं।',
      '1 की घात अनंत वाली सीमा में सीधे e की घात lim g x ब्रैकेट f x माइनस 1 सूत्र लगाएं। x बटा x के संदर्भ में सीमा x टेंड्स टू 0 tan x माइनस sin x बटा x क्यूब का मान 1 बटा 2 होता है।',
      'मापांक फलन सर्वत्र संतत होता है पर जहाँ अंदर शून्य हो वहाँ अवकलनीय नहीं होता।',
      'ऑयलर समघातीय प्रमेय में यदि बाहर sin inverse, tan inverse या log हो, तो संशोधित सूत्र x u_x प्लस y u_y बराबर n f u बटा f डैश u प्रयोग करें।',
      'वक्र x वर्ग y वर्ग बराबर a वर्ग ब्रैकेट x वर्ग प्लस y वर्ग की चार अनन्तस्पर्शियां x बराबर प्लस-माइनस a तथा y बराबर प्लस-माइनस a होती हैं। कैटेनरी के शीर्ष पर वक्रता त्रिज्या c तथा परवलय के शीर्ष पर 2a होती है। x की घात 1 बटा x का अधिकतम मान x बराबर e पर मिलता है।'
    ],
    scriptEn: [
      'Unit 9: Differential Calculus, roughly 8 questions.',
      'For 1 to the power infinity limits, apply exp of limit g x times f x minus 1. Remember limit as x approaches 0 of tan x minus sin x over x cubed equals 1 by 2.',
      'Modulus functions are everywhere continuous, but not differentiable where the inside linear term becomes zero.',
      'For Euler homogeneous theorem, if an inverse trig or log function wraps the expression, use modified Euler formula: n times f of u divided by f prime of u.',
      'Asymptotes of x squared y squared equals a squared times x squared plus y squared are x equals plus-minus a and y equals plus-minus a. Radius of curvature at vertex of catenary is c. Function x to the power 1 over x attains its maximum at x equals e.'
    ]
  },
  {
    id: 'AB-M10',
    unitId: 'M10',
    section: 'subject',
    titleHi: 'M10: समाकलन कलन, बीटा-गामा व अवकल समीकरण',
    titleEn: 'M10: Integral Calculus, Beta-Gamma & Differential Equations',
    durationLabel: '3 min',
    scriptHi: [
      'इकाई 10: समाकलन कलन एवं अवकल समीकरण से 8 प्रश्न संभावित हैं।',
      'किंग प्रॉपर्टी से 0 से पाई बटा 2 सममित भिन्नात्मक समाकलनों का उत्तर सदैव पाई बटा 4 आता है, और 0 से पाई x sin x बटा 1 प्लस cos स्क्वेयर x का मान पाई वर्ग बटा 4 होता है।',
      'वालिस सूत्र में यदि sin और cos दोनों की घात सम हो, तो पाई बटा 2 से गुणा करना न भूलें। गामा 1 बटा 2 का मान अंडर रूट पाई, तथा गामा n गामा 1 माइनस n बराबर पाई बटा sin n पाई होता है।',
      'दो परवलयों y वर्ग बराबर 4ax और x वर्ग बराबर 4by के बीच क्षेत्रफल 16 a b बटा 3 होता है।',
      'अवकल समीकरण में यदि dy/dx किसी sin, log या e के अंदर हो, तो कोटि तो मिलती है पर घात परिभाषित नहीं होती। क्लेरो समीकरण y बराबर p x प्लस अंडर रूट 1 प्लस p वर्ग का विचित्र हल x वर्ग प्लस y वर्ग बराबर 1 होता है।'
    ],
    scriptEn: [
      'Unit 10: Integral Calculus and Differential Equations, carrying around 8 questions.',
      'Using King Property, symmetric integrals from 0 to pi by 2 evaluate to pi by 4, and integral from 0 to pi of x sin x over 1 plus cos squared x equals pi squared by 4.',
      'In Wallis formula, multiply by pi by 2 only when both powers m and n are even. Gamma 1/2 equals root pi, and Gamma n times Gamma 1 minus n equals pi over sin n pi.',
      'Area bounded between two parabolas y squared equals 4ax and x squared equals 4by is 16 ab divided by 3.',
      'If dy/dx appears inside sin, log, or exponential, the degree of the differential equation is not defined. The singular solution of Clairaut equation y equals px plus root 1 plus p squared is the unit circle x squared plus y squared equals 1.'
    ]
  },
  {
    id: 'AB-M11',
    unitId: 'M11',
    section: 'subject',
    titleHi: 'M11: सदिश विश्लेषण — दिक-अवकलज, अपसरण व कर्ल',
    titleEn: 'M11: Vector Analysis — Gradient, Divergence & Curl',
    durationLabel: '2 min',
    scriptHi: [
      'इकाई 11: सदिश विश्लेषण से 4 प्रश्न संभावित हैं।',
      'दिक-अवकलज निकालते समय दिशा सदिश के परिमाण से भाग देकर इकाई सदिश बनाना अनिवार्य है।',
      'सदिश क्षेत्र परिनालिकीय यानी Solenoidal तब होता है जब अपसरण यानी div F शून्य हो, और अघूर्णी यानी Irrotational तब होता है जब कर्ल F शून्य हो।',
      'त्रिक गुणन में क्रॉस युग्म का अदिश त्रिक गुणन मूल त्रिक गुणन का वर्ग होता है, तथा योग युग्म 2 गुना होता है। गॉस अपसरण प्रमेय से बंद पृष्ठ पर r डॉट n कैप का समाकलन 3 गुना आयतन V होता है।'
    ],
    scriptEn: [
      'Unit 11: Vector Analysis, roughly 4 questions.',
      'When computing directional derivative, always divide the direction vector by its magnitude to make it a unit vector first.',
      'A vector field is solenoidal if divergence of F is zero, and irrotational if curl of F is zero.',
      'Scalar triple product of cross-pairs equals the square of original triple product, while sum-pairs equal twice the original. By Gauss divergence theorem, surface integral of r dot n-hat equals 3 times volume V.'
    ]
  },
  {
    id: 'AB-M12',
    unitId: 'M12',
    section: 'subject',
    titleHi: 'M12: स्थैतिकी एवं गतिकी — कैटेनरी, लामी व प्रक्षेप्य',
    titleEn: 'M12: Statics & Dynamics — Catenary, Lami & Projectiles',
    durationLabel: '2 min',
    scriptHi: [
      'इकाई 12: स्थैतिकी एवं गतिकी से 4 सूत्र-आधारित प्रश्न आते हैं।',
      'सामान्य कैटेनरी के पाँच मुख्य सूत्र याद रखें: y बराबर c cosh x बटा c, s बराबर c tan साई, y बराबर c sec साई, y वर्ग बराबर c वर्ग प्लस s वर्ग, तथा तनाव T बराबर w y बराबर T0 sec साई।',
      'गुरुत्व केंद्र आधार से: ठोस शंकु h बटा 4, खोखला शंकु h बटा 3, ठोस अर्धगोला 3a बटा 8, तथा खोखला अर्धगोला a बटा 2।',
      'प्रक्षेप्य गति में परास व अधिकतम ऊँचाई का संबंध R tan थीटा बराबर 4H है। उच्चतम बिंदु पर वेग व त्वरण के बीच 90 डिग्री का कोण होता है। समानकोणिक सर्पिल r बराबर a e की घात थीटा पर अचर कोणीय वेग होने पर त्रिज्य त्वरण शून्य होता है।'
    ],
    scriptEn: [
      'Unit 12: Statics and Dynamics, 4 formula-driven questions.',
      'Memorize the five common catenary relations: y equals c cosh x by c, s equals c tan psi, y equals c sec psi, y squared equals c squared plus s squared, and tension T equals T0 sec psi.',
      'Centre of gravity from the base: solid cone h by 4, hollow cone h by 3, solid hemisphere 3a by 8, hollow hemisphere a by 2.',
      'In projectile motion, R tan theta equals 4H, and at the highest point velocity is perpendicular to gravity at 90 degrees. On equiangular spiral r equals a e to the theta with constant angular velocity, radial acceleration is zero.'
    ]
  },
  {
    id: 'AB-GS1',
    unitId: 'GS1',
    section: 'gs',
    titleHi: 'GS-1: 2026 समसामयिकी, UP बजट, 14 रामसर स्थल व खेल पुरस्कार',
    titleEn: 'GS-1: 2026 Current Affairs, UP Budget, 14 Ramsar Sites & Sports',
    durationLabel: '3 min',
    scriptHi: [
      'सामान्य ज्ञान इकाई 1: 2026 समसामयिकी और उत्तर प्रदेश विशेष से 10 प्रश्न संभावित हैं।',
      'उत्तर प्रदेश बजट 2026-27 का कुल आकार 9 लाख 12 हजार 696 दशमलव 35 करोड़ रुपये है, जिसे 11 फरवरी 2026 को प्रस्तुत किया गया। इसमें शिक्षा को सर्वाधिक हिस्सा मिला और राजकोषीय घाटा 3 प्रतिशत रहा। केंद्रीय बजट 2026-27 में राजकोषीय घाटा GDP का 4.3 प्रतिशत लक्षित है।',
      'रामसर स्थल 2026 अपडेट: अब उत्तर प्रदेश में कुल 14 रामसर स्थल हैं। 15 अक्टूबर 2026 को सौज झील मैनपुरी 14वां स्थल बना, तथा सुरहा ताल बलिया भारत का 100वां रामसर स्थल घोषित हुआ।',
      'पद्म पुरस्कार 2026 में कुल 131 पुरस्कार मिले, जिनमें उत्तर प्रदेश से वायलिन वादक श्रीमती एन. राजम को पद्म विभूषण प्राप्त हुआ।',
      'नोबेल पुरस्कार 2026 में भौतिकी के लिए फ्रांसिस हाल्ज़ेन, रसायन के लिए हेनरी कागन व केंसो सोआई, तथा साहित्य के लिए ऐनी कार्सन को चुना गया।',
      'खेल 2026: 20वें एशियाई खेल नागोया में भारत 21 स्वर्ण सहित 85 पदकों के साथ चौथे स्थान पर रहा। T20 विश्व कप 2026 में भारत ने न्यूजीलैंड को 96 रन से हराकर खिताब जीता। इसरो ने लद्दाख में मिशन मित्र चलाया।'
    ],
    scriptEn: [
      'General Studies Unit 1: 2026 Current Affairs and UP Special, expecting 10 questions.',
      'Uttar Pradesh Budget 2026-27 presented on 11 February 2026 totals 9,12,696.35 crore rupees, with Education getting the highest share and fiscal deficit at 3.0 percent. Union Budget 2026-27 targets a 4.3 percent fiscal deficit.',
      'Ramsar Sites 2026 update: Uttar Pradesh now has 14 Ramsar sites. Sauj Jheel in Mainpuri became the 14th in October 2026, and Surha Tal in Ballia marked India’s 100th Ramsar site.',
      'In Padma Awards 2026, 131 awards were announced; violin maestro Smt. N. Rajam from Uttar Pradesh received the Padma Vibhushan.',
      'Nobel Prizes 2026: Francis Halzen won Physics, Henri Kagan and Kenso Soai won Chemistry, and Anne Carson won Literature.',
      'Sports 2026: India finished 4th at the 20th Asian Games in Nagoya with 85 medals including 21 Gold. India defeated New Zealand by 96 runs to win the T20 World Cup 2026. ISRO ran analog Mission MITRA in Ladakh.'
    ]
  },
  {
    id: 'AB-GS2',
    unitId: 'GS2',
    section: 'gs',
    titleHi: 'GS-2: 1857 क्रांति, संविधान, शिक्षा कानून व UP भूगोल',
    titleEn: 'GS-2: 1857 Revolt, Constitution, Education Law & UP Geography',
    durationLabel: '3 min',
    scriptHi: [
      'सामान्य ज्ञान इकाई 2: इतिहास, संविधान, शिक्षा कानून और भूगोल से 11 प्रश्न संभावित हैं।',
      '86वें संविधान संशोधन 2002 से अनुच्छेद 21A में 6 से 14 वर्ष शिक्षा का मौलिक अधिकार, अनुच्छेद 45 में 0 से 6 वर्ष देखभाल, और अनुच्छेद 51A k में 11वां मौलिक कर्तव्य जोड़ा गया। RTE अधिनियम 2009, 1 अप्रैल 2010 से लागू हुआ।',
      'NEP 2020 में 5 प्लस 3 प्लस 3 प्लस 4 ढांचा और राष्ट्रीय मूल्यांकन केंद्र PARAKH स्थापित किया गया। शिक्षा को 42वें संशोधन 1976 द्वारा समवर्ती सूची में रखा गया।',
      '1857 क्रांति में लखनऊ का नेतृत्व बेगम हज़रत महल, कानपुर का नाना साहेब और बरेली का खान बहादुर खान ने किया। 1916 लखनऊ अधिवेशन के अध्यक्ष अंबिका चरण मजूमदार और 1925 कानपुर अधिवेशन की अध्यक्ष सरोजिनी नायडू थीं।',
      'UP जनगणना 2011: साक्षरता 67.7 प्रतिशत, लिंगानुपात 912 (सर्वाधिक जौनपुर 1024), जनघनत्व 829। गंगा बिजनौर से प्रवेश कर बलिया से निकलती है, और सोनभद्र 4 राज्यों को छूता है।'
    ],
    scriptEn: [
      'General Studies Unit 2: History, Constitution, Education Laws, and Geography, expecting 11 questions.',
      'The 86th Constitutional Amendment 2002 added Article 21A for free compulsory education aged 6 to 14, updated Article 45 for ages 0 to 6, and added the 11th Fundamental Duty under 51A k. The RTE Act 2009 took effect on 1 April 2010.',
      'NEP 2020 introduced the 5 plus 3 plus 3 plus 4 structure and assessment center PARAKH. Education was moved to the Concurrent List by the 42nd Amendment in 1976.',
      'In the 1857 Revolt, Begum Hazrat Mahal led Lucknow, Nana Saheb led Kanpur, and Khan Bahadur Khan led Bareilly. Ambika Charan Mazumdar presided over the 1916 Lucknow Congress session.',
      'UP Census 2011 key facts: literacy 67.7 percent, sex ratio 912 with Jaunpur highest at 1024, population density 829. The Ganga enters at Bijnor and exits at Ballia, while Sonbhadra borders 4 states.'
    ]
  },
  {
    id: 'AB-GS3',
    unitId: 'GS3',
    section: 'gs',
    titleHi: 'GS-3: विज्ञान, विटामिन, पर्यावरण प्रोटोकॉल व शैक्षिक ICT',
    titleEn: 'GS-3: Science, Vitamins, Environment Protocols & EdTech ICT',
    durationLabel: '3 min',
    scriptHi: [
      'सामान्य ज्ञान इकाई 3: सामान्य विज्ञान, पर्यावरण और ICT से 9 प्रश्न संभावित हैं।',
      'विटामिन B12 सायनोकोबालामीन में कोबाल्ट धातु होती है। विटामिन K की कमी से रक्त का थक्का नहीं जमता। सर्वदाता रक्त समूह O नेगेटिव और सर्वग्राही AB पॉजिटिव है।',
      'इंसुलिन हार्मोन अग्न्याशय की बीटा कोशिकाओं से स्रावित होता है। पारिस्थितिकी तंत्र में ऊर्जा का पिरामिड सदैव सीधा होता है।',
      'मॉन्ट्रियल प्रोटोकॉल 1987 का संबंध ओजोन परत संरक्षण से है, जबकि क्योटो प्रोटोकॉल 1997 ग्रीनहाउस गैसों के नियंत्रण से जुड़ा है।',
      'कंप्यूटर व ICT में RAM अस्थायी यानी Volatile मेमोरी है, जबकि ROM और EEPROM स्थायी हैं। स्टार टोपोलॉजी में एक केबल खराब होने पर पूरा नेटवर्क बंद नहीं होता।',
      'SWAYAM का अर्थ Study Webs of Active-Learning for Young Aspiring Minds है, और DIKSHA का अर्थ Digital Infrastructure for Knowledge Sharing है। HTTPS पोर्ट 443 पर सुरक्षित संचार करता है।'
    ],
    scriptEn: [
      'General Studies Unit 3: General Science, Environment, and ICT, expecting 9 questions.',
      'Vitamin B12 cyanocobalamin contains cobalt. Vitamin K deficiency prevents blood clotting. O negative is the universal blood donor and AB positive is the universal recipient.',
      'Insulin is secreted by beta cells of the pancreas. The ecological pyramid of energy is always upright.',
      'The 1987 Montreal Protocol protects the ozone layer from CFCs, whereas the 1997 Kyoto Protocol targets greenhouse gas reductions.',
      'In ICT, RAM is volatile memory, while ROM and EEPROM are non-volatile. In Star topology, a single cable failure does not bring down the entire network.',
      'SWAYAM stands for Study Webs of Active-Learning for Young Aspiring Minds, and DIKSHA stands for Digital Infrastructure for Knowledge Sharing. HTTPS secures web traffic on port 443.'
    ]
  }
];
