import { StudyModule } from './types';

export const MATH_MODULES_PART2: StudyModule[] = [
  {
    id: 'M7',
    section: 'math',
    titleHi: 'M7: द्विविमीय निर्देशांक ज्यामिति (2D Geometry — रेखा-युग्म, वृत्त एवं शांकव)',
    predictedQuestions: 11,
    marksShare: 33,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: '90 में से 11 प्रश्न सीधे 2D ज्यामिति से आएंगे! समिति के टॉप-5 पसंदीदा प्रश्न: (1) व्यापक द्विघात समीकरण से शांकव/रेखा-युग्म पहचान (Δ, h²−ab), (2) दो वृत्तों की लम्बकोणीयता व मूलाक्ष, (3) परवलय की नाभीय जीवा व स्पर्श रेखा, (4) दीर्घवृत्त/अतिपरवलय की उत्केन्द्रता व नियामक वृत्त, तथा (5) शांकव का ध्रुवीय समीकरण (l/r = 1 + e cos θ)।',
    overview: 'द्विविमीय निर्देशांक ज्यामिति (2D Coordinate Geometry) गति और सटीकता दोनों की परीक्षा लेती है। इसमें सरल रेखा, रेखा-युग्म (Pair of Straight Lines), वृत्त व वृत्त-निकाय, परवलय, दीर्घवृत्त, अतिपरवलय, स्पर्श रेखा, अभिलम्ब, ध्रुवी (Pole-Polar) और ध्रुवीय शांकव सम्मिलित हैं।',
    concepts: [
      {
        heading: '1. व्यापक द्वितीय घात समीकरण व रेखा-युग्म (Pair of Straight Lines)',
        body: 'समीकरण $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ का विविक्तकर $\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$ कहलाता है। यदि $\\Delta = 0$, तो यह रेखा-युग्म निरूपित करता है; यदि $\\Delta \\ne 0$, तो यह एक शांकव (Conic Section) निरूपित करता है। दोनों रेखाओं का प्रतिच्छेद बिंदु निकालने के लिए $f_x = 0$ और $f_y = 0$ आंशिक अवकलन करके हल करना सबसे तेज विधि है!',
        formulas: [
          '\\Delta = 0 \\implies \\text{रेखा-युग्म}; \\quad \\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}',
          'a + b = 0 \\implies \\text{परस्पर लम्बवत् रेखाएं}; \\quad h^2 = ab \\implies \\text{समांतर रेखाएं}',
          '\\Delta \\ne 0: \\; h^2 = ab \\; (\\text{परवलय}), \\; h^2 < ab \\; (\\text{दीर्घवृत्त}), \\; h^2 > ab \\; (\\text{अतिपरवलय}), \\; a+b=0 \\; (\\text{समकोणीय अतिपरवलय})',
          '\\text{मूल बिंदु से प्रतिच्छेद बिंदु की रेखाओं के बीच } \\Delta \\text{ कोण समद्विभाजक: } \\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}'
        ]
      },
      {
        heading: '2. वृत्त एवं वृत्तों का निकाय (Circles & Orthogonality)',
        body: 'दो वृत्त $x^2+y^2+2g_1x+2f_1y+c_1=0$ और $x^2+y^2+2g_2x+2f_2y+c_2=0$ परस्पर लम्बकोणीय (Orthogonal) कहलाते हैं यदि उनके प्रतिच्छेद बिंदुओं पर स्पर्श रेखाएं $90^\\circ$ का कोण बनाएं। दो वृत्तों की उभयनिष्ठ जीवा या मूलाक्ष (Radical Axis) $S_1 - S_2 = 0$ होता है। तीन वृत्तों के मूलाक्ष जिस बिंदु पर मिलते हैं उसे मूलाक्ष केंद्र (Radical Center) कहते हैं।',
        formulas: [
          '\\text{लम्बकोणीय वृत्त प्रतिबंध: } 2g_1 g_2 + 2f_1 f_2 = c_1 + c_2',
          '\\text{बाह्य स्पर्श: } C_1 C_2 = r_1 + r_2 \\; (3 \\text{ उभयनिष्ठ स्पर्श}); \\quad \\text{अंतः स्पर्श: } C_1 C_2 = |r_1 - r_2| \\; (1 \\text{ स्पर्श})',
          '\\text{नियामक वृत्त (Director Circle) of } x^2+y^2=a^2 \\text{ है: } x^2+y^2 = 2a^2'
        ]
      },
      {
        heading: '3. परवलय, दीर्घवृत्त एवं अतिपरवलय के मानक शॉर्टकट',
        body: 'शांकवों में उत्केन्द्रता $e$, नाभिलम्ब (Latus Rectum), स्पर्श रेखा की शर्त ($c$), नियामक वृत्त (जहाँ से लंबवत स्पर्श रेखाएं खींची जाती हैं) तथा आयताकार अतिपरवलय की उत्केन्द्रता $\\sqrt{2}$ बार-बार पूछे जाते हैं। यदि किसी अतिपरवलय और उसके संयुग्मी अतिपरवलय की उत्केन्द्रताएं $e_1, e_2$ हों तो $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$ होता है।',
        formulas: [
          '\\text{स्पर्शता शर्त } y=mx+c: \\; \\text{परवलय } c=\\frac{a}{m}, \\; \\text{दीर्घवृत्त } c^2=a^2m^2+b^2, \\; \\text{अतिपरवलय } c^2=a^2m^2-b^2',
          '\\text{नियामक वृत्त: परवलय हेतु } x+a=0 \\; (\\text{नियता}), \\; \\text{दीर्घवृत्त } x^2+y^2=a^2+b^2, \\; \\text{अतिपरवलय } x^2+y^2=a^2-b^2',
          '\\text{नाभीय जीवा } (t_1, t_2) \\text{ परवलय } y^2=4ax \\text{ में: } t_1 t_2 = -1; \\quad \\text{अर्धनाभीय खंडों का HM } = 2a',
          '\\text{ध्रुवीय शांकव } \\frac{l}{r} = 1 + e\\cos\\theta: \\; e=0 \\;(\\text{वृत्त}), \\; e=1 \\;(\\text{परवलय}), \\; e<1 \\;(\\text{दीर्घवृत्त}), \\; e>1 \\;(\\text{अतिपरवलय})'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: समीकरण x² + y² + 2xy − 4 = 0 में a=1, b=1, h=1 है ⇒ h² = ab (अर्थात् 1 = 1), पर पहले Δ अवश्य जांच लें! यहाँ Δ = −4 + 0 = −4 ≠ 0 (या यदि x²+2xy+y²−4 = 0 ⇒ (x+y)² = 4 ⇒ x+y = ±2, दो समांतर रेखाएं जहाँ Δ = 0 है!)। इसलिए पहले Δ जांचना अनिवार्य है!',
      'Trap 2: अतिपरवलय x²/a² − y²/b² = 1 का नियामक वृत्त x²+y² = a² − b² तभी वास्तविक होता है जब a > b हो! यदि a < b (उदा: b=5, a=3) तो वास्तविक नियामक वृत्त विद्यमान नहीं होता।',
      'Trap 3: आयताकार अतिपरवलय (Rectangular Hyperbola) xy = c² की उत्केन्द्रता भी सदैव √2 होती है और दोनों अनन्तस्पर्शियों के बीच का कोण 90° होता है।'
    ],
    solvedExamples: [
      {
        question: 'समीकरण $2x^2 - 3xy - 2y^2 + 10x + 5y - 12 = 0$ (या $+12$? जाँचें) किस वक्र को निरूपित करता है? यदि $a+b$ देखें तो दोनों रेखाओं के बीच का कोण ज्ञात कीजिए।',
        solution: 'यहाँ $a = 2, h = -3/2, b = -2$। स्पष्ट है कि $a + b = 2 + (-2) = 0$।\nजब भी $a + b = 0$ हो, तो यदि $\\Delta = 0$ है तो **परस्पर लंबवत् रेखा-युग्म**, और यदि $\\Delta \\ne 0$ है तो **समकोणीय (आयताकार) अतिपरवलय** होगा! (यहाँ $g=5, f=5/2, c=-12$ रखने पर $\\Delta = 2(-2)(-12) + 2(5/2)(5)(-3/2) - 2(25/4) - (-2)(25) - (-12)(9/4) = 48 - 75/2 - 25/2 + 50 + 27 = 48 - 50 + 50 + 27 = 75 \\ne 0 \\implies$ समकोणीय अतिपरवलय; यदि $c$ को समायोजित करें ताकि $\\Delta = 0$ हो तो लंबवत रेखाएं)।',
        trick: 'Hinglish Trick: x² aur y² ke coefficients ka sum (a+b) zero dikhte hi option me do hi cheez dhoondho: Δ=0 ho toh Perpendicular Lines, Δ≠0 ho toh Rectangular Hyperbola!'
      },
      {
        question: 'यदि दो वृत्त $x^2+y^2+2kx+6y+1 = 0$ तथा $x^2+y^2+4x+2y+k = 0$ परस्पर लम्बकोणीय हों, तो $k$ का मान ज्ञात कीजिए।',
        solution: 'यहाँ $g_1 = k, f_1 = 3, c_1 = 1$ तथा $g_2 = 2, f_2 = 1, c_2 = k$।\nलम्बकोणीयता शर्त $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$ से:\n$$2(k)(2) + 2(3)(1) = 1 + k \\implies 4k + 6 = 1 + k \\implies 3k = -5 \\implies k = -\\frac{5}{3}$$',
        trick: 'Hinglish Trick: x, y ke coefficients ko half karke g, f nikalo; phir 2g₁g₂ + 2f₁f₂ = c₁ + c₂ laga do!'
      }
    ]
  },
  {
    id: 'M8',
    section: 'math',
    titleHi: 'M8: त्रिविमीय निर्देशांक ज्यामिति (3D Geometry — समतल, रेखा, गोला, शंकु एवं बेलन)',
    predictedQuestions: 7,
    marksShare: 21,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: 'UPESSC ने 3D ज्यामिति में विशेष रूप से "गोला, शंकु एवं बेलन" (Sphere, Cone and Cylinder) को पाठ्यक्रम में रेखांकित किया है। शंकु के परस्पर लम्ब जनक (a+b+c=0), दो समघातीय शंकु-तल शर्त, गोले की लम्बकोणीयता तथा समतल-गोला प्रतिच्छेदन से बने वृत्त की त्रिज्या हर वर्ष दोहराए जाते हैं।',
    overview: '3D ज्यामिति में दो भाग हैं: (1) सदिश/कार्तीय दिक्-कोज्या, समतल व विषम तलीय रेखाओं के बीच की न्यूनतम दूरी, तथा (2) ठोस विश्लेषणात्मक ज्यामिति — गोला (Sphere), शंकु (Cone) और लम्बवृत्तीय बेलन (Right Circular Cylinder)।',
    concepts: [
      {
        heading: '1. दिक्-कोज्या, समतल एवं विषम तलीय रेखाएँ (Skew Lines)',
        body: 'किसी रेखा की दिक्-कोज्याओं $l, m, n$ के लिए $l^2 + m^2 + n^2 = 1$ सदैव सत्य होता है। यदि घन के विकर्णों की बात हो तो 4 विकर्णों के बीच का कोण $\\cos^{-1}(1/3)$ होता है और कोई रेखा चारों विकर्णों से $\\alpha, \\beta, \\gamma, \\delta$ कोण बनाए तो $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta = \\frac{4}{3}$ आता है! दो विषम तलीय रेखाओं $\\mathbf{r} = \\mathbf{a}_1 + \\lambda \\mathbf{b}_1$ और $\\mathbf{r} = \\mathbf{a}_2 + \\mu \\mathbf{b}_2$ के बीच न्यूनतम दूरी सदिश त्रिक गुणन से निकाली जाती है।',
        formulas: [
          '\\text{घन के विकर्णों से } \\sum_{i=1}^4 \\cos^2\\alpha_i = \\frac{4}{3}, \\quad \\sum_{i=1}^4 \\sin^2\\alpha_i = \\frac{8}{3}',
          '\\text{न्यूनतम दूरी (Skew Lines)} = \\frac{|(\\mathbf{a}_2 - \\mathbf{a}_1) \\cdot (\\mathbf{b}_1 \\times \\mathbf{b}_2)|}{|\\mathbf{b}_1 \\times \\mathbf{b}_2|}',
          '\\text{समतल से बिंदु } (x_1, y_1, z_1) \\text{ की दूरी} = \\frac{|ax_1 + by_1 + cz_1 + d|}{\\sqrt{a^2 + b^2 + c^2}}'
        ]
      },
      {
        heading: '2. गोला (Sphere — केंद्र, त्रिज्या, समतल परिच्छेद व लम्बकोणीयता)',
        body: 'गोले का व्यापक समीकरण $x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + d = 0$ है, जिसका केंद्र $(-u, -v, -w)$ और त्रिज्या $\\sqrt{u^2+v^2+w^2-d}$ होती है। जब कोई समतल $P=0$ गोले को काटता है तो एक वृत्त बनता है जिसकी त्रिज्या $r = \\sqrt{R^2 - p^2}$ होती है ($p =$ केंद्र से समतल पर लंब की लंबाई)। यदि समतल गोले के केंद्र से गुज़रे ($p=0$), तो यह वृहत् वृत्त (Great Circle) बनाता है।',
        formulas: [
          '\\text{व्यास } (x_1, y_1, z_1) \\text{ से } (x_2, y_2, z_2) \\text{ वाले गोले का समीकरण: } (x-x_1)(x-x_2)+(y-y_1)(y-y_2)+(z-z_1)(z-z_2)=0',
          '\\text{दो गोलों की लम्बकोणीयता: } 2u_1 u_2 + 2v_1 v_2 + 2w_1 w_2 = d_1 + d_2',
          '\\text{वृत्त की त्रिज्या} = \\sqrt{R^2 - p^2}'
        ]
      },
      {
        heading: '3. शंकु (Cone) एवं लम्बवृत्तीय बेलन (Right Circular Cylinder)',
        body: 'मूल बिंदु $(0,0,0)$ पर शीर्ष वाले शंकु का समीकरण सदैव $x, y, z$ में द्वितीय घात का **समघातीय (Homogeneous)** समीकरण $ax^2 + by^2 + cz^2 + 2fyz + 2gzx + 2hxy = 0$ होता है। इस शंकु में तीन परस्पर लम्बवत् जनक (Mutually Perpendicular Generators) होने का प्रतिबंध $a + b + c = 0$ है! यदि शंकु को कोई समतल $lx + my + nz = 0$ दो लंबवत रेखाओं में काटे, तो $(b+c)l^2 + (c+a)m^2 + (a+b)n^2 - 2fmn - 2gnl - 2hlm = 0$ होता है। लम्बवृत्तीय बेलन की त्रिज्या $r$ और अक्ष $(x-x_1)/l = (y-y_1)/m = (z-z_1)/n$ हो तो दूरी सूत्र से समीकरण बनता है।',
        formulas: [
          '\\text{मूल बिंदु शीर्ष वाले शंकु के 3 परस्पर लम्ब जनक शर्त: } a + b + c = 0',
          '\\text{तीन निर्देशांक अक्षों से गुज़रने वाला द्वितीय घात शंकु: } fyz + gzx + hxy = 0',
          '\\text{अर्ध-शीर्ष कोण } \\theta \\text{ व अक्ष } z \\text{-अक्ष वाले लम्बवृत्तीय शंकु: } x^2 + y^2 = z^2 \\tan^2\\theta',
          '\\text{लम्बवृत्तीय बेलन (अक्ष } \\frac{x-\\alpha}{l}=\\frac{y-\\beta}{m}=\\frac{z-\\gamma}{n}, \\text{ त्रिज्या } r\\text{): } |\\mathbf{AP} \\times \\hat{\\mathbf{u}}|^2 = r^2'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: यदि गोले का समीकरण 2x² + 2y² + 2z² − 4x + 6y − 8z + 2 = 0 दिया हो, तो पहले पूरे समीकरण को 2 से भाग दें, वरना u, v, w, d सब दोगुने निकलेंगे और उत्तर गलत (−1 अंक) होगा!',
      'Trap 2: समतल 2x + 3y + 6z = 14 और 4x + 6y + 12z = 21 के बीच की दूरी निकालने से पहले गुणांकों (2,3,6) को दोनों में बराबर करना आवश्यक है!',
      'Trap 3: यदि शंकु पर कोई समतल निर्देशांक अक्षों को काटता है तो वृहत् त्रिकोण के प्रतिबंध और समघातीकरण (Homogenization) की तकनीक ही प्रयोग करें।'
    ],
    solvedExamples: [
      {
        question: 'यदि शंकु $3x^2 - 4y^2 + k z^2 + 2xy - 6yz = 0$ के तीन परस्पर लम्ब जनक हों, तो $k$ का मान क्या होगा?',
        solution: 'तीन परस्पर लम्ब जनकों (Mutually Perpendicular Generators) के लिए शंकु $ax^2 + by^2 + cz^2 + 2fyz + 2gzx + 2hxy = 0$ में:\n$$a + b + c = 0 \\implies 3 + (-4) + k = 0 \\implies k = 1$$',
        trick: 'Hinglish Trick: Homogeneous cone me "three mutually perpendicular generators" dikhe toh bas x², y², z² ke coefficients jodo aur zero ke barabar rakho: 3 - 4 + k = 0 ⇒ k = 1!'
      },
      {
        question: 'गोले $x^2 + y^2 + z^2 - 2x - 4y - 6z - 2 = 0$ को समतल $x + 2y + 2z - 20 = 0$ किस रूप में काटता है तथा उस परिच्छेद की त्रिज्या क्या है?',
        solution: 'गोले का केंद्र $C = (1, 2, 3)$ तथा त्रिज्या $R = \\sqrt{1^2 + 2^2 + 3^2 - (-2)} = \\sqrt{16} = 4$।\nकेंद्र $(1, 2, 3)$ से समतल $x + 2y + 2z - 20 = 0$ की लम्ब दूरी:\n$$p = \\frac{|1 + 2(2) + 2(3) - 20|}{\\sqrt{1^2 + 2^2 + 2^2}} = \\frac{|1 + 4 + 6 - 20|}{3} = \\frac{9}{3} = 3$$\nअतः प्रतिच्छेदन वृत्त की त्रिज्या $r = \\sqrt{R^2 - p^2} = \\sqrt{4^2 - 3^2} = \\sqrt{7}$।',
        trick: 'Hinglish Trick: Pehle sphere ka R nikalo, phir center se plane ki doori p, aur Pythagoras laga do: r = √(R² − p²)!'
      }
    ]
  },
  {
    id: 'M9',
    section: 'math',
    titleHi: 'M9: अवकल कलन (Differential Calculus — सीमा, लिब्नित्ज़, ऑयलर, अनन्तस्पर्शी व वक्रता)',
    predictedQuestions: 8,
    marksShare: 24,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: 'अवकल कलन में समिति कक्षा 12 के साथ-साथ B.Sc. अवकल कलन के तीन विशेष टॉपिक्स पर हर बार प्रश्न पूछती है: (1) समघातीय फलनों पर ऑयलर की प्रमेय (Euler’s Theorem), (2) बीजगणितीय वक्रों की अनन्तस्पर्शी (Asymptotes), तथा (3) वक्रता त्रिज्या (Radius of Curvature ρ)।',
    overview: 'अवकल कलन में सीमा एवं $0/0, 1^\\infty$ अनिर्धार्य रूप, सांतत्य व अवकलनीयता, उत्तरोत्तर अवकलन (Successive Differentiation व लेब्नित्ज़ प्रमेय), आंशिक अवकलन (Partial Differentiation व ऑयलर प्रमेय), स्पर्श रेखा-अभिलंब, अनन्तस्पर्शी, वक्रता और उच्चिष्ठ-निम्निष्ठ शामिल हैं।',
    concepts: [
      {
        heading: '1. सीमा के मानक रूप व L’Hospital नियम',
        body: 'जब सीमा $\\lim_{x\\to a} f(x)^{g(x)}$ में $1^\\infty$ रूप आए, तो सीधे $\\exp\\left(\\lim_{x\\to a} g(x)[f(x)-1]\\right)$ सूत्र लगाएं — इससे 10 सेकंड में उत्तर आ जाता है! $0/0$ और $\\infty/\\infty$ रूप में L’Hospital नियम तब तक लगाते हैं जब तक अनिर्धार्य रूप समाप्त न हो जाए।',
        formulas: [
          '\\lim_{x\\to 0} \\frac{a^x - 1}{x} = \\log_e a, \\quad \\lim_{x\\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x\\to \\infty} \\left(1 + \\frac{k}{x}\\right)^x = e^k',
          '1^\\infty \\text{ रूप: } \\lim_{x\\to a} [f(x)]^{g(x)} = e^{\\lim_{x\\to a} g(x)(f(x)-1)}'
        ]
      },
      {
        heading: '2. उत्तरोत्तर अवकलन (Leibnitz Theorem) एवं ऑयलर आंशिक अवकलन प्रमेय',
        body: 'दो फलनों के गुणनफल $u\\cdot v$ का $n$-वां अवकलज लेब्नित्ज़ प्रमेय से मिलता है। आंशिक अवकलन में यदि $u$ घात $n$ का समघातीय फलन (Homogeneous Function) हो — अर्थात् $u(tx, ty) = t^n u(x, y)$ — तो ऑयलर प्रमेय लागू होती है। यदि $u$ सीधे समघातीय न हो पर $f(u)$ घात $n$ का समघातीय हो (जैसे $\\sin u = \\frac{x^3+y^3}{x-y}$), तो सही सूत्र $x u_x + y u_y = n \\frac{f(u)}{f\'(u)}$ होता है!',
        formulas: [
          'D^n(uv) = \\sum_{r=0}^{n} {}^nC_r (D^{n-r} u)(D^r v)',
          '\\text{ऑयलर प्रमेय (घात } n \\text{): } x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = n u',
          'x^2 \\frac{\\partial^2 u}{\\partial x^2} + 2xy \\frac{\\partial^2 u}{\\partial x \\partial y} + y^2 \\frac{\\partial^2 u}{\\partial y^2} = n(n-1)u',
          '\\text{संशोधित ऑयलर (जब } f(u) \\text{ घात } n \\text{ का समघातीय हो): } x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = n \\frac{f(u)}{f\'(u)}'
        ]
      },
      {
        heading: '3. अनन्तस्पर्शी (Asymptotes) एवं वक्रता त्रिज्या (Radius of Curvature ρ)',
        body: 'किसी वक्र की अनन्तस्पर्शी वह सरल रेखा है जो वक्र को अनंत पर स्पर्श करती है। अक्षों के समांतर अनन्तस्पर्शी निकालने के लिए $x$ व $y$ के उच्चतम घातों के गुणांक को 0 के बराबर रखते हैं! वक्रता त्रिज्या $\\rho$ का मान कार्तीय, नैज (Intrinsic) और पदिक (Pedal) तीनों रूपों में याद होना चाहिए।',
        formulas: [
          '\\text{अक्षों के समांतर अनन्तस्पर्शी: } x \\text{ की उच्चतम घात का गुणांक } = 0 \\; (x\\text{-अक्ष के समांतर}); \\; y \\text{ की उच्चतम घात का गुणांक } = 0',
          '\\text{कार्तीय वक्रता त्रिज्या } \\rho = \\frac{(1 + y_1^2)^{3/2}}{y_2}, \\quad \\text{नैज रूप } \\rho = \\frac{ds}{d\\psi}, \\quad \\text{पदिक रूप } \\rho = r \\frac{dr}{dp}',
          '\\text{मूल बिंदु पर } (y_1=0 \\text{ हो तो } \\rho = \\lim_{x\\to 0} \\frac{x^2}{2y})'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: यदि u = sin⁻¹((x²+y²)/(x+y)) दिया हो, तो u समघातीय नहीं है बल्कि sin u समघातीय है (घात n = 2 − 1 = 1)! अतः उत्तर 1·u नहीं बल्कि 1 · (sin u / cos u) = tan u होगा!',
      'Trap 2: वक्र x²y² = a²(x² + y²) में x² का गुणांक y² − a² = 0 ⇒ y = ±a और y² का गुणांक x² − a² = 0 ⇒ x = ±a, कुल 4 अनन्तस्पर्शियाँ हैं!',
      'Trap 3: यदि किसी बिंदु पर dy/dx = 0 हो और d²y/dx² = 0 भी हो जाए (जैसे y = x³ पर x=0), तो वह उच्चिष्ठ/निम्निष्ठ नहीं बल्कि नति-परिवर्तन बिंदु (Point of Inflection) हो सकता है!'
    ],
    solvedExamples: [
      {
        question: 'यदि $u = \\tan^{-1}\\left(\\frac{x^3 + y^3}{x - y}\\right)$, तो $x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y}$ का मान ज्ञात कीजिए।',
        solution: 'यहाँ $\\tan u = \\frac{x^3+y^3}{x-y}$ एक समघातीय फलन है जिसकी घात $n = 3 - 1 = 2$ है।\nअतः $f(u) = \\tan u$ और $f\'(u) = \\sec^2 u$।\nसंशोधित ऑयलर प्रमेय से:\n$$x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = 2 \\cdot \\frac{\\tan u}{\\sec^2 u} = 2 \\sin u \\cos u = \\sin 2u$$',
        trick: 'Hinglish Trick: Degree n = numerator degree (3) - denominator degree (1) = 2. Phir n × f(u)/f\'(u) = 2 tan u / sec²u = sin 2u!'
      },
      {
        question: 'नैज समीकरण $s = c \\log \\sec \\psi$ (या $s = a \\log \\tan(\\frac{\\pi}{4} + \\frac{\\psi}{2})$) की वक्रता त्रिज्या $\\rho$ ज्ञात कीजिए।',
        solution: 'दोनों ही प्रसिद्ध कैटेनरी/ट्रैक्ट्रिक्स रूप हैं:\nयदि $s = a \\log \\tan\\left(\\frac{\\pi}{4} + \\frac{\\psi}{2}\\right)$, तो अवकलन करने पर:\n$$\\rho = \\frac{ds}{d\\psi} = a \\cdot \\frac{\\sec^2(\\frac{\\pi}{4} + \\frac{\\psi}{2}) \\cdot \\frac{1}{2}}{\\tan(\\frac{\\pi}{4} + \\frac{\\psi}{2})} = \\frac{a}{2 \\sin(\\frac{\\pi}{4} + \\frac{\\psi}{2}) \\cos(\\frac{\\pi}{4} + \\frac{\\psi}{2})} = \\frac{a}{\\sin(\\frac{\\pi}{2} + \\psi)} = a \\sec \\psi$$',
        trick: 'Hinglish Trick: Intrinsic form me ρ = ds/dψ aur 2 sinθ cosθ = sin(2θ) lagate hi sin(π/2 + ψ) = cos ψ ⇒ a sec ψ aa jata hai!'
      }
    ]
  },
  {
    id: 'M10',
    section: 'math',
    titleHi: 'M10: समाकलन कलन, बीटा-गामा फलन एवं अवकल समीकरण',
    predictedQuestions: 8,
    marksShare: 24,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: 'निश्चित समाकलन गुणधर्म ("King Property"), वालिस सूत्र (Wallis Formula), बीटा-गामा संबंध ($\\Gamma(1/2)=\\sqrt{\\pi}$) तथा अवकल समीकरणों में कोटि-घात (Order-Degree), समाकलन गुणक (Integrating Factor), यथार्थ समीकरण और क्लेरो समीकरण ($y = px + f(p)$) समिति के निश्चित प्रश्न हैं।',
    overview: 'इस इकाई में अनिश्चित व निश्चित समाकलन, समानयन सूत्र, बीटा व गामा फलन, समतलीय वक्रों के क्षेत्रफल (Quadrature), चाप लंबाई (Rectification), परिक्रमण ठोसों के आयतन व पृष्ठ तथा प्रथम एवं उच्च कोटि के अवकल समीकरण शामिल हैं।',
    concepts: [
      {
        heading: '1. निश्चित समाकलन के गुणधर्म, वालिस सूत्र एवं बीटा-गामा फलन',
        body: 'प्रतियोगी परीक्षाओं में 70% निश्चित समाकलन केवल दो विधियों से हल हो जाते हैं: $\\int_a^b f(x)dx = \\int_a^b f(a+b-x)dx$ (किंग प्रॉपर्टी) तथा वालिस सूत्र / बीटा-गामा रूपांतरण।',
        formulas: [
          '\\text{वालिस सूत्र } \\int_0^{\\pi/2} \\sin^m x \\cos^n x \\, dx = \\frac{\\Gamma(\\frac{m+1}{2}) \\Gamma(\\frac{n+1}{2})}{2 \\Gamma(\\frac{m+n+2}{2})}',
          'B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}dx = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}, \\quad \\Gamma(1/2) = \\sqrt{\\pi}',
          '\\Gamma(n)\\Gamma(1-n) = \\frac{\\pi}{\\sin(n\\pi)} \\; (0<n<1); \\quad \\int_0^{\\pi/2} \\frac{dx}{1 + \\tan^n x} = \\frac{\\pi}{4}'
        ]
      },
      {
        heading: '2. क्षेत्रफल, चाप लंबाई एवं परिक्रमण आयतन/पृष्ठ',
        body: 'परवलय $y^2 = 4ax$ तथा इसके नाभिलम्ब के बीच का क्षेत्रफल $\\frac{8}{3}a^2$ होता है, तथा दो परवलयों $y^2 = 4ax$ व $x^2 = 4by$ के बीच परिबद्ध क्षेत्रफल $\\frac{16ab}{3}$ होता है! दीर्घवृत्त $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ का क्षेत्रफल $\\pi ab$ होता है।',
        formulas: [
          '\\text{वक्र चाप लंबाई } s = \\int_a^b \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\, dx, \\quad \\text{ध्रुवीय } \\int \\sqrt{r^2 + \\left(\\frac{dr}{d\\theta}\\right)^2}\\, d\\theta',
          'x\\text{-अक्ष के परितः परिक्रमण आयतन } V = \\pi \\int_a^b y^2 \\, dx, \\quad \\text{पृष्ठ क्षेत्रफल } S = 2\\pi \\int_a^b y \\, ds'
        ]
      },
      {
        heading: '3. अवकल समीकरण (Differential Equations — कोटि, घात, IF, क्लेरो व PI)',
        body: 'अवकल समीकरण की कोटि (Order) उच्चतम अवकलज की कोटि है, और घात (Degree) समीकरण को अवकलजों में **बहुपद (Polynomial)** बनाने के बाद (सभी करणी व भिन्नात्मक घातें तथा $\\sin(dy/dx)$ आदि की जाँच के बाद) उच्चतम अवकलज की घात होती है। यदि अवकलज किसी पारलौकिक फलन जैसे $e^{dy/dx}$ या $\\sin(y\')$ के अंदर हो तो घात **परिभाषित नहीं** होती!',
        formulas: [
          '\\text{रैखिक } \\frac{dy}{dx} + P y = Q \\implies IF = e^{\\int P dx}, \\quad y(IF) = \\int Q(IF)dx + C',
          '\\text{यथार्थ } M dx + N dy = 0 \\iff \\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}',
          '\\text{क्लेरो समीकरण } y = px + f(p) \\; (p=dy/dx) \\implies \\text{व्यापक हल } y = cx + f(c)',
          '\\text{विशिष्ट समाकल } \\frac{1}{f(D)} e^{ax} = \\frac{e^{ax}}{f(a)} \\; (f(a)\\ne 0); \\quad \\frac{1}{f(D^2)}\\sin(ax) = \\frac{\\sin(ax)}{f(-a^2)}'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: d²y/dx² + sin(dy/dx) = 0 की कोटि = 2 है, पर घात "परिभाषित नहीं (Not Defined)" है क्योंकि dy/dx sin के अंदर है और बहुपद नहीं बना सकता!',
      'Trap 2: ∫₋₂² |x| dx या ∫₋₁¹ sin⁵x cos⁴x dx जैसे सममित अंतराल वाले समाकलनों में हमेशा सम/विषम फलन जांचें — विषम फलन का समाकलन सीधे 0 होता है!',
      'Trap 3: क्लेरो समीकरण y = px + a/p में व्यापक हल y = cx + a/c होता है, लेकिन यदि विचित्र हल (Singular Solution) पूछा जाए तो c के सापेक्ष विलोपन करने पर y² = 4ax (परवलय) आता है!'
    ],
    solvedExamples: [
      {
        question: 'निश्चित समाकलन $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} dx$ का मान ज्ञात कीजिए।',
        solution: '$x \\to \\frac{\\pi}{2} - x$ रखने पर $\\sin(\\frac{\\pi}{2}-x) = \\cos x$ और $\\cos(\\frac{\\pi}{2}-x) = \\sin x$ मिलता है।\nअतः $I + I = \\int_0^{\\pi/2} 1 \\, dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$।',
        trick: 'Hinglish Trick: ∫ₐᵇ f(x) / [f(x) + f(a+b-x)] dx ka answer hamesha (b-a)/2 hota hai! Yahan (π/2 - 0)/2 = π/4!'
      },
      {
        question: 'अवकल समीकरण $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k \\frac{d^2 y}{dx^2}$ की कोटि (Order) और घात (Degree) ज्ञात कीजिए।',
        solution: 'भिन्नात्मक घात $3/2$ हटाने के लिए दोनों पक्षों का वर्ग करने पर:\n$$\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^3 = k^2 \\left(\\frac{d^2 y}{dx^2}\\right)^2$$\nअतः उच्चतम अवकलज $d^2y/dx^2$ की **कोटि = 2** और इसकी **घात = 2** है।',
        trick: 'Hinglish Trick: Jab tak power fraction me ho, degree mat ginna! Pehle squaring karke fractional power hatao, phir highest derivative ki power dekho!'
      }
    ]
  },
  {
    id: 'M11',
    section: 'math',
    titleHi: 'M11: सदिश विश्लेषण (Vector Analysis — त्रिक गुणन, प्रवणता, अपसरण, कर्ल व प्रमेय)',
    predictedQuestions: 4,
    marksShare: 12,
    priority: 'मध्यम (Medium)',
    committeeFocus: 'सदिश विश्लेषण के 4 प्रश्न प्रायः एकदम स्पष्ट और सूत्र-आधारित आते हैं: (1) अदिश/सदिश त्रिक गुणन या समतलीयता, (2) दिक-अवकलज (Directional Derivative), (3) परिनालिकीय ($\\nabla\\cdot\\mathbf{F}=0$) व अघूर्णी ($\\nabla\\times\\mathbf{F}=0$), और (4) गॉस या स्टोक्स प्रमेय का परिणाम।',
    overview: 'इस इकाई में अदिश व सदिश गुणनफल, अदिश व सदिश त्रिक गुणन, सदिशों का अवकलन, प्रवणता (Gradient), दिक-अवकलज, अपसरण (Divergence), कर्ल (Curl), तथा ग्रीन, स्टोक्स व गॉस अपसरण प्रमेय शामिल हैं।',
    concepts: [
      {
        heading: '1. सदिश बीजगणित, त्रिक गुणन एवं समतलीयता',
        body: 'तीन सदिश $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$ समतलीय (Coplanar) होते हैं यदि और केवल यदि उनका अदिश त्रिक गुणन $[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}] = \\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = 0$ हो। चतुष्फलक (Tetrahedron) का आयतन $\\frac{1}{6}|[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]|$ होता है, जबकि समांतर षट्फलक (Parallelepiped) का आयतन $|[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]|$ होता है।',
        formulas: [
          '\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = (\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b} - (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c} \\quad (\\text{BAC − CAB नियम})',
          '[\\mathbf{a}\\times\\mathbf{b} \\;\\; \\mathbf{b}\\times\\mathbf{c} \\;\\; \\mathbf{c}\\times\\mathbf{a}] = [\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]^2',
          '[\\mathbf{a}+\\mathbf{b} \\;\\; \\mathbf{b}+\\mathbf{c} \\;\\; \\mathbf{c}+\\mathbf{a}] = 2[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]',
          '\\text{बल आघूर्ण (Torque) } \\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}, \\quad \\text{कार्य } W = \\mathbf{F} \\cdot \\mathbf{d}'
        ]
      },
      {
        heading: '2. प्रवणता (Gradient), अपसरण (Divergence) एवं कर्ल (Curl)',
        body: 'अदिश क्षेत्र $\\phi$ का $\\nabla\\phi$ पृष्ठ $\\phi = c$ के लंबवत (अभिलम्ब) सदिश देता है तथा $\\nabla\\phi$ की दिशा में अधिकतम वृद्धि दर होती है। सदिश क्षेत्र $\\mathbf{F}$ यदि $\\nabla \\cdot \\mathbf{F} = 0$ को संतुष्ट करे तो वह **परिनालिकीय (Solenoidal)** कहलाता है; यदि $\\nabla \\times \\mathbf{F} = \\mathbf{0}$ हो तो वह **अघूर्णी / संरक्षी (Irrotational / Conservative)** कहलाता है।',
        formulas: [
          '\\text{दिक-अवकलज (Directional Derivative)} = \\nabla\\phi \\cdot \\hat{\\mathbf{n}} \\quad (\\text{जहाँ } \\hat{\\mathbf{n}} = \\frac{\\mathbf{v}}{|\\mathbf{v}|})',
          '\\text{यदि } \\mathbf{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}, \\; r = |\\mathbf{r}|: \\; \\nabla \\cdot \\mathbf{r} = 3, \\; \\nabla \\times \\mathbf{r} = \\mathbf{0}, \\; \\nabla(r^n) = n r^{n-2} \\mathbf{r}',
          '\\nabla\\cdot(r^n \\mathbf{r}) = (n+3) r^n \\implies n = -3 \\text{ पर } \\frac{\\mathbf{r}}{r^3} \\text{ परिनालिकीय होता है!}',
          '\\nabla \\times (\\nabla\\phi) = \\mathbf{0}, \\quad \\nabla \\cdot (\\nabla \\times \\mathbf{F}) = 0'
        ]
      },
      {
        heading: '3. ग्रीन, स्टोक्स तथा गॉस अपसरण प्रमेय (Integral Theorems)',
        body: 'गॉस अपसरण प्रमेय पृष्ठ समाकलन को आयतन समाकलन में बदलती है, जबकि स्टोक्स प्रमेय रेखा समाकलन को पृष्ठ समाकलन (कर्ल के माध्यम से) में बदलती है। ग्रीन प्रमेय स्टोक्स प्रमेय का 2D विशेष रूप है।',
        formulas: [
          '\\text{गॉस अपसरण: } \\iint_S \\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS = \\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV',
          '\\text{स्टोक्स प्रमेय: } \\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\hat{\\mathbf{n}}\\,dS',
          '\\text{बंद पृष्ठ } S \\text{ हेतु } \\iint_S \\mathbf{r}\\cdot\\hat{\\mathbf{n}}\\,dS = 3V'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: दिक्-अवकलज निकालते समय दिशा सदिश को इकाई सदिश (Unit Vector n̂ = v/|v|) में बदलना न भूलें! कई छात्र सीधे ∇φ · v निकाल देते हैं जो कि गलत होता है।',
      'Trap 2: परिनालिकीय (Solenoidal) में div F = 0 होता है और अघूर्णी (Irrotational) में curl F = 0 — इन्हें आपस में कभी न बदलें! (याद रखें: S से Solenoidal = Scalar result = Divergence = 0)।',
      'Trap 3: [i−j  j−k  k−i] का मान सदैव 0 होता है क्योंकि (i−j)+(j−k)+(k−i) = 0 (रैखिकतः परतंत्र सदिश सदैव समतलीय होते हैं)!'
    ],
    solvedExamples: [
      {
        question: 'यदि सदिश क्षेत्र $\\mathbf{F} = (x + 3y)\\hat{i} + (y - 2z)\\hat{j} + (x + a z)\\hat{k}$ परिनालिकीय (Solenoidal) हो, तो $a$ का मान ज्ञात कीजिए।',
        solution: 'परिनालिकीय होने के लिए $\\nabla \\cdot \\mathbf{F} = 0$ होना आवश्यक है।\n$$\\frac{\\partial}{\\partial x}(x+3y) + \\frac{\\partial}{\\partial y}(y-2z) + \\frac{\\partial}{\\partial z}(x+az) = 0$$\n$$1 + 1 + a = 0 \\implies a = -2$$',
        trick: 'Hinglish Trick: Solenoidal dikhte hi i ke coeff ko x se, j ke coeff ko y se, k ke coeff ko z se differentiate karke add = 0 kar do!'
      },
      {
        question: 'यदि $[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}] = 5$, तो $[\\mathbf{a}\\times\\mathbf{b} \\;\\; \\mathbf{b}\\times\\mathbf{c} \\;\\; \\mathbf{c}\\times\\mathbf{a}]$ का मान ज्ञात कीजिए।',
        solution: 'मानक सदिश सर्वसमिका से:\n$$[\\mathbf{a}\\times\\mathbf{b} \\;\\; \\mathbf{b}\\times\\mathbf{c} \\;\\; \\mathbf{c}\\times\\mathbf{a}] = [\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]^2 = 5^2 = 25$$',
        trick: 'Hinglish Trick: Cross-pair triple product hamesha original scalar triple product ka square [a b c]² hota hai, jabki sum-pair [a+b b+c c+a] = 2[a b c] hota hai!'
      }
    ]
  },
  {
    id: 'M12',
    section: 'math',
    titleHi: 'M12: स्थैतिकी एवं गतिकी (Statics & Dynamics — लामी, कैटेनरी, प्रक्षेप्य, त्रिज्य-अनुप्रस्थ व SHM)',
    predictedQuestions: 4,
    marksShare: 12,
    priority: 'उच्च (High)',
    committeeFocus: 'स्थैतिकी और गतिकी से 100% सूत्र-आधारित प्रश्न आते हैं! विशेष रूप से सामान्य कैटेनरी ($y = c \\cosh(x/c)$, $s = c\\tan\\psi$, $T = wy$), लामी प्रमेय, गुरुत्व केंद्र (शंकु $h/4$, ठोस अर्धगोला $3a/8$), प्रक्षेप्य गति, तथा त्रिज्य-अनुप्रस्थ त्वरण ($\\ddot{r} - r\\dot{\\theta}^2$) अत्यंत महत्वपूर्ण हैं।',
    overview: 'यांत्रिकी के दो खंड हैं: स्थैतिकी (बलों का संतुलन, लामी प्रमेय, घर्षण, गुरुत्व केंद्र, आभासी कार्य और सामान्य कैटेनरी) तथा गतिकी (समतल गति, प्रक्षेप्य गति, त्रिज्य व अनुप्रस्थ वेग-त्वरण, स्पर्शीय व अभिलंबीय त्वरण, सरल आवर्त गति और प्रत्यास्थ संघट्ट)।',
    concepts: [
      {
        heading: '1. स्थैतिकी: लामी प्रमेय, घर्षण, गुरुत्व केंद्र एवं सामान्य कैटेनरी',
        body: 'तीन समतलीय संगामी बलों के संतुलन में लामी प्रमेय लागू होती है। सामान्य कैटेनरी वह वक्र है जो एकसमान भारी, लचीली व अवितान्य डोरी या जंजीर गुरुत्व के अंतर्गत दो स्थिर बिंदुओं के बीच लटकने पर बनाती है। कैटेनरी के निम्नतम बिंदु (शीर्ष) पर तनाव $T_0 = w c$ तथा किसी बिंदु $(x,y)$ पर तनाव $T = w y$ होता है (जहाँ $w$ प्रति इकाई लंबाई भार है)।',
        formulas: [
          '\\text{लामी प्रमेय: } \\frac{P}{\\sin\\alpha} = \\frac{Q}{\\sin\\beta} = \\frac{R}{\\sin\\gamma}',
          '\\text{सामान्य कैटेनरी: } y = c\\cosh\\left(\\frac{x}{c}\\right), \\quad s = c\\tan\\psi, \\quad y^2 = c^2 + s^2, \\quad y = c\\sec\\psi, \\quad T = w y',
          '\\text{गुरुत्व केंद्र: ठोस शंकु (आधार से) } = \\frac{h}{4}, \\; \\text{खोखला शंकु } = \\frac{h}{3}, \\; \\text{ठोस अर्धगोला } = \\frac{3r}{8}, \\; \\text{खोखला अर्धगोला } = \\frac{r}{2}'
        ]
      },
      {
        heading: '2. गतिकी: प्रक्षेप्य गति, त्रिज्य-अनुप्रस्थ एवं स्पर्शीय-अभिलंबीय घटक',
        body: 'प्रक्षेप्य का पथ परवलयाकार होता है। अधिकतम परास के लिए प्रक्षेपण कोण $45^\\circ$ होता है और समान परास दो पूरक कोणों $\\theta$ व $90^\\circ - \\theta$ पर प्राप्त होता है। ध्रुवीय निर्देशांक $(r, \\theta)$ में गति करते कण के लिए त्रिज्य व अनुप्रस्थ त्वरण के सूत्र सीधे UP TGT में आते हैं।',
        formulas: [
          '\\text{प्रक्षेप्य: } T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}, \\quad \\tan\\theta = \\frac{4H}{R}',
          '\\text{त्रिज्य वेग } = \\dot{r}, \\quad \\text{अनुप्रस्थ वेग } = r\\dot{\\theta}',
          '\\text{त्रिज्य त्वरण } = \\ddot{r} - r\\dot{\\theta}^2, \\quad \\text{अनुप्रस्थ त्वरण } = \\frac{1}{r}\\frac{d}{dt}(r^2\\dot{\\theta}) = 2\\dot{r}\\dot{\\theta} + r\\ddot{\\theta}',
          '\\text{स्पर्शीय त्वरण } = v\\frac{dv}{ds} = \\ddot{s}, \\quad \\text{अभिलंबीय त्वरण } = \\frac{v^2}{\\rho}'
        ]
      },
      {
        heading: '3. सरल आवर्त गति (SHM) एवं प्रत्यास्थ संघट्ट (Impact)',
        body: 'SHM में त्वरण विस्थापन के समानुपाती व विपरीत दिशा में होता है: $\\ddot{x} = -\\mu x$। आवर्तकाल $T = \\frac{2\\pi}{\\sqrt{\\mu}}$ होता है। न्यूटन के संघट्ट नियम में यदि दो गोले सीधी टक्कर करें, तो सापेक्ष वेग का अनुपात प्रत्यावस्थान गुणांक $e$ ($0\\le e\\le 1$) कहलाता है।',
        formulas: [
          '\\text{SHM वेग } v^2 = \\mu(a^2 - x^2), \\quad v_{\\max} = a\\sqrt{\\mu}, \\quad \\text{आवर्तकाल } T = \\frac{2\\pi}{\\sqrt{\\mu}}',
          '\\text{प्रत्यास्थ संघट्ट: } v_2 - v_1 = e(u_1 - u_2); \\quad \\text{दीवार पर टकराकर } n \\text{ उछाल बाद ऊँचाई } = e^{2n} h'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: ठोस शंकु का गुरुत्व केंद्र आधार से h/4 और शीर्ष से 3h/4 होता है; जबकि खोखले शंकु (शंकु सतह) का आधार से h/3 होता है — आधार से पूछा है या शीर्ष से, ध्यान से पढ़ें!',
      'Trap 2: कैटेनरी में तनाव T = w y में y अक्ष x-अक्ष (नियता) से ऊँचाई है, न कि शीर्ष (lowest point) से! शीर्ष पर y = c होने से T₀ = wc होता है।',
      'Trap 3: यदि कोई गेंद जमीन पर लंबवत गिरकर e गुणांक से टकराती है, तो पहली उछाल के बाद ऊँचाई e²h होती है (e·h नहीं, क्योंकि वेग e गुना होता है और h ∝ v² है)!'
    ],
    solvedExamples: [
      {
        question: 'एक सामान्य कैटेनरी में सिरे पर तनाव निम्नतम बिंदु पर तनाव का दुगुना ($T = 2T_0$) है। सिरे पर स्पर्श रेखा क्षैतिज से कितना कोण $\\psi$ बनाती है?',
        solution: 'चूँकि $T = w y$, $T_0 = w c$, तथा $y = c \\sec\\psi$:\n$$T = T_0 \\sec\\psi \\implies 2T_0 = T_0 \\sec\\psi \\implies \\sec\\psi = 2 \\implies \\cos\\psi = \\frac{1}{2} \\implies \\psi = 60^\\circ$$',
        trick: 'Hinglish Trick: Catenary me T = T₀ sec ψ yaad rakho! Tension n-times ⇒ sec ψ = n ⇒ cos ψ = 1/n. Double tension matlab cos ψ = 1/2 ⇒ 60°!'
      },
      {
        question: 'यदि किसी प्रक्षेप्य की क्षैतिज परास (Range) उसकी अधिकतम ऊँचाई (Max Height) की $4\\sqrt{3}$ गुनी है, तो प्रक्षेपण कोण ज्ञात कीजिए।',
        solution: 'मानक संबंध $R \\tan\\theta = 4H$ से:\n$$\\tan\\theta = \\frac{4H}{R} = \\frac{4H}{4\\sqrt{3}H} = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$$',
        trick: 'Hinglish Trick: Projectile me ek golden formula: R tan θ = 4H! Bas isme values put karo aur turant θ nikal lo!'
      }
    ]
  }
];
