import { StudyModule } from '../types';

export const MATH_STUDY_MODULES_PART2_EN: StudyModule[] = [
  {
    id: 'M7',
    section: 'math',
    titleHi: 'M7: 2D Coordinate Geometry — Pair of Lines, Circles & Conics',
    predictedQuestions: 11,
    marksShare: 33,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: '11 out of 90 questions will come directly from 2D Geometry! Top-5 committee favorites: (1) Identifying a conic / pair of lines from the general second-degree equation (Δ, h²−ab), (2) Orthogonality of two circles & radical axis, (3) Focal chord & tangent of a parabola, (4) Eccentricity & director circle of ellipse/hyperbola, and (5) Polar equation of a conic (l/r = 1 + e cos θ).',
    overview: '2D Coordinate Geometry tests both speed and accuracy. It includes Straight Lines, Pair of Straight Lines, Circles & Systems of Circles, Parabola, Ellipse, Hyperbola, Tangents, Normals, Pole-Polar, and Polar Conics.',
    concepts: [
      {
        heading: '1. General Second-Degree Equation & Pair of Straight Lines',
        body: 'The discriminant of $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ is $\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$. If $\\Delta = 0$, it represents a pair of straight lines; if $\\Delta \\ne 0$, it represents a Conic Section. The fastest method to find the point of intersection of the two lines is taking partial derivatives $f_x = 0$ and $f_y = 0$ and solving them!',
        formulas: [
          '\\Delta = 0 \\implies \\text{Pair of Lines}; \\quad \\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}',
          'a + b = 0 \\implies \\text{Mutually Perpendicular Lines}; \\quad h^2 = ab \\implies \\text{Parallel Lines}',
          '\\Delta \\ne 0: \\; h^2 = ab \\; (\\text{Parabola}), \\; h^2 < ab \\; (\\text{Ellipse}), \\; h^2 > ab \\; (\\text{Hyperbola}), \\; a+b=0 \\; (\\text{Rectangular Hyperbola})',
          '\\text{Angle bisectors of lines through the origin: } \\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}'
        ]
      },
      {
        heading: '2. Circles & Systems of Circles (Orthogonality)',
        body: 'Two circles $x^2+y^2+2g_1x+2f_1y+c_1=0$ and $x^2+y^2+2g_2x+2f_2y+c_2=0$ are said to be mutually orthogonal if the tangents at their points of intersection make an angle of $90^\\circ$. The common chord or radical axis of two circles is $S_1 - S_2 = 0$. The point where the radical axes of three circles meet is called the Radical Center.',
        formulas: [
          '\\text{Orthogonality condition: } 2g_1 g_2 + 2f_1 f_2 = c_1 + c_2',
          '\\text{External touch: } C_1 C_2 = r_1 + r_2 \\; (3 \\text{ common tangents}); \\quad \\text{Internal touch: } C_1 C_2 = |r_1 - r_2| \\; (1 \\text{ tangent})',
          '\\text{Director Circle of } x^2+y^2=a^2 \\text{ is: } x^2+y^2 = 2a^2'
        ]
      },
      {
        heading: '3. Standard Shortcuts for Parabola, Ellipse & Hyperbola',
        body: 'Among conics, eccentricity $e$, latus rectum, condition of tangency ($c$), director circle (locus of points from which perpendicular tangents are drawn), and eccentricity $\\sqrt{2}$ of a rectangular hyperbola are repeatedly asked. If $e_1, e_2$ are the eccentricities of a hyperbola and its conjugate hyperbola, then $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$.',
        formulas: [
          '\\text{Tangency condition } y=mx+c: \\; \\text{Parabola } c=\\frac{a}{m}, \\; \\text{Ellipse } c^2=a^2m^2+b^2, \\; \\text{Hyperbola } c^2=a^2m^2-b^2',
          '\\text{Director Circle: Parabola } x+a=0 \\; (\\text{Directrix}), \\; \\text{Ellipse } x^2+y^2=a^2+b^2, \\; \\text{Hyperbola } x^2+y^2=a^2-b^2',
          '\\text{Focal chord } (t_1, t_2) \\text{ of parabola } y^2=4ax: \\; t_1 t_2 = -1; \\quad \\text{HM of semi-focal segments} = 2a',
          '\\text{Polar conic } \\frac{l}{r} = 1 + e\\cos\\theta: \\; e=0 \\;(\\text{Circle}), \\; e=1 \\;(\\text{Parabola}), \\; e<1 \\;(\\text{Ellipse}), \\; e>1 \\;(\\text{Hyperbola})'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: In x² + y² + 2xy − 4 = 0, a=1, b=1, h=1 gives h² = ab (i.e., 1 = 1), but always check Δ first! Here Δ = −4 ≠ 0 (whereas x²+2xy+y²−4 = 0 ⇒ (x+y)² = 4 ⇒ x+y = ±2, two parallel lines where Δ = 0!). So checking Δ first is mandatory!',
      'Trap 2: The director circle x²+y² = a² − b² of the hyperbola x²/a² − y²/b² = 1 is real only when a > b! If a < b (e.g., b=5, a=3), no real director circle exists.',
      'Trap 3: The eccentricity of the rectangular hyperbola xy = c² is also always √2, and the angle between its two asymptotes is 90°.'
    ],
    solvedExamples: [
      {
        question: 'Which curve does the equation $2x^2 - 3xy - 2y^2 + 10x + 5y - 12 = 0$ represent? Also check what happens when $\\Delta = 0$ and $a+b=0$.',
        solution: 'Here $a = 2, h = -3/2, b = -2$. Clearly, $a + b = 2 + (-2) = 0$.\nWhenever $a + b = 0$, if $\\Delta = 0$ it represents a **pair of mutually perpendicular lines**, and if $\\Delta \\ne 0$ it represents a **rectangular hyperbola**! (Substituting $g=5, f=5/2, c=-12$ gives $\\Delta = 2(-2)(-12) + 2(5/2)(5)(-3/2) - 2(25/4) - (-2)(25) - (-12)(9/4) = 48 - 75/2 - 25/2 + 50 + 27 = 75 \\ne 0 \\implies$ Rectangular Hyperbola; if $c$ is adjusted so $\\Delta = 0$, it gives perpendicular lines.)',
        trick: 'Quick Trick: As soon as the sum of coefficients of x² and y² (a+b) is zero, look for only two things in the options: if Δ=0 then Perpendicular Lines, if Δ≠0 then Rectangular Hyperbola!'
      },
      {
        question: 'If the two circles $x^2+y^2+2kx+6y+1 = 0$ and $x^2+y^2+4x+2y+k = 0$ are mutually orthogonal, find the value of $k$.',
        solution: 'Here $g_1 = k, f_1 = 3, c_1 = 1$ and $g_2 = 2, f_2 = 1, c_2 = k$.\nFrom the orthogonality condition $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$:\n$$2(k)(2) + 2(3)(1) = 1 + k \\implies 4k + 6 = 1 + k \\implies 3k = -5 \\implies k = -\\frac{5}{3}$$',
        trick: 'Quick Trick: Halve the coefficients of x and y to get g and f; then directly apply 2g₁g₂ + 2f₁f₂ = c₁ + c₂!'
      }
    ]
  },
  {
    id: 'M8',
    section: 'math',
    titleHi: 'M8: 3D Coordinate Geometry — Plane, Line, Sphere, Cone & Cylinder',
    predictedQuestions: 7,
    marksShare: 21,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: 'In 3D Geometry, UPESSC has specifically highlighted "Sphere, Cone and Cylinder" in the syllabus. Mutually perpendicular generators of a cone (a+b+c=0), homogeneous cone-plane condition, orthogonality of spheres, and radius of the circle formed by plane-sphere intersection are repeated every year.',
    overview: '3D Geometry has two parts: (1) Vector/Cartesian direction cosines, planes, and shortest distance between skew lines, and (2) Solid Analytical Geometry — Sphere, Cone, and Right Circular Cylinder.',
    concepts: [
      {
        heading: '1. Direction Cosines, Planes & Skew Lines',
        body: 'For the direction cosines $l, m, n$ of any line, $l^2 + m^2 + n^2 = 1$ is always true. For the diagonals of a cube, the angle between any two of the 4 diagonals is $\\cos^{-1}(1/3)$, and if a line makes angles $\\alpha, \\beta, \\gamma, \\delta$ with the four diagonals, then $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma + \\cos^2\\delta = \\frac{4}{3}$! The shortest distance between two skew lines $\\mathbf{r} = \\mathbf{a}_1 + \\lambda \\mathbf{b}_1$ and $\\mathbf{r} = \\mathbf{a}_2 + \\mu \\mathbf{b}_2$ is calculated using the scalar triple product.',
        formulas: [
          '\\text{With cube diagonals: } \\sum_{i=1}^4 \\cos^2\\alpha_i = \\frac{4}{3}, \\quad \\sum_{i=1}^4 \\sin^2\\alpha_i = \\frac{8}{3}',
          '\\text{Shortest Distance (Skew Lines)} = \\frac{|(\\mathbf{a}_2 - \\mathbf{a}_1) \\cdot (\\mathbf{b}_1 \\times \\mathbf{b}_2)|}{|\\mathbf{b}_1 \\times \\mathbf{b}_2|}',
          '\\text{Distance from point } (x_1, y_1, z_1) \\text{ to plane} = \\frac{|ax_1 + by_1 + cz_1 + d|}{\\sqrt{a^2 + b^2 + c^2}}'
        ]
      },
      {
        heading: '2. Sphere (Center, Radius, Plane Section & Orthogonality)',
        body: 'The general equation of a sphere is $x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + d = 0$, with center $(-u, -v, -w)$ and radius $\\sqrt{u^2+v^2+w^2-d}$. When a plane $P=0$ cuts a sphere, it forms a circle of radius $r = \\sqrt{R^2 - p^2}$ ($p =$ perpendicular distance from center to the plane). If the plane passes through the center ($p=0$), it forms a Great Circle.',
        formulas: [
          '\\text{Sphere on diameter } (x_1, y_1, z_1) \\text{ to } (x_2, y_2, z_2): \\; (x-x_1)(x-x_2)+(y-y_1)(y-y_2)+(z-z_1)(z-z_2)=0',
          '\\text{Orthogonality of two spheres: } 2u_1 u_2 + 2v_1 v_2 + 2w_1 w_2 = d_1 + d_2',
          '\\text{Radius of circle section} = \\sqrt{R^2 - p^2}'
        ]
      },
      {
        heading: '3. Cone & Right Circular Cylinder',
        body: 'The equation of a cone with vertex at the origin $(0,0,0)$ is always a **homogeneous** second-degree equation in $x, y, z$: $ax^2 + by^2 + cz^2 + 2fyz + 2gzx + 2hxy = 0$. The condition for this cone to have three mutually perpendicular generators is $a + b + c = 0$! If a plane $lx + my + nz = 0$ cuts the cone in two perpendicular lines, then $(b+c)l^2 + (c+a)m^2 + (a+b)n^2 - 2fmn - 2gnl - 2hlm = 0$. For a right circular cylinder of radius $r$ and axis $(x-x_1)/l = (y-y_1)/m = (z-z_1)/n$, the equation is obtained from the distance formula.',
        formulas: [
          '\\text{3 mutually perpendicular generators for cone with vertex at origin: } a + b + c = 0',
          '\\text{Second-degree cone passing through the 3 coordinate axes: } fyz + gzx + hxy = 0',
          '\\text{Right circular cone with semi-vertical angle } \\theta \\text{ & } z\\text{-axis: } x^2 + y^2 = z^2 \\tan^2\\theta',
          '\\text{Right circular cylinder (axis } \\frac{x-\\alpha}{l}=\\frac{y-\\beta}{m}=\\frac{z-\\gamma}{n}, \\text{ radius } r\\text{): } |\\mathbf{AP} \\times \\hat{\\mathbf{u}}|^2 = r^2'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: If the sphere equation is given as 2x² + 2y² + 2z² − 4x + 6y − 8z + 2 = 0, divide the entire equation by 2 first; otherwise u, v, w, d will all be doubled and your answer will be wrong (−1 mark)!',
      'Trap 2: Before finding the distance between planes 2x + 3y + 6z = 14 and 4x + 6y + 12z = 21, make sure to equalize the coefficients (2, 3, 6) in both equations!',
      'Trap 3: When a plane cuts a cone and coordinate axes, use the standard homogenization technique.'
    ],
    solvedExamples: [
      {
        question: 'If the cone $3x^2 - 4y^2 + k z^2 + 2xy - 6yz = 0$ has three mutually perpendicular generators, what is the value of $k$?',
        solution: 'For three mutually perpendicular generators in $ax^2 + by^2 + cz^2 + 2fyz + 2gzx + 2hxy = 0$:\n$$a + b + c = 0 \\implies 3 + (-4) + k = 0 \\implies k = 1$$',
        trick: 'Quick Trick: Whenever "three mutually perpendicular generators" appears for a homogeneous cone, just add the coefficients of x², y², z² and set to zero: 3 - 4 + k = 0 ⇒ k = 1!'
      },
      {
        question: 'In what shape does the plane $x + 2y + 2z - 20 = 0$ cut the sphere $x^2 + y^2 + z^2 - 2x - 4y - 6z - 2 = 0$, and what is the radius of that section?',
        solution: 'Center of sphere $C = (1, 2, 3)$ and radius $R = \\sqrt{1^2 + 2^2 + 3^2 - (-2)} = \\sqrt{16} = 4$.\nPerpendicular distance from center $(1, 2, 3)$ to plane $x + 2y + 2z - 20 = 0$:\n$$p = \\frac{|1 + 2(2) + 2(3) - 20|}{\\sqrt{1^2 + 2^2 + 2^2}} = \\frac{|1 + 4 + 6 - 20|}{3} = \\frac{9}{3} = 3$$\nThus, it cuts in a circle of radius $r = \\sqrt{R^2 - p^2} = \\sqrt{4^2 - 3^2} = \\sqrt{7}$.',
        trick: 'Quick Trick: First find R of the sphere, then distance p from center to plane, and apply Pythagoras: r = √(R² − p²)!'
      }
    ]
  },
  {
    id: 'M9',
    section: 'math',
    titleHi: 'M9: Differential Calculus — Limits, Leibnitz, Euler, Asymptotes & Curvature',
    predictedQuestions: 8,
    marksShare: 24,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: 'In Differential Calculus, along with Class 12 topics, the committee always asks questions from three special B.Sc. Calculus topics: (1) Euler’s Theorem on homogeneous functions, (2) Asymptotes of algebraic curves, and (3) Radius of Curvature (ρ).',
    overview: 'Differential Calculus covers limits and $0/0, 1^\\infty$ indeterminate forms, continuity and differentiability, successive differentiation (Leibnitz’s Theorem), partial differentiation (Euler’s Theorem), tangents and normals, asymptotes, curvature, and maxima-minima.',
    concepts: [
      {
        heading: '1. Standard Limits & L’Hospital’s Rule',
        body: 'When a limit $\\lim_{x\\to a} f(x)^{g(x)}$ takes the $1^\\infty$ indeterminate form, directly apply $\\exp\\left(\\lim_{x\\to a} g(x)[f(x)-1]\\right)$ — this yields the answer in 10 seconds! In $0/0$ and $\\infty/\\infty$ forms, L’Hospital’s rule is applied until the indeterminate form disappears.',
        formulas: [
          '\\lim_{x\\to 0} \\frac{a^x - 1}{x} = \\log_e a, \\quad \\lim_{x\\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x\\to \\infty} \\left(1 + \\frac{k}{x}\\right)^x = e^k',
          '1^\\infty \\text{ form: } \\lim_{x\\to a} [f(x)]^{g(x)} = e^{\\lim_{x\\to a} g(x)(f(x)-1)}'
        ]
      },
      {
        heading: '2. Successive Differentiation (Leibnitz Theorem) & Euler’s Partial Differentiation Theorem',
        body: 'The $n$-th derivative of a product $u\\cdot v$ is given by Leibnitz’s Theorem. In partial differentiation, if $u$ is a homogeneous function of degree $n$ — i.e., $u(tx, ty) = t^n u(x, y)$ — then Euler’s Theorem applies. If $u$ itself is not directly homogeneous but $f(u)$ is homogeneous of degree $n$ (e.g., $\\sin u = \\frac{x^3+y^3}{x-y}$), the correct formula is $x u_x + y u_y = n \\frac{f(u)}{f\'(u)}$!',
        formulas: [
          'D^n(uv) = \\sum_{r=0}^{n} {}^nC_r (D^{n-r} u)(D^r v)',
          '\\text{Euler’s Theorem (degree } n \\text{): } x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = n u',
          'x^2 \\frac{\\partial^2 u}{\\partial x^2} + 2xy \\frac{\\partial^2 u}{\\partial x \\partial y} + y^2 \\frac{\\partial^2 u}{\\partial y^2} = n(n-1)u',
          '\\text{Modified Euler (when } f(u) \\text{ is homogeneous of degree } n\\text{): } x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = n \\frac{f(u)}{f\'(u)}'
        ]
      },
      {
        heading: '3. Asymptotes & Radius of Curvature (ρ)',
        body: 'An asymptote of a curve is a straight line that touches the curve at infinity. To find asymptotes parallel to the coordinate axes, equate the coefficients of the highest powers of $x$ and $y$ to 0! The radius of curvature $\\rho$ must be memorized in Cartesian, Intrinsic, and Pedal forms.',
        formulas: [
          '\\text{Asymptotes parallel to axes: coeff. of highest power of } x = 0 \\; (\\parallel x\\text{-axis}); \\; \\text{coeff. of highest power of } y = 0',
          '\\text{Cartesian } \\rho = \\frac{(1 + y_1^2)^{3/2}}{y_2}, \\quad \\text{Intrinsic } \\rho = \\frac{ds}{d\\psi}, \\quad \\text{Pedal } \\rho = r \\frac{dr}{dp}',
          '\\text{At the origin (if } y_1=0\\text{): } \\rho = \\lim_{x\\to 0} \\frac{x^2}{2y}'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: If u = sin⁻¹((x²+y²)/(x+y)), then u is NOT homogeneous — rather sin u is homogeneous (degree n = 2 − 1 = 1)! Thus, the answer is not 1·u, it is 1 · (sin u / cos u) = tan u!',
      'Trap 2: In the curve x²y² = a²(x² + y²), equating the coefficient of x² gives y² − a² = 0 ⇒ y = ±a and equating the coefficient of y² gives x² − a² = 0 ⇒ x = ±a — a total of 4 asymptotes!',
      'Trap 3: If dy/dx = 0 and d²y/dx² = 0 at a point (like x=0 on y = x³), it is not a maximum/minimum — it can be a Point of Inflection!'
    ],
    solvedExamples: [
      {
        question: 'If $u = \\tan^{-1}\\left(\\frac{x^3 + y^3}{x - y}\\right)$, find the value of $x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y}$.',
        solution: 'Here $\\tan u = \\frac{x^3+y^3}{x-y}$ is a homogeneous function of degree $n = 3 - 1 = 2$.\nThus $f(u) = \\tan u$ and $f\'(u) = \\sec^2 u$.\nBy the modified Euler’s Theorem:\n$$x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = 2 \\cdot \\frac{\\tan u}{\\sec^2 u} = 2 \\sin u \\cos u = \\sin 2u$$',
        trick: 'Quick Trick: Degree n = numerator degree (3) - denominator degree (1) = 2. Then n × f(u)/f\'(u) = 2 tan u / sec²u = sin 2u!'
      },
      {
        question: 'Find the radius of curvature $\\rho$ for the intrinsic equation $s = a \\log \\tan\\left(\\frac{\\pi}{4} + \\frac{\\psi}{2}\\right)$ (and note $s = c\\tan\\psi$ for catenary).',
        solution: 'Differentiating $s = a \\log \\tan\\left(\\frac{\\pi}{4} + \\frac{\\psi}{2}\\right)$ with respect to $\\psi$:\n$$\\rho = \\frac{ds}{d\\psi} = a \\cdot \\frac{\\sec^2(\\frac{\\pi}{4} + \\frac{\\psi}{2}) \\cdot \\frac{1}{2}}{\\tan(\\frac{\\pi}{4} + \\frac{\\psi}{2})} = \\frac{a}{2 \\sin(\\frac{\\pi}{4} + \\frac{\\psi}{2}) \\cos(\\frac{\\pi}{4} + \\frac{\\psi}{2})} = \\frac{a}{\\sin(\\frac{\\pi}{2} + \\psi)} = a \\sec \\psi$$',
        trick: 'Quick Trick: In intrinsic form, apply ρ = ds/dψ and 2 sinθ cosθ = sin(2θ) to immediately get sin(π/2 + ψ) = cos ψ ⇒ a sec ψ!'
      }
    ]
  },
  {
    id: 'M10',
    section: 'math',
    titleHi: 'M10: Integral Calculus, Beta-Gamma Functions & Differential Equations',
    predictedQuestions: 8,
    marksShare: 24,
    priority: 'अति उच्च (Must-Do)',
    committeeFocus: 'Definite integral properties ("King Property"), Wallis Formula, Beta-Gamma relation ($\\Gamma(1/2)=\\sqrt{\\pi}$), and in Differential Equations: Order-Degree, Integrating Factor, Exact Equations, and Clairaut’s Equation ($y = px + f(p)$) are guaranteed committee questions.',
    overview: 'This unit includes indefinite and definite integrals, reduction formulas, Beta and Gamma functions, areas of plane curves (Quadrature), arc lengths (Rectification), volumes and surface areas of solids of revolution, and first- and higher-order differential equations.',
    concepts: [
      {
        heading: '1. Definite Integral Properties, Wallis Formula & Beta-Gamma Functions',
        body: 'In competitive exams, 70% of definite integrals are solved using just two methods: $\\int_a^b f(x)dx = \\int_a^b f(a+b-x)dx$ (King Property) and Wallis Formula / Beta-Gamma transformation.',
        formulas: [
          '\\text{Wallis Formula: } \\int_0^{\\pi/2} \\sin^m x \\cos^n x \\, dx = \\frac{\\Gamma(\\frac{m+1}{2}) \\Gamma(\\frac{n+1}{2})}{2 \\Gamma(\\frac{m+n+2}{2})}',
          'B(m, n) = \\int_0^1 x^{m-1}(1-x)^{n-1}dx = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}, \\quad \\Gamma(1/2) = \\sqrt{\\pi}',
          '\\Gamma(n)\\Gamma(1-n) = \\frac{\\pi}{\\sin(n\\pi)} \\; (0<n<1); \\quad \\int_0^{\\pi/2} \\frac{dx}{1 + \\tan^n x} = \\frac{\\pi}{4}'
        ]
      },
      {
        heading: '2. Area, Arc Length & Volume/Surface of Revolution',
        body: 'The area bounded by the parabola $y^2 = 4ax$ and its latus rectum is $\\frac{8}{3}a^2$, and the area enclosed between two parabolas $y^2 = 4ax$ and $x^2 = 4by$ is $\\frac{16ab}{3}$! The area of the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ is $\\pi ab$.',
        formulas: [
          '\\text{Arc length } s = \\int_a^b \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\, dx, \\quad \\text{Polar: } \\int \\sqrt{r^2 + \\left(\\frac{dr}{d\\theta}\\right)^2}\\, d\\theta',
          '\\text{Volume of revolution about } x\\text{-axis: } V = \\pi \\int_a^b y^2 \\, dx, \\quad \\text{Surface area: } S = 2\\pi \\int_a^b y \\, ds'
        ]
      },
      {
        heading: '3. Differential Equations (Order, Degree, IF, Clairaut & PI)',
        body: 'The Order of a differential equation is the order of the highest derivative present, and the Degree is the power of the highest derivative after making the equation a **polynomial** in derivatives (free from radicals, fractional powers, and functions like $\\sin(dy/dx)$). If a derivative is inside a transcendental function such as $e^{dy/dx}$ or $\\sin(y\')$, the degree is **Not Defined**!',
        formulas: [
          '\\text{Linear } \\frac{dy}{dx} + P y = Q \\implies IF = e^{\\int P dx}, \\quad y(IF) = \\int Q(IF)dx + C',
          '\\text{Exact } M dx + N dy = 0 \\iff \\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}',
          '\\text{Clairaut’s Eq. } y = px + f(p) \\; (p=dy/dx) \\implies \\text{General Solution } y = cx + f(c)',
          '\\text{Particular Integral: } \\frac{1}{f(D)} e^{ax} = \\frac{e^{ax}}{f(a)} \\; (f(a)\\ne 0); \\quad \\frac{1}{f(D^2)}\\sin(ax) = \\frac{\\sin(ax)}{f(-a^2)}'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: The order of d²y/dx² + sin(dy/dx) = 0 is 2, but its degree is "Not Defined" because dy/dx is inside sin and cannot be expressed as a polynomial!',
      'Trap 2: In integrals with symmetric limits like ∫₋₂² |x| dx or ∫₋₁¹ sin⁵x cos⁴x dx, always check for even/odd functions — the integral of an odd function is directly 0!',
      'Trap 3: In Clairaut’s equation y = px + a/p, the general solution is y = cx + a/c, but if asked for the Singular Solution, eliminating c gives y² = 4ax (a parabola)!'
    ],
    solvedExamples: [
      {
        question: 'Evaluate the definite integral $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} dx$.',
        solution: 'Replacing $x \\to \\frac{\\pi}{2} - x$ transforms $\\sin(\\frac{\\pi}{2}-x) = \\cos x$ and $\\cos(\\frac{\\pi}{2}-x) = \\sin x$.\nThus, $I + I = \\int_0^{\\pi/2} 1 \\, dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.',
        trick: 'Quick Trick: The answer to ∫ₐᵇ f(x) / [f(x) + f(a+b-x)] dx is always (b-a)/2! Here (π/2 - 0)/2 = π/4!'
      },
      {
        question: 'Find the Order and Degree of the differential equation $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k \\frac{d^2 y}{dx^2}$.',
        solution: 'Squaring both sides to remove the fractional power $3/2$:\n$$\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^3 = k^2 \\left(\\frac{d^2 y}{dx^2}\\right)^2$$\nHence, for the highest derivative $d^2y/dx^2$, **Order = 2** and **Degree = 2**.',
        trick: 'Quick Trick: Never count the degree while powers are fractional! First square/cube to eliminate fractional powers, then check the power of the highest derivative!'
      }
    ]
  },
  {
    id: 'M11',
    section: 'math',
    titleHi: 'M11: Vector Analysis — Triple Product, Gradient, Divergence, Curl & Theorems',
    predictedQuestions: 4,
    marksShare: 12,
    priority: 'मध्यम (Medium)',
    committeeFocus: 'The 4 questions from Vector Analysis are usually very clear and formula-based: (1) Scalar/Vector triple product or coplanarity, (2) Directional Derivative, (3) Solenoidal ($\\nabla\\cdot\\mathbf{F}=0$) and Irrotational ($\\nabla\\times\\mathbf{F}=0$) fields, and (4) Results of Gauss’s or Stokes’ Theorem.',
    overview: 'This unit covers dot and cross products, scalar and vector triple products, differentiation of vectors, Gradient, Directional Derivative, Divergence, Curl, and Green’s, Stokes’, and Gauss’s Divergence Theorems.',
    concepts: [
      {
        heading: '1. Vector Algebra, Triple Products & Coplanarity',
        body: 'Three vectors $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$ are coplanar if and only if their scalar triple product $[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}] = \\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c}) = 0$. The volume of a tetrahedron is $\\frac{1}{6}|[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]|$, whereas the volume of a parallelepiped is $|[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]|$.',
        formulas: [
          '\\mathbf{a} \\times (\\mathbf{b} \\times \\mathbf{c}) = (\\mathbf{a}\\cdot\\mathbf{c})\\mathbf{b} - (\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c} \\quad (\\text{BAC − CAB Rule})',
          '[\\mathbf{a}\\times\\mathbf{b} \\;\\; \\mathbf{b}\\times\\mathbf{c} \\;\\; \\mathbf{c}\\times\\mathbf{a}] = [\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]^2',
          '[\\mathbf{a}+\\mathbf{b} \\;\\; \\mathbf{b}+\\mathbf{c} \\;\\; \\mathbf{c}+\\mathbf{a}] = 2[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]',
          '\\text{Torque } \\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}, \\quad \\text{Work } W = \\mathbf{F} \\cdot \\mathbf{d}'
        ]
      },
      {
        heading: '2. Gradient, Divergence & Curl',
        body: 'The gradient $\\nabla\\phi$ of a scalar field $\\phi$ gives a vector normal to the surface $\\phi = c$ and points in the direction of the maximum rate of increase. A vector field $\\mathbf{F}$ is called **Solenoidal** if $\\nabla \\cdot \\mathbf{F} = 0$, and **Irrotational / Conservative** if $\\nabla \\times \\mathbf{F} = \\mathbf{0}$.',
        formulas: [
          '\\text{Directional Derivative} = \\nabla\\phi \\cdot \\hat{\\mathbf{n}} \\quad (\\text{where } \\hat{\\mathbf{n}} = \\frac{\\mathbf{v}}{|\\mathbf{v}|})',
          '\\text{For } \\mathbf{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}, \\; r = |\\mathbf{r}|: \\; \\nabla \\cdot \\mathbf{r} = 3, \\; \\nabla \\times \\mathbf{r} = \\mathbf{0}, \\; \\nabla(r^n) = n r^{n-2} \\mathbf{r}',
          '\\nabla\\cdot(r^n \\mathbf{r}) = (n+3) r^n \\implies \\text{for } n = -3, \\; \\frac{\\mathbf{r}}{r^3} \\text{ is solenoidal!}',
          '\\nabla \\times (\\nabla\\phi) = \\mathbf{0}, \\quad \\nabla \\cdot (\\nabla \\times \\mathbf{F}) = 0'
        ]
      },
      {
        heading: '3. Green’s, Stokes’ & Gauss’s Divergence Theorems',
        body: 'Gauss’s Divergence Theorem converts a surface integral into a volume integral, whereas Stokes’ Theorem converts a line integral into a surface integral (via curl). Green’s Theorem is the 2D special case of Stokes’ Theorem.',
        formulas: [
          '\\text{Gauss Divergence: } \\iint_S \\mathbf{F}\\cdot\\hat{\\mathbf{n}}\\,dS = \\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV',
          '\\text{Stokes’ Theorem: } \\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\hat{\\mathbf{n}}\\,dS',
          '\\text{For a closed surface } S: \\; \\iint_S \\mathbf{r}\\cdot\\hat{\\mathbf{n}}\\,dS = 3V'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: While computing the directional derivative, do not forget to convert the direction vector into a unit vector (n̂ = v/|v|)! Many students compute ∇φ · v directly, which is incorrect.',
      'Trap 2: Solenoidal means div F = 0 and Irrotational means curl F = 0 — never swap them! (Mnemonic: S for Solenoidal = Scalar result = Divergence = 0.)',
      'Trap 3: The value of [i−j  j−k  k−i] is always 0 because (i−j)+(j−k)+(k−i) = 0 (linearly dependent vectors are always coplanar)!'
    ],
    solvedExamples: [
      {
        question: 'If the vector field $\\mathbf{F} = (x + 3y)\\hat{i} + (y - 2z)\\hat{j} + (x + a z)\\hat{k}$ is solenoidal, find the value of $a$.',
        solution: 'For $\\mathbf{F}$ to be solenoidal, $\\nabla \\cdot \\mathbf{F} = 0$.\n$$\\frac{\\partial}{\\partial x}(x+3y) + \\frac{\\partial}{\\partial y}(y-2z) + \\frac{\\partial}{\\partial z}(x+az) = 0$$\n$$1 + 1 + a = 0 \\implies a = -2$$',
        trick: 'Quick Trick: As soon as you see "Solenoidal", differentiate the i-coeff wrt x, j-coeff wrt y, k-coeff wrt z, add them, and set equal to 0!'
      },
      {
        question: 'If $[\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}] = 5$, find the value of $[\\mathbf{a}\\times\\mathbf{b} \\;\\; \\mathbf{b}\\times\\mathbf{c} \\;\\; \\mathbf{c}\\times\\mathbf{a}]$.',
        solution: 'From the standard vector identity:\n$$[\\mathbf{a}\\times\\mathbf{b} \\;\\; \\mathbf{b}\\times\\mathbf{c} \\;\\; \\mathbf{c}\\times\\mathbf{a}] = [\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}]^2 = 5^2 = 25$$',
        trick: 'Quick Trick: The cross-pair triple product is always the square [a b c]² of the original scalar triple product, whereas the sum-pair [a+b b+c c+a] = 2[a b c]!'
      }
    ]
  },
  {
    id: 'M12',
    section: 'math',
    titleHi: 'M12: Statics & Dynamics — Lami, Catenary, Projectile, Radial-Transverse & SHM',
    predictedQuestions: 4,
    marksShare: 12,
    priority: 'उच्च (High)',
    committeeFocus: '100% formula-based questions come from Statics and Dynamics! In particular, Common Catenary ($y = c \\cosh(x/c)$, $s = c\\tan\\psi$, $T = wy$), Lami’s Theorem, Center of Gravity (solid cone $h/4$, solid hemisphere $3a/8$), Projectile Motion, and Radial-Transverse acceleration ($\\ddot{r} - r\\dot{\\theta}^2$) are extremely important.',
    overview: 'Mechanics has two sections: Statics (equilibrium of forces, Lami’s theorem, friction, center of gravity, virtual work, and common catenary) and Dynamics (motion in a plane, projectile motion, radial and transverse velocity-acceleration, tangential and normal acceleration, Simple Harmonic Motion, and elastic impact).',
    concepts: [
      {
        heading: '1. Statics: Lami’s Theorem, Friction, Center of Gravity & Common Catenary',
        body: 'Lami’s Theorem applies to the equilibrium of three coplanar concurrent forces. A Common Catenary is the curve formed by a uniform, heavy, flexible, and inextensible string or chain hanging freely under gravity between two fixed points. At the lowest point (vertex) of the catenary, tension is $T_0 = w c$, and at any point $(x,y)$, tension is $T = w y$ (where $w$ is the weight per unit length).',
        formulas: [
          '\\text{Lami’s Theorem: } \\frac{P}{\\sin\\alpha} = \\frac{Q}{\\sin\\beta} = \\frac{R}{\\sin\\gamma}',
          '\\text{Common Catenary: } y = c\\cosh\\left(\\frac{x}{c}\\right), \\quad s = c\\tan\\psi, \\quad y^2 = c^2 + s^2, \\quad y = c\\sec\\psi, \\quad T = w y',
          '\\text{Center of Gravity (from base): Solid Cone} = \\frac{h}{4}, \\; \\text{Hollow Cone} = \\frac{h}{3}, \\; \\text{Solid Hemisphere} = \\frac{3r}{8}, \\; \\text{Hollow Hemisphere} = \\frac{r}{2}'
        ]
      },
      {
        heading: '2. Dynamics: Projectile Motion, Radial-Transverse & Tangential-Normal Components',
        body: 'The path of a projectile is parabolic. Maximum range is achieved at a projection angle of $45^\\circ$, and equal ranges are obtained for complementary angles $\\theta$ and $90^\\circ - \\theta$. For a particle moving in polar coordinates $(r, \\theta)$, the formulas for radial and transverse acceleration appear directly in UP TGT.',
        formulas: [
          '\\text{Projectile: } T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}, \\quad \\tan\\theta = \\frac{4H}{R}',
          '\\text{Radial Velocity} = \\dot{r}, \\quad \\text{Transverse Velocity} = r\\dot{\\theta}',
          '\\text{Radial Acceleration} = \\ddot{r} - r\\dot{\\theta}^2, \\quad \\text{Transverse Acceleration} = \\frac{1}{r}\\frac{d}{dt}(r^2\\dot{\\theta}) = 2\\dot{r}\\dot{\\theta} + r\\ddot{\\theta}',
          '\\text{Tangential Acceleration} = v\\frac{dv}{ds} = \\ddot{s}, \\quad \\text{Normal Acceleration} = \\frac{v^2}{\\rho}'
        ]
      },
      {
        heading: '3. Simple Harmonic Motion (SHM) & Elastic Impact',
        body: 'In SHM, acceleration is proportional to displacement and directed opposite to it: $\\ddot{x} = -\\mu x$. The time period is $T = \\frac{2\\pi}{\\sqrt{\\mu}}$. In Newton’s law of impact, when two spheres collide directly, the ratio of relative velocities is called the coefficient of restitution $e$ ($0\\le e\\le 1$).',
        formulas: [
          '\\text{SHM Velocity: } v^2 = \\mu(a^2 - x^2), \\quad v_{\\max} = a\\sqrt{\\mu}, \\quad \\text{Time Period } T = \\frac{2\\pi}{\\sqrt{\\mu}}',
          '\\text{Elastic Impact: } v_2 - v_1 = e(u_1 - u_2); \\quad \\text{Height after } n \\text{ bounces on floor} = e^{2n} h'
        ]
      }
    ],
    trapAlerts: [
      'Trap 1: The center of gravity of a solid cone is h/4 from the base and 3h/4 from the vertex; for a hollow cone (conical surface), it is h/3 from the base — read carefully whether the question asks from the base or the vertex!',
      'Trap 2: In the catenary tension formula T = w y, y is the height from the x-axis (directrix), NOT from the vertex (lowest point)! At the vertex, y = c, so T₀ = wc.',
      'Trap 3: When a ball falls vertically onto a floor with coefficient of restitution e, the height after the first bounce is e²h (not e·h, because velocity becomes e times and h ∝ v²)!'
    ],
    solvedExamples: [
      {
        question: 'In a common catenary, the tension at the end is double the tension at the lowest point ($T = 2T_0$). What angle $\\psi$ does the tangent at the end make with the horizontal?',
        solution: 'Since $T = w y$, $T_0 = w c$, and $y = c \\sec\\psi$:\n$$T = T_0 \\sec\\psi \\implies 2T_0 = T_0 \\sec\\psi \\implies \\sec\\psi = 2 \\implies \\cos\\psi = \\frac{1}{2} \\implies \\psi = 60^\\circ$$',
        trick: 'Quick Trick: Remember T = T₀ sec ψ in a catenary! If tension is n-times ⇒ sec ψ = n ⇒ cos ψ = 1/n. Double tension means cos ψ = 1/2 ⇒ 60°!'
      },
      {
        question: 'If the horizontal range of a projectile is $4\\sqrt{3}$ times its maximum height, find the angle of projection.',
        solution: 'From the standard relation $R \\tan\\theta = 4H$:\n$$\\tan\\theta = \\frac{4H}{R} = \\frac{4H}{4\\sqrt{3}H} = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$$',
        trick: 'Quick Trick: One golden formula in Projectile motion: R tan θ = 4H! Just plug in the values and immediately get θ!'
      }
    ]
  }
];
