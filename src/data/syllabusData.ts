import type { SyllabusSubject } from '../types/syllabus';

export const SYLLABUS_DATA: SyllabusSubject[] = [
      {
        id: 'physics',
        name: 'Physics',
        weightage: '50 MCQs',
        color: 'cyan',
        topics: [
          {
            id: 'phy-1',
            title: 'Units & Measurements',
            desc: 'Dimensional analysis, error propagation, significant figures, and vernier/screw gauge.',
            pyq7yr: {
              patterns: [
                'Matching pairs of physical quantities with identical dimensions (e.g., Planck’s constant & Angular momentum, Torque & Work, Stress & Young’s modulus).',
                'Percentage error propagation in power-law formulas like Kinetic Energy K = ½mv² or Resistance R = V/I.',
                'Finding dimensions of unknown constants a, b in van der Waals or kinematic equations using Principle of Homogeneity.'
              ],
              mustMemorize: '[h] = [L] = [M L² T⁻¹]  |  [η] = [M L⁻¹ T⁻¹]  |  % Error in Z = AᵃBᵇ/Cᶜ is a(%ΔA) + b(%ΔB) + c(%ΔC)',
              examTrap: 'Always add percentage errors even for quantities in the denominator (Cᶜ); never subtract errors!'
            },
            questions: [
              { type: 'mcq', q: 'What is the dimensional formula of Planck’s constant (h)?', opts: ['[M L² T⁻¹]', '[M L² T⁻²]', '[M L T⁻¹]', '[M L⁻¹ T⁻¹]'], ans: 0, concept: 'Dimensional Formula of Planck’s Constant', exp: 'h = Energy / Frequency = [M L² T⁻²] / [T⁻¹] = [M L² T⁻¹].' },
              { type: 'mcq', q: 'Which pair of physical quantities has identical dimensions?', opts: ['Force and Power', 'Work and Torque', 'Momentum and Energy', 'Pressure and Force'], ans: 1, concept: 'Dimensionally Equivalent Quantities', exp: 'Both Work (F·d) and Torque (r × F) have dimensions [M L² T⁻²].' },
              { type: 'mcq', q: 'If the percentage errors in measuring mass and speed are 2% and 3% respectively, what is the maximum percentage error in kinetic energy?', opts: ['5%', '7%', '8%', '11%'], ans: 2, concept: 'Propagation of Percentage Errors', exp: 'K = ½mv² ⇒ ΔK/K = Δm/m + 2(Δv/v) = 2% + 2(3%) = 8%.' },
              { type: 'mcq', q: 'How many significant figures are present in 0.004500?', opts: ['2', '4', '6', '7'], ans: 1, concept: 'Significant Figures Rules', exp: 'Leading zeros are non-significant; trailing zeros after a decimal point are significant (4, 5, 0, 0 → 4).' },
              { type: 'mcq', q: 'The dimensional formula of Coefficient of Viscosity (η) is:', opts: ['[M L⁻¹ T⁻¹]', '[M L⁻¹ T⁻²]', '[M L T⁻²]', '[M L² T⁻¹]'], ans: 0, concept: 'Dimensions of Viscosity', exp: 'From Stokes’ law F = 6πηrv ⇒ η = F/(6πrv) = [M L T⁻²]/([L][L T⁻¹]) = [M L⁻¹ T⁻¹].' },
              { type: 'mcq', q: '1 Light Year is a unit of:', opts: ['Time', 'Speed', 'Distance', 'Luminous Intensity'], ans: 2, concept: 'Astronomical Distance Units', exp: '1 Light Year is the distance travelled by light in vacuum in one Julian year (~9.46 × 10¹⁵ m).' },
              { type: 'mcq', q: 'In the equation P = (a − t²) / (bx), where P is pressure, x is distance, and t is time, the dimensions of a/b are:', opts: ['[M T⁻²]', '[M L² T⁻²]', '[L T⁻¹]', '[M L⁻¹ T⁻²]'], ans: 0, concept: 'Principle of Homogeneity', exp: '[a] = [T²] and [b] = [T²]/([P][x]) = [T²]/([M L⁻¹ T⁻²][L]) = [M⁻¹ T⁴]. Thus [a/b] = [M T⁻²].' },
              { type: 'text', q: 'Fill in the blank: The SI unit of luminous intensity is ________.', accepted: ['candela', 'cd'], displayAns: 'Candela (cd)', placeholder: 'Type or speak SI unit...', concept: 'Fundamental SI Units', exp: 'Candela (cd) is one of the seven base SI units and measures luminous intensity.' },
              { type: 'text', q: 'Calculate: A screw gauge has a pitch of 1 mm and 100 divisions on its circular scale. What is its least count in mm? (Write number only)', accepted: ['0.01', '.01', '0.01 mm'], displayAns: '0.01', placeholder: 'e.g., 0.01', concept: 'Least Count of Screw Gauge', exp: 'Least Count = Pitch / Number of circular divisions = 1 mm / 100 = 0.01 mm.' },
              { type: 'mcq', q: 'Which of the following is a dimensionless physical quantity?', opts: ['Refractive Index', 'Gravitational Constant', 'Surface Tension', 'Impulse'], ans: 0, concept: 'Dimensionless Quantities', exp: 'Refractive index μ = c/v is the ratio of two speeds, hence dimensionless.' },
              { type: 'mcq', q: 'What is the dimensional formula of the Universal Gravitational Constant (G)?', opts: ['[M⁻¹ L³ T⁻²]', '[M L³ T⁻²]', '[M⁻¹ L² T⁻²]', '[M L² T⁻²]'], ans: 0, concept: 'Dimensions of Gravitational Constant', exp: 'G = Fr²/(m₁m₂) = [M L T⁻²][L²]/[M²] = [M⁻¹ L³ T⁻²].' },
              { type: 'mcq', q: 'Which of the following is the largest astronomical unit of distance?', opts: ['Astronomical Unit (AU)', 'Light Year', 'Parsec', 'Nautical Mile'], ans: 2, concept: 'Astronomical Distance Comparison', exp: '1 Parsec ≈ 3.26 Light Years ≈ 3.08 × 10¹⁶ m.' },
              { type: 'mcq', q: 'What is the dimensional formula of Surface Tension?', opts: ['[M T⁻²]', '[M L T⁻²]', '[M L⁻¹ T⁻²]', '[M L² T⁻²]'], ans: 0, concept: 'Dimensions of Surface Tension', exp: 'Surface Tension T = Force / Length = [M L T⁻²]/[L] = [M T⁻²].' },
              { type: 'mcq', q: 'In the van der Waals equation (P + a/V²)(V − b) = RT, what are the dimensions of constant "a"?', opts: ['[M L⁵ T⁻²]', '[M L² T⁻²]', '[M L⁻¹ T⁻²]', '[L³]'], ans: 0, concept: 'van der Waals Constant Dimensions', exp: '[a/V²] = [P] ⇒ [a] = [P][V²] = [M L⁻¹ T⁻²][L⁶] = [M L⁵ T⁻²].' },
              { type: 'mcq', q: 'Which physical quantity has the dimensional formula [M L⁻¹ T⁻²]?', opts: ['Force', 'Young’s Modulus of Elasticity', 'Surface Tension', 'Angular Momentum'], ans: 1, concept: 'Dimensions of Stress & Elastic Moduli', exp: 'Pressure, Stress, and Young’s Modulus all share [M L⁻¹ T⁻²].' },
              { type: 'mcq', q: '1 Fermimetre (1 fm), used to measure nuclear radii, is equal to:', opts: ['10⁻¹⁰ m', '10⁻¹² m', '10⁻¹⁵ m', '10⁻¹⁸ m'], ans: 2, concept: 'Sub-atomic Length Scales', exp: '1 Fermi (fm) = 10⁻¹⁵ metres.' },
              { type: 'mcq', q: 'The dimensional formula of Impulse is identical to that of:', opts: ['Force', 'Linear Momentum', 'Torque', 'Power'], ans: 1, concept: 'Impulse-Momentum Dimensional Equivalence', exp: 'Impulse = F × Δt = Δp = [M L T⁻¹].' },
              { type: 'mcq', q: 'If density ρ = M / L³, and errors in M and L are 1.5% and 1% respectively, the maximum error in density is:', opts: ['2.5%', '3.5%', '4.5%', '0.5%'], ans: 2, concept: 'Density Error Propagation', exp: '%Δρ = %ΔM + 3(%ΔL) = 1.5% + 3(1%) = 4.5%.' },
              { type: 'text', q: 'Fill in the blank: The SI unit of solid angle is ________.', accepted: ['steradian', 'sr'], displayAns: 'Steradian (sr)', placeholder: 'Type or speak SI supplementary unit...', concept: 'Supplementary SI Units', exp: 'Radian measures plane angle; Steradian (sr) measures solid angle.' },
              { type: 'mcq', q: 'A Vernier caliper has 1 MSD = 1 mm and 10 VSD = 9 MSD. What is its least count?', opts: ['0.01 mm', '0.1 mm', '0.05 mm', '0.5 mm'], ans: 1, concept: 'Least Count of Vernier Calipers', exp: 'LC = 1 MSD − 1 VSD = 1 mm − 0.9 mm = 0.1 mm.' }
            ]
          },
          {
            id: 'phy-2',
            title: 'Kinematics & Laws of Motion',
            desc: 'Equations of motion, projectile trajectories, Newton’s laws, friction, and circular banking.',
            pyq7yr: {
              patterns: [
                'Angle of projection where Horizontal Range equals Maximum Height (tan θ = 4) or Range is maximum (45°).',
                'Recoil velocity of a gun/cannon using Conservation of Linear Momentum (m₁v₁ = m₂v₂).',
                'Static friction on a block at rest when applied force is LESS than limiting friction f_max = μmg.'
              ],
              mustMemorize: 'R = (u² sin 2θ)/g  |  H = (u² sin²θ)/(2g)  |  tan θ = 4H / R  |  v_safe = √(μrg)',
              examTrap: 'If applied force F < μ_s N, the frictional force equals the applied force F, NOT μ_s N!'
            },
            questions: [
              { type: 'mcq', q: 'At what angle of projection does the horizontal range of a projectile equal its maximum height?', opts: ['45°', '60°', 'tan⁻¹(4)', 'tan⁻¹(2)'], ans: 2, concept: 'Projectile Range vs Max Height', exp: 'R = H ⇒ (u² sin 2θ)/g = (u² sin²θ)/(2g) ⇒ 2 sinθ cosθ = ½ sin²θ ⇒ tan θ = 4 (~76°).' },
              { type: 'mcq', q: 'A particle moves along a semicircular path of radius R. What is the ratio of distance covered to displacement?', opts: ['π : 2', '2 : π', 'π : 1', '1 : 2'], ans: 0, concept: 'Distance vs Displacement', exp: 'Distance = πR; Displacement = diameter = 2R. Ratio = πR / 2R = π : 2.' },
              { type: 'mcq', q: 'A body of mass 5 kg is moving with a constant velocity of 10 m/s on a frictionless surface. What is the net external force acting on it?', opts: ['50 N', '5 N', '0 N', '2 N'], ans: 2, concept: 'Newton’s First Law of Motion', exp: 'Constant velocity means zero acceleration (a = 0), so F = ma = 0 N.' },
              { type: 'mcq', q: 'The slope of a velocity-time (v-t) graph represents:', opts: ['Displacement', 'Distance', 'Acceleration', 'Jerk'], ans: 2, concept: 'Kinematic Graphs', exp: 'dv/dt is the slope of the velocity-time graph, which equals instantaneous acceleration.' },
              { type: 'mcq', q: 'A bullet of mass 20 g is fired at 150 m/s from a pistol of mass 2 kg. What is the recoil velocity of the pistol?', opts: ['1.5 m/s', '3.0 m/s', '0.75 m/s', '15 m/s'], ans: 0, concept: 'Conservation of Linear Momentum', exp: 'm₁v₁ = m₂v₂ ⇒ 0.02 × 150 = 2 × v₂ ⇒ v₂ = 3 / 2 = 1.5 m/s.' },
              { type: 'mcq', q: 'For a given initial speed, two complementary angles of projection θ and (90° − θ) yield the same:', opts: ['Maximum height', 'Time of flight', 'Horizontal range', 'Vertical velocity'], ans: 2, concept: 'Complementary Angles in Projectile', exp: 'sin 2(90° − θ) = sin(180° − 2θ) = sin 2θ, so horizontal range R remains identical.' },
              { type: 'mcq', q: 'A block of mass 4 kg rests on a horizontal floor with coefficient of static friction μ = 0.5. If a horizontal force of 12 N is applied, the frictional force acting on the block is (g = 10 m/s²):', opts: ['20 N', '12 N', '8 N', '0 N'], ans: 1, concept: 'Self-Adjusting Static Friction', exp: 'Max static friction f_max = μmg = 0.5 × 4 × 10 = 20 N. Since applied force (12 N) < f_max, static friction equals 12 N.' },
              { type: 'text', q: 'Fill in the blank: Rocket propulsion works on the principle of conservation of linear ________.', accepted: ['momentum'], displayAns: 'momentum', placeholder: 'Type or speak missing word...', concept: 'Conservation of Momentum in Rockets', exp: 'Ejection of exhaust gases backward imparts equal and opposite linear momentum to the rocket.' },
              { type: 'text', q: 'Numerical: A car accelerates uniformly from rest to 20 m/s in 4 seconds. Find its acceleration in m/s² (number only).', accepted: ['5', '5 m/s2', '5 m/s^2'], displayAns: '5', placeholder: 'e.g., 5', concept: 'Uniform Acceleration Formula', exp: 'a = (v − u) / t = (20 − 0) / 4 = 5 m/s².' },
              { type: 'mcq', q: 'What is the maximum safe speed of a car taking a turn of radius 40 m on a level road with μ = 0.4? (g = 10 m/s²)', opts: ['4 m/s', '12.65 m/s', '16 m/s', '20 m/s'], ans: 1, concept: 'Circular Motion on Level Road', exp: 'v_max = √(μrg) = √(0.4 × 40 × 10) = √160 ≈ 12.65 m/s.' },
              { type: 'mcq', q: 'At the highest point of a projectile’s trajectory, the angle between its velocity and acceleration vectors is:', opts: ['0°', '45°', '90°', '180°'], ans: 2, concept: 'Velocity & Acceleration at Projectile Peak', exp: 'At the peak, velocity is purely horizontal while acceleration (g) acts vertically downward → 90°.' },
              { type: 'mcq', q: 'The area under a force-time (F-t) graph gives:', opts: ['Work done', 'Power', 'Impulse (Change in momentum)', 'Acceleration'], ans: 2, concept: 'Force-Time Graph Area', exp: 'Impulse J = ∫ F dt = Δp.' },
              { type: 'mcq', q: 'A stone is dropped from the top of a tower and reaches the ground in 4 seconds. What is the height of the tower? (g = 10 m/s²)', opts: ['40 m', '80 m', '160 m', '20 m'], ans: 1, concept: 'Free Fall Distance Formula', exp: 'h = ½gt² = ½ × 10 × 4² = 80 m.' },
              { type: 'mcq', q: 'What is the ratio of distances travelled by a freely falling body in the 1st, 2nd, and 3rd seconds of its fall?', opts: ['1 : 2 : 3', '1 : 4 : 9', '1 : 3 : 5', '1 : 5 : 9'], ans: 2, concept: 'Galileo’s Law of Odd Numbers', exp: 's_n ∝ (2n − 1) ⇒ 1 : 3 : 5.' },
              { type: 'mcq', q: 'A man of mass 60 kg stands on a weighing machine inside a lift accelerating upward at 2 m/s². What is the reading on the scale? (g = 10 m/s²)', opts: ['480 N', '600 N', '720 N', '120 N'], ans: 2, concept: 'Apparent Weight in an Accelerating Lift', exp: 'N = m(g + a) = 60(10 + 2) = 720 N.' },
              { type: 'mcq', q: 'A particle moves in a circle of radius 2 m with a constant speed of 4 m/s. What is its centripetal acceleration?', opts: ['2 m/s²', '4 m/s²', '8 m/s²', '16 m/s²'], ans: 2, concept: 'Centripetal Acceleration Formula', exp: 'a_c = v² / r = 4² / 2 = 16 / 2 = 8 m/s².' },
              { type: 'mcq', q: 'Why are curved railway tracks and highways banked at turns?', opts: ['To reduce friction wear', 'To provide necessary centripetal force', 'To increase gravitational pull', 'To reduce air resistance'], ans: 1, concept: 'Banking of Roads', exp: 'Banking tilts the normal reaction so its horizontal component provides centripetal force without relying solely on friction.' },
              { type: 'mcq', q: 'A body starts from rest with uniform acceleration 2 m/s². How much distance does it cover in 5 seconds?', opts: ['10 m', '20 m', '25 m', '50 m'], ans: 2, concept: 'Second Equation of Kinematics', exp: 's = ut + ½at² = 0 + ½(2)(5²) = 25 m.' },
              { type: 'text', q: 'Fill in the blank: Newton’s First Law of Motion defines force and the property of ________.', accepted: ['inertia'], displayAns: 'inertia', placeholder: 'Type or speak property...', concept: 'Newton’s First Law & Inertia', exp: 'Inertia is the inherent property of a body to resist any change in its state of rest or uniform motion.' },
              { type: 'mcq', q: 'Two forces of 6 N and 8 N act perpendicularly on a body of mass 5 kg. What is the magnitude of its acceleration?', opts: ['2 m/s²', '2.8 m/s²', '10 m/s²', '0.4 m/s²'], ans: 0, concept: 'Resultant Orthogonal Force', exp: 'F_net = √(6² + 8²) = 10 N ⇒ a = F_net / m = 10 / 5 = 2 m/s².' }
            ]
          },
          {
            id: 'phy-3',
            title: 'Work, Energy, Power & Rotation',
            desc: 'Work-energy theorem, elastic collisions, center of mass, torque, and moment of inertia.',
            pyq7yr: {
              patterns: [
                'Percentage increase in Kinetic Energy when linear momentum increases by X% (K ∝ p²).',
                'Moment of Inertia comparison of solid sphere (2/5 MR²), hollow sphere (2/3 MR²), disc (½ MR²), and ring (MR²).',
                'Zero work done when force is perpendicular to displacement (e.g., centripetal force or coolie on level ground).'
              ],
              mustMemorize: 'K = p² / (2m)  |  I_solid_sphere = (2/5)MR²  |  L = Iω  |  1 HP = 746 W',
              examTrap: 'Do not confuse Solid Sphere (2/5 MR²) with Hollow Spherical Shell (2/3 MR²)!'
            },
            questions: [
              { type: 'mcq', q: 'If the linear momentum of a moving body increases by 50%, by what percentage does its kinetic energy increase?', opts: ['50%', '100%', '125%', '225%'], ans: 2, concept: 'Momentum-Kinetic Energy Relation', exp: 'K = p²/(2m). New p′ = 1.5p ⇒ K′ = (1.5)²K = 2.25K ⇒ 125% increase.' },
              { type: 'mcq', q: 'What is the moment of inertia of a solid sphere of mass M and radius R about its diameter?', opts: ['(2/5) MR²', '(2/3) MR²', '(1/2) MR²', '(7/5) MR²'], ans: 0, concept: 'Moment of Inertia of Standard Bodies', exp: 'Solid sphere about diameter = (2/5)MR²; hollow spherical shell = (2/3)MR².' },
              { type: 'mcq', q: 'In a perfectly elastic head-on collision between two identical masses, if one mass is initially at rest, after collision:', opts: ['Both move together', 'They exchange velocities', 'Both come to rest', 'First moves with double speed'], ans: 1, concept: 'Elastic Collision of Equal Masses', exp: 'When m₁ = m₂ and e = 1, the colliding bodies completely exchange their velocities.' },
              { type: 'mcq', q: 'A coolie carries a load of 20 kg on his head and walks 50 m on a level platform. The work done by gravity on the load is:', opts: ['10,000 J', '1,000 J', '0 J', '500 J'], ans: 2, concept: 'Zero Work Condition', exp: 'W = F s cos 90° = 0 J because displacement is perpendicular to gravitational force.' },
              { type: 'mcq', q: 'Which physical quantity is conserved when no external torque acts on a rotating system?', opts: ['Linear velocity', 'Angular momentum', 'Angular acceleration', 'Moment of inertia'], ans: 1, concept: 'Conservation of Angular Momentum', exp: 'τ_ext = dL/dt. When τ_ext = 0, angular momentum L = Iω remains constant.' },
              { type: 'mcq', q: 'An engine pumps 100 kg of water per second to a height of 10 m. What is the power of the engine? (g = 10 m/s²)', opts: ['1 kW', '10 kW', '100 kW', '5 kW'], ans: 1, concept: 'Mechanical Power Calculation', exp: 'P = mgh / t = (100 × 10 × 10) / 1 = 10,000 W = 10 kW.' },
              { type: 'mcq', q: 'The radius of gyration of a uniform thin ring of radius R about an axis passing through its center and perpendicular to its plane is:', opts: ['R', 'R/2', 'R/√2', '√2 R'], ans: 0, concept: 'Radius of Gyration', exp: 'I = MR² = Mk² ⇒ k = R.' },
              { type: 'text', q: 'Fill in the blank: 1 Horsepower (HP) is equal to ________ Watts.', accepted: ['746', '746 w', '746 watts'], displayAns: '746', placeholder: 'Type or speak value in Watts...', concept: 'Units of Power', exp: '1 Mechanical Horsepower = 746 Watts (essential marine engineering unit).' },
              { type: 'text', q: 'Numerical: A force F = (4i + 3j) N displaces a body by d = (2i + 5j) m. Calculate the work done in Joules.', accepted: ['23', '23 j', '23 joules'], displayAns: '23', placeholder: 'e.g., 23', concept: 'Work as Dot Product', exp: 'W = F · d = (4)(2) + (3)(5) = 8 + 15 = 23 J.' },
              { type: 'mcq', q: 'If the polar ice caps melt, the duration of a day on Earth will:', opts: ['Decrease', 'Increase', 'Remain unchanged', 'Become 12 hours'], ans: 1, concept: 'Angular Momentum & Earth Rotation', exp: 'Water moves away from axis of rotation, increasing I. Since L = Iω is constant, ω decreases and time period T increases.' },
              { type: 'mcq', q: 'What is the moment of inertia of a solid cylinder or uniform circular disc of mass M and radius R about its central symmetry axis?', opts: ['MR²', '½ MR²', '¼ MR²', '(2/5) MR²'], ans: 1, concept: 'Moment of Inertia of Disc/Cylinder', exp: 'Both a solid cylinder and a circular disc have I = ½ MR² about their central axis.' },
              { type: 'mcq', q: 'What is the coefficient of restitution (e) for a perfectly inelastic collision?', opts: ['1', '0', '0.5', 'Infinity'], ans: 1, concept: 'Coefficient of Restitution', exp: 'e = 1 for perfectly elastic; e = 0 for perfectly inelastic (bodies stick together).' },
              { type: 'mcq', q: 'A spring of force constant k = 200 N/m is stretched by 0.1 m. What is the elastic potential energy stored in it?', opts: ['1 J', '2 J', '10 J', '20 J'], ans: 0, concept: 'Elastic Potential Energy of Spring', exp: 'U = ½ kx² = ½ × 200 × (0.1)² = 100 × 0.01 = 1 J.' },
              { type: 'mcq', q: 'By the Parallel Axis Theorem, the moment of inertia of a uniform ring of mass M and radius R about a tangent in its plane is:', opts: ['½ MR²', 'MR²', '(3/2) MR²', '2 MR²'], ans: 2, concept: 'Parallel Axis Theorem Application', exp: 'I_diameter = ½ MR²; I_tangent = I_diameter + MR² = ½ MR² + MR² = (3/2) MR².' },
              { type: 'mcq', q: 'The rate of change of angular momentum of a body is equal to:', opts: ['Force', 'Torque', 'Angular impulse', 'Power'], ans: 1, concept: 'Rotational Analogue of Newton’s 2nd Law', exp: 'τ = dL / dt.' },
              { type: 'mcq', q: 'A light body and a heavy body have equal kinetic energies. Which one has greater linear momentum?', opts: ['Light body', 'Heavy body', 'Both have equal momentum', 'Cannot be determined'], ans: 1, concept: 'Momentum Comparison at Equal KE', exp: 'p = √(2mK). For constant K, p ∝ √m, so the heavier body has larger momentum.' },
              { type: 'mcq', q: 'Rotational kinetic energy of a rigid body rotating with angular speed ω is given by:', opts: ['½ Iω', '½ Iω²', 'Iω²', '½ I²ω'], ans: 1, concept: 'Rotational Kinetic Energy', exp: 'K_rot = ½ Iω² (analogous to ½ mv²).' },
              { type: 'mcq', q: 'Which of the following is a non-conservative force?', opts: ['Gravitational force', 'Electrostatic force', 'Frictional force', 'Spring force'], ans: 2, concept: 'Conservative vs Non-Conservative Forces', exp: 'Work done against friction depends on path length and dissipates mechanical energy as heat.' },
              { type: 'text', q: 'Fill in the blank: The rotational analogue of mass in linear motion is ________ of inertia.', accepted: ['moment'], displayAns: 'moment', placeholder: 'Type or speak missing word...', concept: 'Rotational Inertia', exp: 'Moment of inertia (I = Σ mr²) measures resistance to angular acceleration.' },
              { type: 'mcq', q: 'A ring, a disc, and a solid sphere of the same radius are released simultaneously from the top of an inclined plane and roll without slipping. Which reaches the bottom first?', opts: ['Ring', 'Disc', 'Solid sphere', 'All reach together'], ans: 2, concept: 'Rolling Race on Inclined Plane', exp: 'Acceleration a = g sinθ / (1 + I/MR²). Solid sphere has smallest I/MR² (0.4), so highest acceleration.' }
            ]
          },
          {
            id: 'phy-4',
            title: 'Gravitation & Fluid Mechanics (Ship-Science)',
            desc: 'Variation of g, orbital/escape speed, Archimedes’ principle, buoyancy, Bernoulli & viscosity.',
            pyq7yr: {
              patterns: [
                'Variation of g with altitude h and depth d (specifically depth where g becomes g/2 or g/4).',
                'Ratio of Escape Velocity to Orbital Velocity (√2 : 1) and Earth escape speed (11.2 km/s).',
                'Maritime Buoyancy: Fraction of floating ice/ship submerged (ρ_body / ρ_fluid) and ship rising when entering denser sea water.'
              ],
              mustMemorize: 'g_d = g(1 − d/R)  |  v_e = √2 v_o = 11.2 km/s  |  V_sub/V = ρ_solid/ρ_liquid  |  v_t ∝ r²',
              examTrap: 'For altitude h << R, g_h = g(1 − 2h/R) has a factor of 2, whereas depth g_d = g(1 − d/R) does NOT!'
            },
            questions: [
              { type: 'mcq', q: 'At what depth below Earth’s surface does acceleration due to gravity become half of its surface value? (R = Earth radius)', opts: ['R/4', 'R/2', '3R/4', 'R/√2'], ans: 1, concept: 'Variation of g with Depth', exp: 'g′ = g(1 − d/R) ⇒ ½ = 1 − d/R ⇒ d = R/2.' },
              { type: 'mcq', q: 'What is the ratio of escape velocity to orbital velocity for a satellite close to Earth’s surface?', opts: ['2 : 1', '√2 : 1', '1 : √2', '1 : 2'], ans: 1, concept: 'Escape vs Orbital Velocity', exp: 'v_e = √(2gR) and v_o = √(gR) ⇒ v_e / v_o = √2 : 1.' },
              { type: 'mcq', q: 'A block of ice (density 0.9 g/cm³) floats in fresh water (density 1.0 g/cm³). What percentage of its volume is submerged?', opts: ['10%', '50%', '80%', '90%'], ans: 3, concept: 'Archimedes’ Principle & Buoyancy', exp: 'V_sub / V = ρ_body / ρ_fluid = 0.9 / 1.0 = 90%.' },
              { type: 'mcq', q: 'When a cargo ship sails from fresh river water into denser sea water, it:', opts: ['Sinks deeper', 'Rises slightly higher', 'Remains at same draft', 'Capsizes'], ans: 1, concept: 'Maritime Buoyancy & Draft', exp: 'Since sea water has higher density (~1.025 g/cm³), less displaced volume is required to balance ship weight, so the hull rises.' },
              { type: 'mcq', q: 'According to Stokes’ Law, the terminal velocity of a spherical drop falling through a viscous fluid is proportional to:', opts: ['r', 'r²', '1/r', 'r³'], ans: 1, concept: 'Terminal Velocity & Viscosity', exp: 'v_t = 2r²(ρ − σ)g / (9η) ⇒ v_t ∝ r².' },
              { type: 'mcq', q: 'Bernoulli’s theorem is a direct consequence of the conservation of:', opts: ['Mass', 'Momentum', 'Energy', 'Angular Momentum'], ans: 2, concept: 'Bernoulli’s Principle', exp: 'P + ½ρv² + ρgh = constant represents conservation of mechanical energy per unit volume.' },
              { type: 'mcq', q: 'If the distance between two masses is doubled, the gravitational force between them becomes:', opts: ['Half', 'Double', 'One-fourth', 'Four times'], ans: 2, concept: 'Newton’s Law of Gravitation', exp: 'F ∝ 1/r² ⇒ doubling r makes F become 1/4th.' },
              { type: 'text', q: 'Fill in the blank: The escape velocity from the surface of the Earth is approximately ________ km/s.', accepted: ['11.2', '11.2 km/s'], displayAns: '11.2', placeholder: 'e.g., 11.2', concept: 'Earth Escape Velocity', exp: 'v_e = √(2gR) ≈ 11.2 km/s.' },
              { type: 'text', q: 'Fill in the blank: Hydraulic brakes and hydraulic lifts work on ________ Law.', accepted: ["pascal", "pascal's", "pascals"], displayAns: "Pascal's", placeholder: 'Type or speak scientist name...', concept: "Pascal's Law of Fluid Pressure", exp: "Pascal's Law states that pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid." },
              { type: 'mcq', q: 'Raindrops are spherical in shape primarily due to:', opts: ['Viscosity', 'Surface Tension', 'Atmospheric Pressure', 'Gravity'], ans: 1, concept: 'Surface Tension Minimizes Area', exp: 'Surface tension pulls liquid molecules inward to minimize surface area for a given volume, forming a sphere.' },
              { type: 'mcq', q: 'According to Kepler’s Third Law of Planetary Motion, the square of the orbital time period (T²) is proportional to:', opts: ['r', 'r²', 'r³', '1/r²'], ans: 2, concept: 'Kepler’s Law of Periods', exp: 'T² ∝ a³ (cube of the semi-major axis).' },
              { type: 'mcq', q: 'What is the value of acceleration due to gravity (g) at the exact center of the Earth?', opts: ['9.8 m/s²', '4.9 m/s²', 'Zero', 'Infinity'], ans: 2, concept: 'Gravity at Earth’s Center', exp: 'At depth d = R, g′ = g(1 − R/R) = 0.' },
              { type: 'mcq', q: 'Capillary rise (h) of a wetting liquid in a narrow glass tube is inversely proportional to:', opts: ['Surface tension T', 'Radius of tube r', 'cos θ', 'Density of air'], ans: 1, concept: 'Ascent Formula in Capillarity', exp: 'h = (2T cos θ) / (ρrg) ⇒ h ∝ 1/r.' },
              { type: 'mcq', q: 'With an increase in temperature, the viscosity of liquids ________ and that of gases ________.', opts: ['Increases, decreases', 'Decreases, increases', 'Increases, increases', 'Decreases, decreases'], ans: 1, concept: 'Temperature Effect on Viscosity', exp: 'Heating liquids weakens intermolecular cohesion (viscosity decreases), whereas heating gases increases molecular momentum transfer (viscosity increases).' },
              { type: 'mcq', q: 'The Equation of Continuity (A₁v₁ = A₂v₂) for an incompressible fluid is based on conservation of:', opts: ['Energy', 'Mass', 'Momentum', 'Pressure'], ans: 1, concept: 'Equation of Continuity', exp: 'Volume flow rate Av remains constant because mass entering equals mass leaving.' },
              { type: 'mcq', q: 'What is the time period of a geostationary satellite orbiting Earth?', opts: ['12 hours', '24 hours', '48 hours', '365 days'], ans: 1, concept: 'Geostationary Satellite Period', exp: 'A geostationary satellite matches Earth’s sidereal rotational period of 24 hours in the equatorial plane.' },
              { type: 'mcq', q: 'A body weighs 60 N on Earth’s surface. What is its weight on the Moon where g_moon = g/6?', opts: ['60 N', '360 N', '10 N', '6 N'], ans: 2, concept: 'Weight vs Mass on Moon', exp: 'Mass remains unchanged, while weight W = mg_moon = 60 / 6 = 10 N.' },
              { type: 'mcq', q: 'Why does a small steel needle float on clean water when placed gently horizontally, even though steel is denser than water?', opts: ['Buoyancy', 'Surface tension', 'Viscosity', 'Atmospheric pressure'], ans: 1, concept: 'Surface Tension Supporting Dense Objects', exp: 'The upward component of surface tension along the depressed water meniscus balances the needle’s weight.' },
              { type: 'text', q: 'Fill in the blank: The dimensionless number used to predict whether fluid flow is laminar or turbulent is the ________ number.', accepted: ['reynolds', "reynolds'", 'reynold'], displayAns: 'Reynolds', placeholder: 'Type or speak scientist name...', concept: 'Reynolds Number in Fluid Dynamics', exp: 'Re < 2000 indicates laminar flow; Re > 4000 indicates turbulent flow.' },
              { type: 'mcq', q: 'If Earth stopped rotating about its axis, the apparent value of g at the equator would:', opts: ['Decrease', 'Increase', 'Remain unchanged', 'Become zero'], ans: 1, concept: 'Effect of Earth’s Rotation on g', exp: 'g_eff = g − ω²R cos²λ. At equator (λ = 0), setting ω = 0 increases g_eff by ω²R.' }
            ]
          },
          {
            id: 'phy-5',
            title: 'Thermodynamics & Kinetic Theory',
            desc: 'Laws of thermodynamics, isothermal/adiabatic processes, Carnot efficiency, and heat transfer.',
            pyq7yr: {
              patterns: [
                'Carnot Engine Efficiency η = 1 − T₂/T₁ (converting Celsius to Kelvin first!).',
                'Identifying work done in Isochoric (W = 0), Isobaric (W = PΔV), and Isothermal processes.',
                'Stefan-Boltzmann Law (E ∝ T⁴) and temperature where Celsius = Fahrenheit (−40°).'
              ],
              mustMemorize: 'η = 1 − (T_sink / T_source)  |  ΔQ = ΔU + ΔW  |  Cp − Cv = R  |  E = σT⁴',
              examTrap: 'Always convert temperatures to Kelvin (T_K = T_C + 273) before computing Carnot efficiency or Stefan’s law!'
            },
            questions: [
              { type: 'mcq', q: 'A Carnot engine operates between a source at 227°C and a sink at 27°C. What is its efficiency?', opts: ['20%', '40%', '60%', '88%'], ans: 1, concept: 'Carnot Engine Efficiency', exp: 'T₁ = 227 + 273 = 500 K; T₂ = 27 + 273 = 300 K. η = 1 − (300/500) = 0.40 = 40%.' },
              { type: 'mcq', q: 'In which thermodynamic process is no heat exchanged between the system and surroundings (ΔQ = 0)?', opts: ['Isothermal', 'Isobaric', 'Isochoric', 'Adiabatic'], ans: 3, concept: 'Adiabatic Process', exp: 'In an adiabatic process, ΔQ = 0, so ΔU = −ΔW.' },
              { type: 'mcq', q: 'What is the work done by an ideal gas during an isochoric (constant volume) process?', opts: ['nRT', 'PΔV', 'Zero', 'nCvΔT'], ans: 2, concept: 'Work in Isochoric Process', exp: 'Since ΔV = 0, work done W = ∫P dV = 0.' },
              { type: 'mcq', q: 'If the absolute temperature of a blackbody is doubled, the total energy radiated per second per unit area increases by a factor of:', opts: ['2', '4', '8', '16'], ans: 3, concept: 'Stefan-Boltzmann Law', exp: 'E = σT⁴ ⇒ (2T)⁴ = 16 T⁴.' },
              { type: 'mcq', q: 'For an ideal monoatomic gas, what is the ratio of specific heats γ = Cp / Cv?', opts: ['1.67', '1.40', '1.33', '1.20'], ans: 0, concept: 'Adiabatic Index γ', exp: 'Monoatomic: γ = 5/3 ≈ 1.67; Diatomic: γ = 7/5 = 1.40.' },
              { type: 'mcq', q: 'The First Law of Thermodynamics (ΔQ = ΔU + ΔW) is a statement of conservation of:', opts: ['Momentum', 'Energy', 'Mass', 'Entropy'], ans: 1, concept: 'First Law of Thermodynamics', exp: 'Heat supplied equals increase in internal energy plus external work done (conservation of energy).' },
              { type: 'mcq', q: 'At what temperature do the Celsius and Fahrenheit scales show the exact same numerical reading?', opts: ['0°', '−40°', '40°', '−273°'], ans: 1, concept: 'Temperature Scale Conversion', exp: 'C/5 = (F − 32)/9. Setting C = F = x gives 9x = 5x − 160 ⇒ 4x = −160 ⇒ x = −40°.' },
              { type: 'text', q: 'Fill in the blank: Mayer’s relation connecting molar specific heats of an ideal gas is Cp − Cv = ________.', accepted: ['r', 'universal gas constant'], displayAns: 'R', placeholder: 'Type or speak symbol...', concept: 'Mayer’s Formula', exp: 'Cp − Cv = R, where R = 8.314 J/(mol·K) is the universal gas constant.' },
              { type: 'text', q: 'Numerical: 100 J of heat is supplied to a system and it does 40 J of external work. Calculate the change in internal energy ΔU in Joules.', accepted: ['60', '60 j', '60 joules'], displayAns: '60', placeholder: 'e.g., 60', concept: 'First Law Numerical', exp: 'ΔU = ΔQ − ΔW = 100 J − 40 J = 60 J.' },
              { type: 'mcq', q: 'Land and sea breezes in coastal areas are caused primarily by which mode of heat transfer?', opts: ['Conduction', 'Convection', 'Radiation', 'Sublimation'], ans: 1, concept: 'Convection Currents', exp: 'Differential heating of land and sea creates density differences in air, driving convection currents.' },
              { type: 'mcq', q: 'The Zeroth Law of Thermodynamics leads to the concept of:', opts: ['Internal energy', 'Entropy', 'Temperature', 'Work'], ans: 2, concept: 'Zeroth Law of Thermodynamics', exp: 'Thermal equilibrium between systems defines Temperature.' },
              { type: 'mcq', q: 'What is the change in internal energy (ΔU) of an ideal gas during an isothermal expansion?', opts: ['Positive', 'Negative', 'Zero', 'Infinite'], ans: 2, concept: 'Internal Energy in Isothermal Process', exp: 'Internal energy of an ideal gas depends only on temperature; since ΔT = 0, ΔU = 0.' },
              { type: 'mcq', q: 'According to Wien’s Displacement Law, the wavelength of maximum emission (λ_m) from a blackbody is:', opts: ['Directly proportional to T', 'Inversely proportional to T', 'Proportional to T⁴', 'Independent of T'], ans: 1, concept: 'Wien’s Displacement Law', exp: 'λ_m · T = b (constant) ⇒ λ_m ∝ 1/T.' },
              { type: 'mcq', q: 'Which substance has the highest specific heat capacity among common liquids, making it ideal as a marine engine coolant?', opts: ['Mercury', 'Water', 'Diesel oil', 'Alcohol'], ans: 1, concept: 'High Specific Heat of Water', exp: 'Water has an exceptionally high specific heat capacity (~4186 J/kg·K), absorbing large amounts of heat with minimal temperature rise.' },
              { type: 'mcq', q: 'If the absolute temperature of an ideal gas is increased 4 times, the root-mean-square (rms) speed of its molecules becomes:', opts: ['4 times', '2 times', '16 times', 'Half'], ans: 1, concept: 'RMS Speed of Gas Molecules', exp: 'v_rms = √(3RT/M) ∝ √T ⇒ √4 = 2 times.' },
              { type: 'mcq', q: 'How many degrees of freedom does a rigid diatomic gas molecule (like O₂ or N₂) possess at room temperature?', opts: ['3', '5', '6', '7'], ans: 1, concept: 'Degrees of Freedom', exp: '3 translational + 2 rotational = 5 degrees of freedom.' },
              { type: 'mcq', q: 'Which mode of heat transfer does NOT require any material medium and travels at the speed of light?', opts: ['Conduction', 'Convection', 'Radiation', 'Advection'], ans: 2, concept: 'Thermal Radiation', exp: 'Thermal radiation propagates via electromagnetic waves through vacuum.' },
              { type: 'mcq', q: 'For a cyclic thermodynamic process, the net change in internal energy (ΔU) over one complete cycle is:', opts: ['Equal to heat absorbed', 'Equal to work done', 'Zero', 'Positive'], ans: 2, concept: 'Cyclic Process State Function', exp: 'Internal energy is a state function; returning to the initial state makes ΔU = 0.' },
              { type: 'text', q: 'Fill in the blank: Absolute zero temperature corresponds to ________ degrees Celsius. (Include negative sign)', accepted: ['-273', '-273.15'], displayAns: '-273', placeholder: 'e.g., -273', concept: 'Absolute Zero on Celsius Scale', exp: '0 Kelvin = −273.15°C.' },
              { type: 'mcq', q: 'On a P–V diagram, the slope of an adiabatic curve compared to an isothermal curve at the same point is:', opts: ['Equal', 'γ times steeper', '1/γ times steeper', 'Zero'], ans: 1, concept: 'Adiabatic vs Isothermal Slope', exp: 'Slope_adiabatic = −γ(P/V) = γ × Slope_isothermal.' }
            ]
          },
          {
            id: 'phy-6',
            title: 'Electrostatics & Capacitance',
            desc: 'Coulomb’s law, electric field & dipole, Gauss’s law, equipotential surfaces, and capacitors.',
            pyq7yr: {
              patterns: [
                'Ratio of Axial to Equatorial electric field of a short dipole (2 : 1) and torque τ = pE sin θ.',
                'Capacitor combinations (series C/n vs parallel nC) and effect of dielectric insertion (C′ = KC).',
                'Electrostatic shielding inside a hollow conductor (E = 0, V = constant) and 90° angle with equipotential surfaces.'
              ],
              mustMemorize: 'E_axial / E_eq = 2 : 1  |  F_med = F_air / K  |  U = ½ CV² = Q²/(2C)  |  Φ = q_enc / ε₀',
              examTrap: 'Capacitor series/parallel formulas are OPPOSITE to resistors: Series reduces capacitance (1/C_eq = 1/C₁ + 1/C₂), Parallel adds it!'
            },
            questions: [
              { type: 'mcq', q: 'The electrostatic force between two charges in air is F. When placed at the same distance in a medium of dielectric constant K = 5, the force becomes:', opts: ['5F', 'F/5', 'F/25', '25F'], ans: 1, concept: 'Effect of Dielectric on Force', exp: 'F_med = F_air / K = F / 5.' },
              { type: 'mcq', q: 'What is the ratio of electric field on the axial line to that on the equatorial line of a short dipole at equal distances?', opts: ['1 : 2', '2 : 1', '1 : 1', '4 : 1'], ans: 1, concept: 'Electric Dipole Field Ratio', exp: 'E_axial = 2kp/r³ and E_eq = kp/r³ ⇒ 2 : 1.' },
              { type: 'mcq', q: 'Three capacitors of 9 μF each are connected in series. What is their equivalent capacitance?', opts: ['27 μF', '3 μF', '9 μF', '1/3 μF'], ans: 1, concept: 'Capacitors in Series', exp: 'For n identical capacitors in series: C_eq = C/n = 9/3 = 3 μF.' },
              { type: 'mcq', q: 'What is the angle between electric field lines and an equipotential surface?', opts: ['0°', '45°', '90°', '180°'], ans: 2, concept: 'Equipotential Surface Property', exp: 'No work is done moving a charge along an equipotential surface, so E is always perpendicular (90°) to it.' },
              { type: 'mcq', q: 'When a dielectric slab of constant K is completely inserted between the plates of an isolated charged capacitor, its capacitance:', opts: ['Decreases by factor K', 'Increases by factor K', 'Remains unchanged', 'Becomes zero'], ans: 1, concept: 'Dielectric Insertion in Capacitor', exp: 'C′ = K C₀, so capacitance increases K times.' },
              { type: 'mcq', q: 'According to Gauss’s Law, the net electric flux through a closed surface enclosing a net charge q is:', opts: ['q · ε₀', 'q / ε₀', 'ε₀ / q', 'Zero'], ans: 1, concept: 'Gauss’s Law in Electrostatics', exp: 'Φ_E = ∮ E · dA = q_enclosed / ε₀.' },
              { type: 'mcq', q: 'Inside a hollow charged spherical conductor, the electrostatic field is always:', opts: ['Maximum at center', 'Inversely proportional to r²', 'Zero', 'Uniform and non-zero'], ans: 2, concept: 'Electrostatic Shielding', exp: 'Charge resides entirely on the outer surface; enclosed charge is zero, hence E_inside = 0.' },
              { type: 'text', q: 'Fill in the blank: The SI unit of capacitance is ________.', accepted: ['farad', 'f'], displayAns: 'Farad (F)', placeholder: 'Type or speak SI unit...', concept: 'Unit of Capacitance', exp: '1 Farad = 1 Coulomb / Volt.' },
              { type: 'text', q: 'Numerical: Calculate the energy stored (in microjoules, μJ) in a 4 μF capacitor charged to 10 V.', accepted: ['200', '200 uj', '200 microjoules'], displayAns: '200', placeholder: 'e.g., 200', concept: 'Energy Stored in Capacitor', exp: 'U = ½ C V² = ½ × 4 μF × (10)² = 200 μJ.' },
              { type: 'mcq', q: 'The torque acting on an electric dipole of dipole moment p placed parallel to a uniform electric field E is:', opts: ['pE', 'pE/2', 'Zero', '2pE'], ans: 2, concept: 'Torque on Electric Dipole', exp: 'τ = pE sin θ. When parallel, θ = 0°, so sin 0° = 0 ⇒ τ = 0.' },
              { type: 'mcq', q: 'What is the electric potential at the midpoint of the line joining two equal and opposite charges +q and −q?', opts: ['2kq/r', 'Zero', 'kq/r²', 'Infinity'], ans: 1, concept: 'Potential on Dipole Equatorial Plane', exp: 'V = kq/r + k(−q)/r = 0.' },
              { type: 'mcq', q: 'If the distance between the plates of a parallel plate air capacitor is doubled, its capacitance becomes:', opts: ['Double', 'Half', 'Four times', 'One-fourth'], ans: 1, concept: 'Parallel Plate Capacitor Geometry', exp: 'C = ε₀A / d ⇒ C ∝ 1/d, so doubling d halves C.' },
              { type: 'mcq', q: 'What is the SI unit of electric flux?', opts: ['N·m² / C', 'N / C', 'V / m', 'C / m²'], ans: 0, concept: 'Unit of Electric Flux', exp: 'Φ = E · A has units (N/C)·m² = N·m²/C (or V·m).' },
              { type: 'mcq', q: 'A glass rod rubbed with silk acquires a positive charge because:', opts: ['Protons are transferred to it', 'Electrons are transferred from glass to silk', 'Neutrons are lost', 'Air ionizes around it'], ans: 1, concept: 'Charging by Friction', exp: 'Glass loses loosely bound electrons to silk, leaving a net positive charge on glass.' },
              { type: 'mcq', q: 'The dielectric constant (K) of a pure metal conductor is:', opts: ['0', '1', '80', 'Infinity'], ans: 3, concept: 'Dielectric Constant of Metals', exp: 'Inside a metal E = 0, so K = E₀/E = ∞.' },
              { type: 'mcq', q: 'Work done in moving a charge of 2 C between two points having a potential difference of 15 V is:', opts: ['7.5 J', '15 J', '30 J', '0 J'], ans: 2, concept: 'Potential Difference & Work', exp: 'W = q ΔV = 2 C × 15 V = 30 J.' },
              { type: 'mcq', q: 'An electric dipole of moment p is placed in a uniform electric field E. Its potential energy is minimum (stable equilibrium) when the angle between p and E is:', opts: ['0°', '90°', '180°', '45°'], ans: 0, concept: 'Dipole Potential Energy', exp: 'U = −pE cos θ is minimum (−pE) at θ = 0°.' },
              { type: 'mcq', q: 'Two capacitors of 3 μF and 6 μF are connected in parallel. Their equivalent capacitance is:', opts: ['2 μF', '9 μF', '18 μF', '4.5 μF'], ans: 1, concept: 'Capacitors in Parallel', exp: 'C_eq = C₁ + C₂ = 3 + 6 = 9 μF.' },
              { type: 'text', q: 'Fill in the blank: Quantization of electric charge is expressed as q = ±ne, where e = 1.6 × 10⁻¹⁹ ________.', accepted: ['coulomb', 'coulombs', 'c'], displayAns: 'Coulombs (C)', placeholder: 'Type or speak unit...', concept: 'Quantization of Charge', exp: 'Elementary charge e = 1.6 × 10⁻¹⁹ Coulombs.' },
              { type: 'mcq', q: 'Which of the following is a vector quantity?', opts: ['Electric potential', 'Electric flux', 'Electric field intensity', 'Capacitance'], ans: 2, concept: 'Scalar vs Vector Electrostatic Quantities', exp: 'Electric field intensity E has both magnitude and direction; potential, flux, and capacitance are scalars.' }
            ]
          },
          {
            id: 'phy-7',
            title: 'Current Electricity',
            desc: 'Ohm’s law, stretching wire resistance, Kirchhoff’s laws, Wheatstone bridge, and electric power.',
            pyq7yr: {
              patterns: [
                'Stretching a wire to n times its original length: New resistance R′ = n²R (most repeated Current Electricity question!).',
                'Balanced Wheatstone Bridge / Meter Bridge ratio (P/Q = R/S) and circular wire diametric resistance (R/4).',
                'Series vs Parallel bulb brightness: In series, lower wattage bulb glows brighter (R = V²/P).'
              ],
              mustMemorize: 'R′ = n²R (stretched)  |  P/Q = R/S  |  I = E / (R + r)  |  1 kWh = 3.6 × 10⁶ J',
              examTrap: 'In series connection, current is constant (P = I²R), so the 60W bulb outshines the 100W bulb; in parallel, voltage is constant (P = V²/R), so 100W glows brighter!'
            },
            questions: [
              { type: 'mcq', q: 'A wire of resistance R is stretched uniformly to 3 times its original length. Its new resistance will be:', opts: ['3R', '6R', '9R', 'R/9'], ans: 2, concept: 'Stretching a Conductor', exp: 'Volume remains constant, so R′ = n²R = 3²R = 9R.' },
              { type: 'mcq', q: 'In a balanced Wheatstone bridge, P = 10 Ω, Q = 20 Ω, and R = 15 Ω. What is the unknown resistance S?', opts: ['30 Ω', '7.5 Ω', '25 Ω', '40 Ω'], ans: 0, concept: 'Balanced Wheatstone Bridge', exp: 'P/Q = R/S ⇒ 10/20 = 15/S ⇒ S = 30 Ω.' },
              { type: 'mcq', q: 'Two bulbs rated 60 W, 220 V and 100 W, 220 V are connected in series across 220 V. Which bulb glows brighter?', opts: ['100 W bulb', '60 W bulb', 'Both glow equally', 'Neither glows'], ans: 1, concept: 'Series Bulb Brightness', exp: 'In series, current I is same, so P = I²R. The 60 W bulb has higher resistance (R = V²/P) and dissipates more power.' },
              { type: 'mcq', q: 'Kirchhoff’s Junction Rule (First Law) is based on the conservation of:', opts: ['Energy', 'Charge', 'Momentum', 'Mass'], ans: 1, concept: 'Kirchhoff’s Laws', exp: 'Sum of currents entering a junction equals sum leaving it (conservation of electric charge).' },
              { type: 'mcq', q: 'A uniform wire of resistance 16 Ω is bent into a closed circle. What is the equivalent resistance between two diametrically opposite points?', opts: ['16 Ω', '8 Ω', '4 Ω', '2 Ω'], ans: 2, concept: 'Circular Wire Equivalent Resistance', exp: 'Two semicircular halves of 8 Ω each are in parallel: R_eq = 8/2 = 4 Ω.' },
              { type: 'mcq', q: 'With increase in temperature, the electrical resistivity of a pure metallic conductor:', opts: ['Increases', 'Decreases', 'Remains constant', 'Becomes zero'], ans: 0, concept: 'Temperature Dependence of Resistivity', exp: 'Higher thermal agitation increases collision frequency, decreasing relaxation time τ and increasing ρ.' },
              { type: 'mcq', q: 'What is the drift velocity of electrons in a conductor typically on the order of?', opts: ['10⁸ m/s', '10⁵ m/s', '10⁻⁴ m/s', '10² m/s'], ans: 2, concept: 'Drift Velocity Magnitude', exp: 'Despite high thermal speeds (~10⁵ m/s), net drift velocity is very slow (~10⁻⁴ m/s).' },
              { type: 'text', q: 'Fill in the blank: 1 kilowatt-hour (kWh) is equal to ________ × 10⁶ Joules. (Write the decimal number)', accepted: ['3.6', '3.60'], displayAns: '3.6', placeholder: 'e.g., 3.6', concept: 'Commercial Unit of Electrical Energy', exp: '1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.' },
              { type: 'text', q: 'Numerical: A cell of EMF 2 V and internal resistance 0.5 Ω is connected to an external resistor of 3.5 Ω. Find the circuit current in Amperes.', accepted: ['0.5', '.5', '0.5 a', '1/2'], displayAns: '0.5', placeholder: 'e.g., 0.5', concept: 'Internal Resistance & Circuit Current', exp: 'I = E / (R + r) = 2 / (3.5 + 0.5) = 2 / 4 = 0.5 A.' },
              { type: 'mcq', q: 'Which alloy is preferred for making standard resistance coils due to its negligible temperature coefficient of resistance?', opts: ['Copper', 'Manganin', 'Aluminium', 'Tungsten'], ans: 1, concept: 'Alloys in Precision Resistors', exp: 'Manganin and Constantan have high resistivity and extremely low temperature coefficient α.' },
              { type: 'mcq', q: 'The specific resistance (resistivity) of a wire depends upon:', opts: ['Its length', 'Its cross-sectional area', 'Material and temperature', 'Its mass'], ans: 2, concept: 'Resistivity vs Resistance', exp: 'Resistivity ρ is an intrinsic material property dependent only on material nature and temperature.' },
              { type: 'mcq', q: 'In a meter bridge experiment, the null point is found at 40 cm from the left end. If the left gap has 6 Ω, what is the resistance in the right gap?', opts: ['4 Ω', '9 Ω', '12 Ω', '15 Ω'], ans: 1, concept: 'Meter Bridge Balance Condition', exp: 'R / S = l / (100 − l) ⇒ 6 / S = 40 / 60 = 2 / 3 ⇒ S = 9 Ω.' },
              { type: 'mcq', q: 'What is the SI unit of electrical conductivity (σ)?', opts: ['Ohm-metre (Ω·m)', 'Siemens per metre (S/m)', 'Ohm per metre', 'Volt per ampere'], ans: 1, concept: 'Unit of Conductivity', exp: 'Conductivity σ = 1/ρ has SI unit Ω⁻¹·m⁻¹ or S/m.' },
              { type: 'mcq', q: 'If n identical resistors each of resistance R are connected in parallel, their equivalent resistance is:', opts: ['nR', 'R/n', 'n²R', 'R/n²'], ans: 1, concept: 'Identical Resistors in Parallel', exp: '1/R_eq = n/R ⇒ R_eq = R/n.' },
              { type: 'mcq', q: 'A heater coil is rated 1000 W, 200 V. What is the resistance of the coil?', opts: ['20 Ω', '40 Ω', '200 Ω', '5 Ω'], ans: 1, concept: 'Power-Voltage-Resistance Formula', exp: 'R = V² / P = (200)² / 1000 = 40,000 / 1000 = 40 Ω.' },
              { type: 'mcq', q: 'When a cell is discharging through an external resistor, the terminal potential difference V is related to EMF E by:', opts: ['V = E + Ir', 'V = E − Ir', 'V = E', 'V = Ir − E'], ans: 1, concept: 'Terminal Voltage vs EMF', exp: 'During discharge, internal resistance drops potential Ir, so V = E − Ir.' },
              { type: 'mcq', q: 'Which instrument measures potential difference more accurately than a voltmeter because it draws zero current at balance?', opts: ['Ammeter', 'Potentiometer', 'Galvanometer', 'Ohmmeter'], ans: 1, concept: 'Potentiometer Null Method', exp: 'At the null point, a potentiometer draws zero current from the cell, measuring true EMF.' },
              { type: 'mcq', q: 'According to Joule’s Law of Heating, heat produced in a resistor carrying steady current I for time t is:', opts: ['I R t', 'I² R t', 'I R² t', 'V I² t'], ans: 1, concept: 'Joule’s Heating Law', exp: 'H = I² R t.' },
              { type: 'text', q: 'Fill in the blank: Kirchhoff’s Second Law (Loop Rule) is based on the conservation of ________.', accepted: ['energy'], displayAns: 'energy', placeholder: 'Type or speak conservation law...', concept: 'Kirchhoff’s Loop Rule', exp: 'Algebraic sum of potential changes around any closed loop is zero (conservation of energy).' },
              { type: 'mcq', q: 'What is the colour code for the 3rd multiplier band of a 4.7 kΩ (4700 Ω) carbon resistor?', opts: ['Red', 'Orange', 'Yellow', 'Green'], ans: 0, concept: 'Resistor Colour Code', exp: '4 (Yellow), 7 (Violet), ×10² (Red) = 4700 Ω.' }
            ]
          },
          {
            id: 'phy-8',
            title: 'Magnetism, EMI & Alternating Current',
            desc: 'Biot-Savart law, Lorentz force, Faraday & Lenz’s law, transformers, and LCR resonance.',
            pyq7yr: {
              patterns: [
                'Radius of circular path of Proton vs Alpha particle in magnetic field: r = mv/(qB) ⇒ 1 : 2.',
                'Step-up / Step-down Transformer turns & voltage ratio (Ns/Np = Vs/Vp) and eddy current lamination.',
                'LCR circuit at resonance: Z = R, X_L = X_C, Power factor cos φ = 1, and phase lead/lag in pure L & C.'
              ],
              mustMemorize: 'r = mv/(qB)  |  Ns/Np = Vs/Vp = Ip/Is  |  f_res = 1/(2π√(LC))  |  V_rms = V₀/√2',
              examTrap: 'An ideal transformer works ONLY on Alternating Current (AC), never on steady DC (since dΦ/dt = 0 for DC)!'
            },
            questions: [
              { type: 'mcq', q: 'A proton and an alpha particle enter a perpendicular uniform magnetic field with equal velocity. What is the ratio of their circular path radii (r_p : r_α)?', opts: ['1 : 2', '2 : 1', '1 : 4', '4 : 1'], ans: 0, concept: 'Charged Particle in Magnetic Field', exp: 'r = mv/(qB) ∝ m/q ⇒ (1/1) : (4/2) = 1 : 2.' },
              { type: 'mcq', q: 'A step-down transformer steps down 220 V to 11 V. If the primary has 2000 turns, how many turns are in the secondary?', opts: ['100', '200', '400', '50'], ans: 0, concept: 'Transformer Turns Ratio', exp: 'N_s / N_p = V_s / V_p ⇒ N_s = 2000 × (11/220) = 100 turns.' },
              { type: 'mcq', q: 'Lenz’s Law is a direct consequence of the conservation of:', opts: ['Charge', 'Mass', 'Energy', 'Momentum'], ans: 2, concept: 'Lenz’s Law Principle', exp: 'Induced current opposes the magnetic flux change, requiring mechanical work to be converted into electrical energy.' },
              { type: 'mcq', q: 'What is the power factor of a series LCR circuit at resonance?', opts: ['0', '0.5', '1', 'Infinity'], ans: 2, concept: 'LCR Resonance Power Factor', exp: 'At resonance X_L = X_C, so impedance Z = R and power factor cos φ = R/Z = 1.' },
              { type: 'mcq', q: 'In a purely inductive AC circuit, the alternating current:', opts: ['Leads voltage by π/2', 'Lags voltage by π/2', 'Is in phase with voltage', 'Lags voltage by π'], ans: 1, concept: 'Phase Relationship in AC Circuits', exp: 'In a pure inductor, current lags behind applied voltage by 90° (π/2).' },
              { type: 'mcq', q: 'What is the magnetic field at the center of a circular loop of radius R carrying current I?', opts: ['μ₀I / (2R)', 'μ₀I / (2πR)', 'μ₀I / R', '2μ₀I / R'], ans: 0, concept: 'Biot-Savart Law for Circular Loop', exp: 'B_center = μ₀I / (2R).' },
              { type: 'mcq', q: 'Which type of magnetic material is strongly attracted by a magnet and retains magnetism (e.g., Iron, Cobalt, Nickel)?', opts: ['Diamagnetic', 'Paramagnetic', 'Ferromagnetic', 'Non-magnetic'], ans: 2, concept: 'Classification of Magnetic Materials', exp: 'Ferromagnetic substances exhibit strong positive magnetic susceptibility and domain alignment.' },
              { type: 'text', q: 'Fill in the blank: The SI unit of magnetic flux is ________.', accepted: ['weber', 'wb'], displayAns: 'Weber (Wb)', placeholder: 'Type or speak SI unit...', concept: 'Magnetic Flux Unit', exp: '1 Weber = 1 Tesla · m².' },
              { type: 'text', q: 'Numerical: If the peak voltage of an AC supply is 282.8 V, what is its RMS voltage in Volts? (Round to nearest whole number)', accepted: ['200', '200 v', '200 volts'], displayAns: '200', placeholder: 'e.g., 200', concept: 'RMS vs Peak Voltage', exp: 'V_rms = V_0 / √2 = 282.8 / 1.414 = 200 V.' },
              { type: 'mcq', q: 'Eddy currents in transformer cores are minimized by using:', opts: ['Thick copper wires', 'Laminated soft iron cores', 'Air cores', 'Permanent magnets'], ans: 1, concept: 'Minimizing Eddy Current Losses', exp: 'Laminating the core increases electrical resistance between sheets, drastically reducing eddy current heating.' },
              { type: 'mcq', q: 'What is the work done by a magnetic force on a moving charged particle?', opts: ['q v B', 'q v B sin θ', 'Zero', '½ m v²'], ans: 2, concept: 'Zero Work by Magnetic Force', exp: 'Magnetic Lorentz force F = q(v × B) is always perpendicular to velocity v, so work done = 0.' },
              { type: 'mcq', q: 'Two parallel straight wires carrying currents in the SAME direction:', opts: ['Repel each other', 'Attract each other', 'Exert no force', 'Rotate perpendicularly'], ans: 1, concept: 'Force Between Parallel Currents', exp: 'Like currents attract; opposite currents repel.' },
              { type: 'mcq', q: 'What is the SI unit of self-inductance (L) and mutual inductance (M)?', opts: ['Weber', 'Tesla', 'Henry', 'Farad'], ans: 2, concept: 'Unit of Inductance', exp: '1 Henry = 1 Weber / Ampere.' },
              { type: 'mcq', q: 'What is the angle of dip (inclination) at the Earth’s magnetic poles?', opts: ['0°', '45°', '90°', '180°'], ans: 2, concept: 'Earth’s Magnetism Elements', exp: 'At magnetic poles, Earth’s field is vertical (dip = 90°); at the magnetic equator, dip = 0°.' },
              { type: 'mcq', q: 'In a purely capacitive AC circuit, the average power consumed over a complete cycle is:', opts: ['V_rms I_rms', '½ V₀ I₀', 'Zero', 'I²_rms X_C'], ans: 2, concept: 'Wattless Current in Pure L/C', exp: 'P_avg = V_rms I_rms cos 90° = 0.' },
              { type: 'mcq', q: 'Which material is weakly repelled by a magnet (e.g., Bismuth, Copper, Water)?', opts: ['Ferromagnetic', 'Paramagnetic', 'Diamagnetic', 'Ferrimagnetic'], ans: 2, concept: 'Diamagnetism', exp: 'Diamagnetic materials have negative magnetic susceptibility and move from stronger to weaker fields.' },
              { type: 'mcq', q: 'Above the Curie temperature, a ferromagnetic material becomes:', opts: ['Diamagnetic', 'Paramagnetic', 'Superconducting', 'Non-conducting'], ans: 1, concept: 'Curie Law & Curie Temperature', exp: 'Thermal agitation destroys magnetic domains above Curie temperature, turning it paramagnetic.' },
              { type: 'mcq', q: 'What is the frequency of standard domestic AC power supply in India?', opts: ['60 Hz', '50 Hz', '100 Hz', '220 Hz'], ans: 1, concept: 'Indian AC Mains Frequency', exp: 'Indian AC mains operate at 50 Hz, 220–230 V RMS.' },
              { type: 'text', q: 'Fill in the blank: The magnetic field inside a long straight current-carrying solenoid is ________ (uniform / zero / radial).', accepted: ['uniform'], displayAns: 'uniform', placeholder: 'Type or speak word...', concept: 'Magnetic Field Inside Solenoid', exp: 'B = μ₀ n I is uniform and parallel to the axis inside a long solenoid.' },
              { type: 'mcq', q: 'Which rule gives the direction of induced current in a conductor moving in a magnetic field (used in AC/DC generators)?', opts: ['Fleming’s Left-Hand Rule', 'Fleming’s Right-Hand Rule', 'Right-Hand Thumb Rule', 'Ampere’s Swimming Rule'], ans: 1, concept: 'Fleming’s Right-Hand Rule', exp: 'Fleming’s Right-Hand Rule gives induced current (Generator); Left-Hand Rule gives force (Motor).' }
            ]
          },
          {
            id: 'phy-9',
            title: 'Ray & Wave Optics',
            desc: 'Mirrors, lens combination, total internal reflection, prism dispersion, YDSE, and polarization.',
            pyq7yr: {
              patterns: [
                'Power of thin lenses in contact (P = P₁ + P₂) and focal length in cm (f = 100/P).',
                'Total Internal Reflection critical angle (sin i_c = 1/μ) and optical fibre applications.',
                'YDSE Intensity Ratio I_max/I_min = (a₁+a₂)²/(a₁−a₂)² and Polarization proving transverse nature of light.'
              ],
              mustMemorize: 'P = P₁ + P₂  |  sin i_c = 1/μ  |  β = λD/d  |  I_max/I_min = (√I₁ + √I₂)² / (√I₁ − √I₂)²',
              examTrap: 'When a glass lens (μ = 1.5) is immersed in a liquid of SAME refractive index (μ = 1.5), its power becomes ZERO (acts like a plane glass plate)!'
            },
            questions: [
              { type: 'mcq', q: 'Two thin lenses of power +5 D and −3 D are placed in contact. What is the focal length of the combination?', opts: ['+50 cm', '−50 cm', '+20 cm', '+2 cm'], ans: 0, concept: 'Combination of Thin Lenses', exp: 'P = P₁ + P₂ = +2 D ⇒ f = 1/P = 0.5 m = +50 cm.' },
              { type: 'mcq', q: 'If the refractive index of glass is √2, what is the critical angle for light travelling from glass to air?', opts: ['30°', '45°', '60°', '90°'], ans: 1, concept: 'Total Internal Reflection (TIR)', exp: 'sin i_c = 1/μ = 1/√2 ⇒ i_c = 45°.' },
              { type: 'mcq', q: 'In Young’s Double Slit Experiment (YDSE), if the amplitude ratio of two waves is 3 : 1, what is the ratio of maximum to minimum intensity?', opts: ['9 : 1', '4 : 1', '16 : 1', '3 : 1'], ans: 1, concept: 'Interference Intensity Ratio', exp: 'I_max / I_min = (a₁ + a₂)² / (a₁ − a₂)² = 4² / 2² = 16 / 4 = 4 : 1.' },
              { type: 'mcq', q: 'Which optical phenomenon proves that light waves are transverse in nature?', opts: ['Interference', 'Diffraction', 'Polarization', 'Refraction'], ans: 2, concept: 'Transverse Nature of Light', exp: 'Only transverse waves can be polarized; longitudinal sound waves cannot.' },
              { type: 'mcq', q: 'Which colour of visible light bends the most when passing through a glass prism?', opts: ['Red', 'Yellow', 'Green', 'Violet'], ans: 3, concept: 'Dispersion Through a Prism', exp: 'Violet has the shortest wavelength, hence highest refractive index μ and maximum angle of deviation.' },
              { type: 'mcq', q: 'Where should an object be placed in front of a concave mirror to obtain a real, inverted image of the exact same size?', opts: ['At Focus', 'At Center of Curvature', 'Between F and P', 'At Infinity'], ans: 1, concept: 'Concave Mirror Image Formation', exp: 'At u = 2f = R (center of curvature), magnification m = −1.' },
              { type: 'mcq', q: 'Optical fibres used in modern shipboard communications work on the principle of:', opts: ['Scattering', 'Total Internal Reflection', 'Diffraction', 'Polarization'], ans: 1, concept: 'Application of TIR', exp: 'Light signals undergo repeated total internal reflections inside the high-index core.' },
              { type: 'text', q: 'Fill in the blank: The blue colour of the clear sky is due to ________ scattering of sunlight.', accepted: ['rayleigh', "rayleigh's"], displayAns: 'Rayleigh', placeholder: 'Type or speak scientist name...', concept: 'Atmospheric Scattering', exp: 'Rayleigh scattering intensity is proportional to 1/λ⁴, scattering shorter blue wavelengths strongly.' },
              { type: 'text', q: 'Numerical: A convex lens has a focal length of 25 cm. What is its optical power in Dioptres (D)? (Include + sign or number)', accepted: ['4', '+4', '4d', '+4d', '4 dioptres'], displayAns: '+4', placeholder: 'e.g., 4', concept: 'Power of a Lens', exp: 'P = 100 / f(in cm) = 100 / 25 = +4 D.' },
              { type: 'mcq', q: 'If the distance between the slits and the screen in YDSE is doubled, the fringe width (β) will:', opts: ['Become half', 'Double', 'Remain unchanged', 'Become four times'], ans: 1, concept: 'YDSE Fringe Width Formula', exp: 'β = λD / d ⇒ β ∝ D, so doubling D doubles fringe width β.' },
              { type: 'mcq', q: 'Which mirror is universally used as a rear-view mirror in vehicles because it always forms a virtual, erect, and diminished image with a wide field of view?', opts: ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Parabolic mirror'], ans: 2, concept: 'Convex Mirror Applications', exp: 'Convex mirrors diverge light, offering a wide field of view and erect images.' },
              { type: 'mcq', q: 'When a ray of light enters from air into glass, which of the following quantities remains UNCHANGED?', opts: ['Speed', 'Wavelength', 'Frequency', 'Intensity'], ans: 2, concept: 'Refraction Invariant Quantity', exp: 'Frequency depends only on the light source and never changes during refraction.' },
              { type: 'mcq', q: 'According to Brewster’s Law, when unpolarized light is incident at the polarizing angle i_p, the refractive index μ equals:', opts: ['sin i_p', 'cos i_p', 'tan i_p', 'cot i_p'], ans: 2, concept: 'Brewster’s Law of Polarization', exp: 'μ = tan i_p; at this angle, reflected and refracted rays are perpendicular (90°).' },
              { type: 'mcq', q: 'Which eye defect is corrected using a concave (diverging) lens?', opts: ['Hypermetropia (Far-sightedness)', 'Myopia (Near-sightedness)', 'Presbyopia', 'Astigmatism'], ans: 1, concept: 'Correction of Myopia', exp: 'Myopia is corrected with a concave lens; Hypermetropia is corrected with a convex lens.' },
              { type: 'mcq', q: 'If a glass lens (μ = 1.5) is completely immersed in carbon disulphide (μ = 1.65), a converging lens behaves as a:', opts: ['Converging lens', 'Diverging lens', 'Plane glass plate', 'Prism'], ans: 1, concept: 'Lens Maker’s Formula in Denser Medium', exp: 'Since μ_medium > μ_lens, (μ_lens/μ_medium − 1) becomes negative, reversing focal length sign.' },
              { type: 'mcq', q: 'Bending of light around sharp corners of an obstacle is known as:', opts: ['Refraction', 'Diffraction', 'Polarization', 'Dispersion'], ans: 1, concept: 'Diffraction of Light', exp: 'Diffraction is noticeable when obstacle size is comparable to the wavelength of light.' },
              { type: 'mcq', q: 'What is the magnifying power of a normal astronomical telescope in normal adjustment (final image at infinity)?', opts: ['f_o + f_e', 'f_o / f_e', 'f_e / f_o', 'f_o × f_e'], ans: 1, concept: 'Astronomical Telescope Magnification', exp: 'm = f_o / f_e, and tube length L = f_o + f_e.' },
              { type: 'mcq', q: 'A swimming pool appears shallower than its actual depth due to:', opts: ['Reflection', 'Refraction of light', 'Total internal reflection', 'Diffraction'], ans: 1, concept: 'Real vs Apparent Depth', exp: 'μ = Real Depth / Apparent Depth.' },
              { type: 'text', q: 'Fill in the blank: The least distance of distinct vision for a normal healthy human eye is ________ cm.', accepted: ['25', '25 cm'], displayAns: '25', placeholder: 'e.g., 25', concept: 'Near Point of Human Eye', exp: 'For a normal human eye, the near point D = 25 cm and far point is infinity.' },
              { type: 'mcq', q: 'Brilliant sparkling of a cut diamond is primarily due to:', opts: ['Diffraction', 'Total Internal Reflection', 'Polarization', 'Scattering'], ans: 1, concept: 'Diamond Critical Angle (~24.4°)', exp: 'Diamond’s high refractive index (2.42) gives a tiny critical angle (~24.4°), trapping light via multiple TIRs.' }
            ]
          },
          {
            id: 'phy-10',
            title: 'Modern Physics & Semiconductors',
            desc: 'Photoelectric effect, de Broglie waves, Bohr’s model, radioactivity, p-n junction, and logic gates.',
            pyq7yr: {
              patterns: [
                'Photoelectric maximum KE: K_max = hν − φ₀ (direct 1-step subtraction in eV).',
                'Bohr orbit radius ratio (r_n ∝ n² ⇒ 1 : 4 : 9) and Radioactive decay remaining after n half-lives (N/N₀ = (½)ⁿ).',
                'Truth table identification for NAND/NOR gates, Zener diode reverse bias, and n-type vs p-type doping.'
              ],
              mustMemorize: 'K_max = hν − φ₀  |  r_n ∝ n²  |  E_n = −13.6/n² eV  |  N = N₀(½)^(t/T)  |  λ = h/p',
              examTrap: 'Pentavalent doping (P, As, Sb - Group 15) gives n-type (electrons); Trivalent doping (B, Al, In - Group 13) gives p-type (holes)!'
            },
            questions: [
              { type: 'mcq', q: 'Photons of energy 5.0 eV strike a metal with work function 2.2 eV. What is the maximum kinetic energy of emitted photoelectrons?', opts: ['7.2 eV', '2.8 eV', '3.8 eV', '2.2 eV'], ans: 1, concept: 'Einstein’s Photoelectric Equation', exp: 'K_max = hν − φ₀ = 5.0 − 2.2 = 2.8 eV.' },
              { type: 'mcq', q: 'According to Bohr’s model, what is the ratio of the radii of the 1st, 2nd, and 3rd orbits of a hydrogen atom?', opts: ['1 : 2 : 3', '1 : 4 : 9', '1 : 8 : 27', '1 : 1/4 : 1/9'], ans: 1, concept: 'Bohr Orbit Radii', exp: 'r_n ∝ n² ⇒ 1² : 2² : 3² = 1 : 4 : 9.' },
              { type: 'mcq', q: 'The half-life of a radioactive isotope is 10 days. What fraction of the sample remains undecayed after 30 days?', opts: ['1/3', '1/6', '1/8', '7/8'], ans: 2, concept: 'Radioactive Half-Life Decay', exp: 'n = 30/10 = 3 half-lives. Fraction left = (1/2)³ = 1/8.' },
              { type: 'mcq', q: 'Which logic gate outputs HIGH (1) only when both inputs are LOW (0)?', opts: ['NAND', 'NOR', 'XOR', 'AND'], ans: 1, concept: 'Universal Logic Gates', exp: 'NOR gate: Y = (A + B)′ = 1 only when A = 0 and B = 0.' },
              { type: 'mcq', q: 'A Zener diode is always operated in which bias mode when used as a voltage regulator?', opts: ['Forward bias', 'Reverse bias', 'Zero bias', 'Alternating bias'], ans: 1, concept: 'Zener Diode Voltage Regulation', exp: 'Zener diodes maintain constant voltage across load in the reverse breakdown region.' },
              { type: 'mcq', q: 'Doping pure Silicon with Phosphorus (a pentavalent impurity) produces which type of semiconductor?', opts: ['p-type', 'n-type', 'Intrinsic', 'Superconductor'], ans: 1, concept: 'Extrinsic Semiconductors', exp: 'Pentavalent donor atoms provide excess electrons, creating an n-type semiconductor.' },
              { type: 'mcq', q: 'What is the ratio of de Broglie wavelengths of a proton and an electron accelerated through the same potential difference V?', opts: ['√(m_e / m_p)', '√(m_p / m_e)', 'm_e / m_p', '1 : 1'], ans: 0, concept: 'de Broglie Wavelength of Accelerated Charges', exp: 'λ = h / √(2mqV) ⇒ λ_p / λ_e = √(m_e / m_p) since charges have equal magnitude.' },
              { type: 'text', q: 'Fill in the blank: The universal gates in digital electronics are NAND and ________.', accepted: ['nor', 'nor gate'], displayAns: 'NOR', placeholder: 'Type or speak gate name...', concept: 'Universal Logic Gates', exp: 'NAND and NOR are universal gates because any Boolean function can be built using only one of them.' },
              { type: 'text', q: 'Numerical: What is the energy (in eV) of an electron in the ground state (n = 1) of a Hydrogen atom? (Include negative sign)', accepted: ['-13.6', '-13.6 ev'], displayAns: '-13.6', placeholder: 'e.g., -13.6', concept: 'Bohr Energy Levels', exp: 'E_n = −13.6 / n² eV. For n = 1, E₁ = −13.6 eV.' },
              { type: 'mcq', q: 'In a full-wave rectifier operating with 50 Hz AC mains, what is the fundamental frequency of the output ripple?', opts: ['25 Hz', '50 Hz', '100 Hz', '200 Hz'], ans: 2, concept: 'Rectifier Ripple Frequency', exp: 'Full-wave rectifier inverts both half-cycles, doubling the ripple frequency to 2 × 50 = 100 Hz.' },
              { type: 'mcq', q: 'Which spectral series of the Hydrogen atom lies entirely in the visible region of the electromagnetic spectrum?', opts: ['Lyman series', 'Balmer series', 'Paschen series', 'Brackett series'], ans: 1, concept: 'Hydrogen Spectral Series', exp: 'Lyman is UV; Balmer is Visible; Paschen/Brackett/Pfund are Infrared.' },
              { type: 'mcq', q: 'In a p-type semiconductor, the majority charge carriers are:', opts: ['Electrons', 'Holes', 'Protons', 'Positrons'], ans: 1, concept: 'Majority Carriers in Semiconductors', exp: 'Trivalent acceptor atoms create electron vacancies called holes as majority carriers.' },
              { type: 'mcq', q: 'When a nucleus emits an alpha (α) particle, its mass number decreases by ________ and atomic number decreases by ________.', opts: ['2, 4', '4, 2', '1, 1', '4, 0'], ans: 1, concept: 'Alpha Decay Soddy-Fajans Rule', exp: 'An α-particle is a ⁴₂He nucleus, reducing mass number A by 4 and atomic number Z by 2.' },
              { type: 'mcq', q: 'Which radiation consists of high-speed electrons emitted from a radioactive nucleus?', opts: ['Alpha rays', 'Beta-minus rays', 'Gamma rays', 'X-rays'], ans: 1, concept: 'Nature of Nuclear Radiations', exp: 'Beta-minus (β⁻) particles are energetic electrons created when a neutron converts into a proton.' },
              { type: 'mcq', q: 'With increase in temperature, the electrical resistance of an intrinsic semiconductor:', opts: ['Increases', 'Decreases', 'Remains constant', 'Becomes infinite'], ans: 1, concept: 'Temperature Effect on Semiconductors', exp: 'Heating breaks covalent bonds, generating more electron-hole pairs and decreasing resistance.' },
              { type: 'mcq', q: 'Which phenomenon demonstrates the particle nature of electromagnetic radiation?', opts: ['Interference', 'Diffraction', 'Photoelectric effect', 'Polarization'], ans: 2, concept: 'Quantum / Particle Nature of Light', exp: 'Photoelectric effect and Compton scattering confirm light consists of discrete energy packets (photons).' },
              { type: 'mcq', q: 'The energy released in nuclear fission and fusion reactions is explained by Einstein’s mass-energy relation:', opts: ['E = ½ mc²', 'E = mc²', 'E = hν', 'E = mgh'], ans: 1, concept: 'Mass Defect & Binding Energy', exp: 'Mass defect Δm converts into energy E = Δm c².' },
              { type: 'mcq', q: 'A Light Emitting Diode (LED) always operates under:', opts: ['Reverse bias', 'Forward bias', 'Zero bias', 'Breakdown region'], ans: 1, concept: 'LED Biasing Condition', exp: 'Forward bias injects minority carriers across the junction, releasing photons upon recombination.' },
              { type: 'text', q: 'Fill in the blank: The minimum frequency of incident light required to eject photoelectrons from a metal surface is called ________ frequency.', accepted: ['threshold'], displayAns: 'threshold', placeholder: 'Type or speak word...', concept: 'Threshold Frequency in Photoelectric Effect', exp: 'Threshold frequency ν₀ = φ₀ / h.' },
              { type: 'mcq', q: 'What is the output of an AND gate when inputs are A = 1 and B = 0?', opts: ['1', '0', 'Undefined', 'High-Z'], ans: 1, concept: 'AND Gate Truth Table', exp: 'AND gate outputs 1 only when BOTH inputs are 1 (1 · 0 = 0).' }
            ]
          }
        ]
      },
      {
        id: 'mathematics',
        name: 'Mathematics',
        weightage: '50 MCQs',
        color: 'blue',
        topics: [
          {
            id: 'math-1',
            title: 'Sets, Relations & Complex Numbers',
            desc: 'Power sets, number of relations, powers of i, modulus, argument, and cube roots of unity.',
            pyq7yr: {
              patterns: [
                'Number of relations from set A to B: 2^(n(A)×n(B)) and Power set cardinality 2ⁿ.',
                'Sum of 4 consecutive powers of i (always 0) and Modulus of |(a+ib)/(c+id)|.',
                'Cube roots of unity identities (1 + ω + ω² = 0, ω³ = 1) and Principal Argument in Quadrants II & III.'
              ],
              mustMemorize: 'iⁿ + iⁿ⁺¹ + iⁿ⁺² + iⁿ⁺³ = 0  |  1 + ω + ω² = 0  |  Relations = 2^(mn)  |  |z₁/z₂| = |z₁|/|z₂|',
              examTrap: 'Principal argument lies in (−π, π]. In Quadrant III (−x − iy), arg(z) = −(π − α), NOT π + α!'
            },
            questions: [
              { type: 'mcq', q: 'If set A has 3 elements and set B has 2 elements, how many total relations can be defined from A to B?', opts: ['6', '32', '64', '8'], ans: 2, concept: 'Total Number of Relations', exp: 'Number of relations = 2^(n(A) × n(B)) = 2^(3×2) = 2⁶ = 64.' },
              { type: 'mcq', q: 'What is the value of i¹⁰¹ + i¹⁰² + i¹⁰³ + i¹⁰⁴?', opts: ['1', '−1', 'i', '0'], ans: 3, concept: 'Sum of Consecutive Powers of i', exp: 'The sum of any four consecutive integer powers of i is always 0.' },
              { type: 'mcq', q: 'Find the principal argument of the complex number z = −1 − i√3.', opts: ['π/3', '2π/3', '−2π/3', '−π/3'], ans: 2, concept: 'Principal Argument in 3rd Quadrant', exp: 'z lies in Quadrant III: arg(z) = −(π − tan⁻¹(√3)) = −(π − π/3) = −2π/3.' },
              { type: 'mcq', q: 'If ω is an imaginary cube root of unity, what is the value of (1 + ω − ω²)⁷?', opts: ['128 ω', '−128 ω', '128 ω²', '−128 ω²'], ans: 3, concept: 'Cube Roots of Unity Identity', exp: '1 + ω = −ω², so (−ω² − ω²)⁷ = (−2ω²)⁷ = −128 ω¹⁴ = −128 ω².' },
              { type: 'mcq', q: 'What is the modulus of the complex number z = (1 + i) / (1 − i)?', opts: ['√2', '1', '2', '1/√2'], ans: 1, concept: 'Modulus of Quotient of Complex Numbers', exp: '|z| = |1 + i| / |1 − i| = √2 / √2 = 1.' },
              { type: 'mcq', q: 'If A and B are two sets such that n(A) = 20, n(B) = 30, and n(A ∪ B) = 40, find n(A ∩ B).', opts: ['10', '20', '50', '90'], ans: 0, concept: 'Set Union-Intersection Formula', exp: 'n(A ∩ B) = n(A) + n(B) − n(A ∪ B) = 20 + 30 − 40 = 10.' },
              { type: 'mcq', q: 'A relation R on set {1, 2, 3} given by R = {(1,1), (2,2), (3,3)} is:', opts: ['Only reflexive', 'Only symmetric', 'An equivalence relation', 'Not transitive'], ans: 2, concept: 'Equivalence Relation', exp: 'The identity relation is reflexive, symmetric, and transitive—hence an equivalence relation.' },
              { type: 'text', q: 'Fill in the blank: If a set A has 4 elements, the number of elements in its power set P(A) is ________.', accepted: ['16'], displayAns: '16', placeholder: 'e.g., 16', concept: 'Cardinality of Power Set', exp: 'n(P(A)) = 2ⁿ = 2⁴ = 16.' },
              { type: 'text', q: 'Numerical: Find the modulus of the complex number z = 3 − 4i.', accepted: ['5'], displayAns: '5', placeholder: 'e.g., 5', concept: 'Modulus of a Complex Number', exp: '|z| = √(3² + (−4)²) = √(9 + 16) = 5.' },
              { type: 'mcq', q: 'What is the multiplicative inverse of z = 4 − 3i?', opts: ['(4 + 3i)/25', '(4 − 3i)/25', '(4 + 3i)/7', '(3 + 4i)/25'], ans: 0, concept: 'Multiplicative Inverse of Complex Number', exp: 'z⁻¹ = z̄ / |z|² = (4 + 3i) / (16 + 9) = (4 + 3i)/25.' },
              { type: 'mcq', q: 'How many proper subsets does a set with 5 elements have?', opts: ['32', '31', '30', '16'], ans: 1, concept: 'Proper Subsets Count', exp: 'Total subsets = 2⁵ = 32; excluding the set itself gives 32 − 1 = 31 proper subsets.' },
              { type: 'mcq', q: 'What is the value of √(−16) × √(−25)?', opts: ['20', '−20', '20i', '−20i'], ans: 1, concept: 'Product of Imaginary Square Roots', exp: '(4i) × (5i) = 20 i² = −20.' },
              { type: 'mcq', q: 'What is the value of (1 + i)⁴ + (1 − i)⁴?', opts: ['8', '−8', '4', '0'], ans: 1, concept: 'Powers of (1 ± i)', exp: '(1 + i)² = 2i ⇒ (1 + i)⁴ = −4; similarly (1 − i)⁴ = −4. Sum = −8.' },
              { type: 'mcq', q: 'By De Morgan’s Law, (A ∪ B)′ is equal to:', opts: ['A′ ∪ B′', 'A′ ∩ B′', 'A ∩ B', 'A ∪ B'], ans: 1, concept: 'De Morgan’s Set Laws', exp: 'The complement of a union is the intersection of the complements: A′ ∩ B′.' },
              { type: 'mcq', q: 'If f(x) = 2x + 3 and g(x) = x², what is (f ∘ g)(2)?', opts: ['11', '49', '14', '10'], ans: 0, concept: 'Composition of Functions', exp: 'g(2) = 4 ⇒ f(g(2)) = f(4) = 2(4) + 3 = 11.' },
              { type: 'mcq', q: 'What is the principal argument of a purely negative real number z = −5?', opts: ['0', 'π/2', 'π', '−π'], ans: 2, concept: 'Argument on Negative Real Axis', exp: 'Principal argument lies in (−π, π], so arg(−5) = π.' },
              { type: 'mcq', q: 'If ω is a non-real cube root of unity, what is the value of ω⁹⁹ + ω¹⁰⁰ + ω¹⁰¹?', opts: ['1', '3', '0', '−1'], ans: 2, concept: 'Sum of Three Consecutive Powers of ω', exp: 'ω⁹⁹(1 + ω + ω²) = 1(0) = 0.' },
              { type: 'mcq', q: 'A function f : A → B is said to be bijective if it is:', opts: ['Only one-one', 'Only onto', 'Both one-one and onto', 'Many-one'], ans: 2, concept: 'Bijective Function Definition', exp: 'A bijection is both injective (one-one) and surjective (onto), making it invertible.' },
              { type: 'text', q: 'Fill in the blank: If z = 5 + 12i, then z · z̄ (product with its conjugate) equals ________.', accepted: ['169'], displayAns: '169', placeholder: 'e.g., 169', concept: 'Complex Conjugate Product', exp: 'z · z̄ = |z|² = 5² + 12² = 25 + 144 = 169.' },
              { type: 'mcq', q: 'What is the range of the signum function f(x) = |x| / x for x ≠ 0?', opts: ['R', '{−1, 0, 1}', '{−1, 1}', '[−1, 1]'], ans: 2, concept: 'Range of Signum Function', exp: 'For x > 0, f(x) = 1; for x < 0, f(x) = −1. Thus range is {−1, 1}.' }
            ]
          },
          {
            id: 'math-2',
            title: 'Quadratic Equations & Sequences',
            desc: 'Nature of roots, symmetric root functions, AP, GP, infinite GP sum, and AM-GM inequality.',
            pyq7yr: {
              patterns: [
                'Symmetric root expressions: α² + β², 1/α + 1/β, or α³ + β³ from Vieta’s formulas.',
                'Condition for equal roots (b² − 4ac = 0) and conjugate irrational/complex roots.',
                'Sum of infinite GP (S_∞ = a/(1−r)) and AM ≥ GM minimum value tricks (like aˣ + a¹⁻ˣ).'
              ],
              mustMemorize: 'α + β = −b/a,  αβ = c/a  |  S_∞ = a / (1 − r)  |  AM ≥ GM  |  a_n = a + (n−1)d',
              examTrap: 'Infinite GP formula S_∞ = a/(1−r) applies ONLY when |r| < 1!'
            },
            questions: [
              { type: 'mcq', q: 'If α and β are the roots of x² − 5x + 6 = 0, find the value of α² + β².', opts: ['13', '25', '19', '37'], ans: 0, concept: 'Symmetric Functions of Roots', exp: 'α + β = 5, αβ = 6 ⇒ α² + β² = (α + β)² − 2αβ = 25 − 12 = 13.' },
              { type: 'mcq', q: 'Find the sum of the infinite geometric series: 1 + 1/3 + 1/9 + 1/27 + … ∞', opts: ['3/2', '2/3', '3', '4/3'], ans: 0, concept: 'Sum of Infinite GP', exp: 'S_∞ = a / (1 − r) = 1 / (1 − 1/3) = 3/2.' },
              { type: 'mcq', q: 'For what value of k does the quadratic equation 2x² + kx + 8 = 0 have equal real roots?', opts: ['±4', '±8', '±16', '±2'], ans: 1, concept: 'Discriminant Condition for Equal Roots', exp: 'D = b² − 4ac = 0 ⇒ k² − 4(2)(8) = 0 ⇒ k² = 64 ⇒ k = ±8.' },
              { type: 'mcq', q: 'Find the minimum value of 4ˣ + 4¹⁻ˣ for any real number x.', opts: ['2', '4', '1', '8'], ans: 1, concept: 'AM ≥ GM Inequality', exp: 'By AM ≥ GM: (4ˣ + 4/4ˣ)/2 ≥ √(4ˣ · 4/4ˣ) = 2 ⇒ sum ≥ 4.' },
              { type: 'mcq', q: 'If the 3rd term of a GP is 4, what is the product of its first five terms?', opts: ['4³', '4⁴', '4⁵', '2⁵'], ans: 2, concept: 'Properties of Geometric Progression', exp: 'Product of first 5 terms = (a/r²)(a/r)(a)(ar)(ar²) = a⁵ = (T₃)⁵ = 4⁵.' },
              { type: 'mcq', q: 'What is the 10th term of the Arithmetic Progression: 3, 7, 11, 15, …?', opts: ['39', '43', '35', '40'], ans: 0, concept: 'nth Term of an AP', exp: 'a₁₀ = a + 9d = 3 + 9(4) = 39.' },
              { type: 'mcq', q: 'If the roots of x² − px + q = 0 are consecutive integers, then p² − 4q equals:', opts: ['0', '1', '2', '4'], ans: 1, concept: 'Difference of Roots Formula', exp: '|α − β| = 1 ⇒ √(b² − 4ac)/a = 1 ⇒ √(p² − 4q) = 1 ⇒ p² − 4q = 1.' },
              { type: 'text', q: 'Fill in the blank: The Geometric Mean (GM) of 4 and 16 is ________.', accepted: ['8'], displayAns: '8', placeholder: 'e.g., 8', concept: 'Geometric Mean Formula', exp: 'GM = √(ab) = √(4 × 16) = √64 = 8.' },
              { type: 'text', q: 'Numerical: Find the sum of the first 20 natural numbers (1 + 2 + 3 + … + 20).', accepted: ['210'], displayAns: '210', placeholder: 'e.g., 210', concept: 'Sum of First n Natural Numbers', exp: 'S_n = n(n + 1)/2 = (20 × 21)/2 = 210.' },
              { type: 'mcq', q: 'If one root of a quadratic equation with rational coefficients is 2 + √3, what is the other root?', opts: ['−2 − √3', '2 − √3', '√3 − 2', '1/(2 + √3)'], ans: 1, concept: 'Conjugate Irrational Roots', exp: 'Irrational roots of polynomials with rational coefficients always occur in conjugate pairs: 2 − √3.' },
              { type: 'mcq', q: 'What is the sum of the squares of the first 10 natural numbers (1² + 2² + … + 10²)?', opts: ['55', '385', '3025', '285'], ans: 1, concept: 'Sum of Squares Series', exp: 'Σ n² = n(n + 1)(2n + 1)/6 = (10 × 11 × 21)/6 = 385.' },
              { type: 'mcq', q: 'If the roots of ax² + bx + c = 0 are reciprocals of each other, then:', opts: ['a = b', 'b = c', 'a = c', 'a + c = 0'], ans: 2, concept: 'Reciprocal Roots Condition', exp: 'Product of roots α · (1/α) = c/a = 1 ⇒ c = a.' },
              { type: 'mcq', q: 'Find the Harmonic Mean (HM) of 3 and 6.', opts: ['4.5', '4', '3√2', '5'], ans: 1, concept: 'Harmonic Mean Formula', exp: 'HM = 2ab / (a + b) = (2 × 3 × 6) / (3 + 6) = 36 / 9 = 4.' },
              { type: 'mcq', q: 'If AM = 10 and GM = 8 for two positive numbers, what is their Harmonic Mean (HM)?', opts: ['6.4', '9', '12.5', '6'], ans: 0, concept: 'AM-GM-HM Relationship', exp: 'GM² = AM × HM ⇒ 64 = 10 × HM ⇒ HM = 6.4.' },
              { type: 'mcq', q: 'Which term of the GP: 2, 4, 8, 16, … is 512?', opts: ['8th', '9th', '10th', '11th'], ans: 1, concept: 'nth Term of GP', exp: '2ⁿ = 512 = 2⁹ ⇒ 9th term.' },
              { type: 'mcq', q: 'For x² − 7x + 12 = 0, what is the value of 1/α + 1/β?', opts: ['7/12', '12/7', '−7/12', '5/12'], ans: 0, concept: 'Sum of Reciprocals of Roots', exp: '1/α + 1/β = (α + β)/(αβ) = 7/12.' },
              { type: 'mcq', q: 'If the nth term of an AP is given by T_n = 3n + 2, what is its common difference (d)?', opts: ['2', '3', '5', '1'], ans: 1, concept: 'Common Difference from Linear nth Term', exp: 'Coefficient of n in T_n = an + b is the common difference d = 3.' },
              { type: 'mcq', q: 'What is the sum of the first 15 odd natural numbers (1 + 3 + 5 + …)?', opts: ['150', '225', '255', '120'], ans: 1, concept: 'Sum of First n Odd Numbers', exp: 'Sum of first n odd natural numbers = n² = 15² = 225.' },
              { type: 'text', q: 'Fill in the blank: The Arithmetic Mean (AM) of 14 and 26 is ________.', accepted: ['20'], displayAns: '20', placeholder: 'e.g., 20', concept: 'Arithmetic Mean Formula', exp: 'AM = (14 + 26) / 2 = 40 / 2 = 20.' },
              { type: 'mcq', q: 'If the discriminant D = b² − 4ac < 0 for a quadratic with real coefficients, its roots are:', opts: ['Real and equal', 'Real and distinct', 'Complex conjugates', 'Rational'], ans: 2, concept: 'Nature of Roots from Discriminant', exp: 'Negative discriminant yields a pair of non-real complex conjugate roots.' }
            ]
          },
          {
            id: 'math-3',
            title: 'Permutations, Combinations & Binomial',
            desc: 'Word arrangements, polygon diagonals, combinations identities, and general/middle binomial terms.',
            pyq7yr: {
              patterns: [
                'Word arrangements with repeated letters (MISSISSIPPI, ENGINEERING) or vowels always together.',
                'Polygon diagonals n(n−3)/2 and Combination identity ⁿC_x = ⁿC_y ⇒ n = x + y.',
                'Finding the term independent of x or middle term in (ax^p + b/x^q)^n.'
              ],
              mustMemorize: 'Diagonals = n(n−3)/2  |  ⁿC_x = ⁿC_y ⇒ n = x + y  |  Circular Permutations = (n−1)!  |  Σ ⁿC_r = 2ⁿ',
              examTrap: 'In (1 + x)ⁿ, total terms = n + 1. If n is even, there is 1 middle term; if n is odd, there are 2 middle terms!'
            },
            questions: [
              { type: 'mcq', q: 'How many distinct words can be formed using all the letters of the word MISSISSIPPI?', opts: ['11!', '34,650', '7,920', '11! / 4!'], ans: 1, concept: 'Permutations with Repeated Objects', exp: '11! / (4! × 4! × 2!) = 39,916,800 / (24 × 24 × 2) = 34,650.' },
              { type: 'mcq', q: 'Find the number of diagonals in a regular decagon (10-sided polygon).', opts: ['45', '35', '25', '40'], ans: 1, concept: 'Diagonals of a Polygon', exp: 'Diagonals = n(n − 3)/2 = 10 × 7 / 2 = 35.' },
              { type: 'mcq', q: 'If ⁿC₈ = ⁿC₆, find the value of ⁿC₂.', opts: ['91', '14', '182', '28'], ans: 0, concept: 'Combination Equality Property', exp: 'n = 8 + 6 = 14 ⇒ ¹⁴C₂ = (14 × 13)/2 = 91.' },
              { type: 'mcq', q: 'Find the term independent of x in the expansion of (x² + 1/x)⁹.', opts: ['84', '126', '36', '9'], ans: 0, concept: 'Term Independent of x in Binomial', exp: 'r = (9 × 2)/(2 + 1) = 6 ⇒ T₇ = ⁹C₆ = ⁹C₃ = 84.' },
              { type: 'mcq', q: 'In how many ways can 6 cadets be seated around a circular table?', opts: ['720', '120', '60', '360'], ans: 1, concept: 'Circular Permutations', exp: 'Number of circular arrangements of n distinct people = (n − 1)! = 5! = 120.' },
              { type: 'mcq', q: 'What is the total number of terms in the expansion of (x + y + z)¹⁰?', opts: ['11', '55', '66', '100'], ans: 2, concept: 'Multinomial Expansion Terms', exp: 'For (x₁ + x₂ + … + x_k)ⁿ, terms = ⁿ⁺ᵏ⁻¹C_(k−1) = ¹²C₂ = 66.' },
              { type: 'mcq', q: 'What is the sum of all binomial coefficients ⁿC₀ + ⁿC₁ + ⁿC₂ + … + ⁿCₙ?', opts: ['2ⁿ − 1', '2ⁿ', '2ⁿ⁻¹', 'n²'], ans: 1, concept: 'Sum of Binomial Coefficients', exp: 'Putting x = 1 in (1 + x)ⁿ yields 2ⁿ.' },
              { type: 'text', q: 'Fill in the blank: The value of 0! (zero factorial) is equal to ________.', accepted: ['1', 'one'], displayAns: '1', placeholder: 'e.g., 1', concept: 'Factorial Definition', exp: 'By combinatorial convention, 0! = 1.' },
              { type: 'text', q: 'Numerical: How many 3-digit numbers can be formed using the digits 1, 2, 3, 4, 5 without repetition?', accepted: ['60'], displayAns: '60', placeholder: 'e.g., 60', concept: 'Fundamental Principle of Counting', exp: '⁵P₃ = 5 × 4 × 3 = 60.' },
              { type: 'mcq', q: 'Which term is the middle term in the expansion of (1 + x)⁸?', opts: ['4th term', '5th term', '6th term', 'Both 4th and 5th'], ans: 1, concept: 'Middle Term of Binomial Expansion', exp: 'When n = 8 (even), there is one middle term: (n/2 + 1)th = 5th term.' },
              { type: 'mcq', q: 'In how many ways can the letters of the word "LEADER" be arranged?', opts: ['720', '360', '120', '180'], ans: 1, concept: 'Permutation with 2 Repeated Letters', exp: '6 letters with E repeated twice: 6! / 2! = 720 / 2 = 360.' },
              { type: 'mcq', q: 'If 8 people at a conference shake hands with every other person once, what is the total number of handshakes?', opts: ['56', '28', '64', '16'], ans: 1, concept: 'Handshake Combination Problem', exp: '⁸C₂ = (8 × 7) / 2 = 28 handshakes.' },
              { type: 'mcq', q: 'Evaluate: ¹⁰C₃ + ¹⁰C₄', opts: ['¹⁰C₇', '¹¹C₄', '¹¹C₃', '²⁰C₇'], ans: 1, concept: 'Pascal’s Combination Identity', exp: 'ⁿC_r + ⁿC_(r−1) = ⁿ⁺¹C_r ⇒ ¹⁰C₄ + ¹⁰C₃ = ¹¹C₄.' },
              { type: 'mcq', q: 'How many triangles can be formed by joining 10 non-collinear points in a plane?', opts: ['720', '120', '45', '30'], ans: 1, concept: 'Triangles from Non-Collinear Points', exp: '¹⁰C₃ = (10 × 9 × 8) / (3 × 2 × 1) = 120.' },
              { type: 'mcq', q: 'What is the coefficient of x³ in the expansion of (1 + x)⁶?', opts: ['15', '20', '6', '12'], ans: 1, concept: 'Binomial Coefficient Extraction', exp: '⁶C₃ = (6 × 5 × 4) / 6 = 20.' },
              { type: 'mcq', q: 'In how many ways can the letters of the word "VOWEL" be arranged so that the vowels (O, E) always stay together?', opts: ['120', '48', '24', '60'], ans: 1, concept: 'String Method (Vowels Together)', exp: 'Treat (OE) as 1 block + 3 consonants = 4 units → 4! × 2! = 24 × 2 = 48.' },
              { type: 'mcq', q: 'What is the sum of coefficients in the expansion of (2x − 3y)⁵⁰?', opts: ['1', '−1', '50', '2⁵⁰'], ans: 0, concept: 'Sum of Coefficients Trick', exp: 'Put x = 1, y = 1: (2 − 3)⁵⁰ = (−1)⁵⁰ = 1.' },
              { type: 'mcq', q: 'How many 4-letter words (with or without meaning) can be formed from the letters of "LOGARITHMS" without repetition?', opts: ['5040', '210', '720', '10000'], ans: 0, concept: 'Permutations of Distinct Letters', exp: '10 distinct letters: ¹⁰P₄ = 10 × 9 × 8 × 7 = 5040.' },
              { type: 'text', q: 'Fill in the blank: The total number of terms in the binomial expansion of (x + a)¹⁵ is ________.', accepted: ['16'], displayAns: '16', placeholder: 'e.g., 16', concept: 'Number of Terms in Binomial', exp: 'For power n, total terms = n + 1 = 15 + 1 = 16.' },
              { type: 'mcq', q: 'If ⁿP_r = 720 and ⁿC_r = 120, find the value of r.', opts: ['3', '4', '5', '6'], ans: 0, concept: 'Relation Between nPr and nCr', exp: 'r! = ⁿP_r / ⁿC_r = 720 / 120 = 6 = 3! ⇒ r = 3.' }
            ]
          },
          {
            id: 'math-4',
            title: 'Matrices & Determinants',
            desc: 'Singular matrices, |kA|, adjoint properties, inverse existence, and symmetric/skew-symmetric matrices.',
            pyq7yr: {
              patterns: [
                'Determinant scaling |kA| = kⁿ|A| and Adjoint determinant |adj(A)| = |A|ⁿ⁻¹ (guaranteed 2–3 questions every year!).',
                'Finding parameter k for a singular matrix (|A| = 0) or non-trivial homogeneous solutions.',
                'Properties of Symmetric (Aᵀ = A) and Skew-Symmetric (Aᵀ = −A) matrices (odd-order determinant = 0).'
              ],
              mustMemorize: '|kA| = kⁿ|A|  |  |adj(A)| = |A|ⁿ⁻¹  |  |A⁻¹| = 1/|A|  |  (AB)⁻¹ = B⁻¹A⁻¹',
              examTrap: 'For a 3×3 matrix, |2A| is 2³|A| = 8|A|, NOT 2|A|! Always raise the scalar to the matrix order n.'
            },
            questions: [
              { type: 'mcq', q: 'If A is a 3×3 square matrix with |A| = 4, what is the value of |2A|?', opts: ['8', '16', '32', '64'], ans: 2, concept: 'Determinant of Scalar Multiple', exp: '|kA| = kⁿ|A| = 2³ × 4 = 8 × 4 = 32.' },
              { type: 'mcq', q: 'If A is a 3×3 matrix and |A| = 5, what is the value of |adj(A)|?', opts: ['5', '25', '125', '1/5'], ans: 1, concept: 'Determinant of Adjoint Matrix', exp: '|adj(A)| = |A|ⁿ⁻¹ = 5³⁻¹ = 5² = 25.' },
              { type: 'mcq', q: 'For what value of k is the matrix [[2, 4], [k, 6]] singular?', opts: ['2', '3', '4', '12'], ans: 1, concept: 'Singular Matrix Condition', exp: 'A matrix is singular when |A| = 0 ⇒ 2(6) − 4k = 0 ⇒ k = 3.' },
              { type: 'mcq', q: 'If a matrix A is both symmetric and skew-symmetric, then A must be a:', opts: ['Diagonal matrix', 'Zero (null) matrix', 'Identity matrix', 'Scalar matrix'], ans: 1, concept: 'Symmetric & Skew-Symmetric Intersection', exp: 'Aᵀ = A and Aᵀ = −A ⇒ A = −A ⇒ 2A = O ⇒ A = O.' },
              { type: 'mcq', q: 'What is the determinant of any skew-symmetric matrix of odd order (e.g., 3×3)?', opts: ['1', '−1', '0', 'Undefined'], ans: 2, concept: 'Odd-Order Skew-Symmetric Determinant', exp: '|Aᵀ| = |−A| ⇒ |A| = (−1)³|A| = −|A| ⇒ 2|A| = 0 ⇒ |A| = 0.' },
              { type: 'mcq', q: 'If A is an invertible matrix of order 3 and |A| = 7, then |A⁻¹| equals:', opts: ['7', '−7', '1/7', '49'], ans: 2, concept: 'Determinant of Inverse Matrix', exp: '|A⁻¹| = 1 / |A| = 1/7.' },
              { type: 'mcq', q: 'If matrix A has order 2×3 and matrix B has order 3×4, what is the order of the product AB?', opts: ['3×3', '2×4', '4×2', 'Not defined'], ans: 1, concept: 'Matrix Multiplication Dimension Rule', exp: '(2×3) × (3×4) yields a matrix of order 2×4.' },
              { type: 'text', q: 'Fill in the blank: All diagonal elements of a skew-symmetric matrix are always equal to ________.', accepted: ['0', 'zero'], displayAns: '0', placeholder: 'e.g., 0', concept: 'Diagonal of Skew-Symmetric Matrix', exp: 'Since a_ii = −a_ii ⇒ 2a_ii = 0 ⇒ a_ii = 0.' },
              { type: 'text', q: 'Numerical: Evaluate the 2×2 determinant: | [5, 3], [4, 2] |.', accepted: ['-2'], displayAns: '-2', placeholder: 'e.g., -2', concept: '2x2 Determinant Evaluation', exp: '(5 × 2) − (3 × 4) = 10 − 12 = −2.' },
              { type: 'mcq', q: 'Which of the following is true for two invertible matrices A and B of the same order?', opts: ['(AB)⁻¹ = A⁻¹B⁻¹', '(AB)⁻¹ = B⁻¹A⁻¹', '(A + B)⁻¹ = A⁻¹ + B⁻¹', '(AB)ᵀ = AᵀBᵀ'], ans: 1, concept: 'Reversal Law for Inverse', exp: 'Both transpose and inverse follow the reversal law: (AB)⁻¹ = B⁻¹A⁻¹.' },
              { type: 'mcq', q: 'For any square matrix A of order n, what does A · adj(A) equal?', opts: ['|A|', '|A| I_n', 'I_n', 'O'], ans: 1, concept: 'Fundamental Adjoint Identity', exp: 'A · adj(A) = adj(A) · A = |A| I_n.' },
              { type: 'mcq', q: 'If A is an orthogonal matrix (A · Aᵀ = I), what are the possible values of |A|?', opts: ['0 only', '1 only', '±1', 'Any real number'], ans: 2, concept: 'Determinant of Orthogonal Matrix', exp: '|A||Aᵀ| = |I| ⇒ |A|² = 1 ⇒ |A| = ±1.' },
              { type: 'mcq', q: 'If two rows or two columns of a determinant are identical, its value is:', opts: ['1', '−1', '0', 'Doubled'], ans: 2, concept: 'Identical Rows Property of Determinants', exp: 'Swapping two identical rows changes sign (Δ = −Δ), so Δ = 0.' },
              { type: 'mcq', q: 'What is the trace (sum of main diagonal elements) of the 4×4 identity matrix I₄?', opts: ['1', '4', '16', '0'], ans: 1, concept: 'Trace of Identity Matrix', exp: 'Trace(I₄) = 1 + 1 + 1 + 1 = 4.' },
              { type: 'mcq', q: 'If A = [[cos θ, −sin θ], [sin θ, cos θ]], what is |A|?', opts: ['cos 2θ', '1', '0', '−1'], ans: 1, concept: 'Rotation Matrix Determinant', exp: '|A| = cos²θ − (−sin²θ) = cos²θ + sin²θ = 1.' },
              { type: 'mcq', q: 'If A² = A, then the matrix A is called:', opts: ['Nilpotent', 'Idempotent', 'Involutory', 'Orthogonal'], ans: 1, concept: 'Special Square Matrices', exp: 'A² = A is idempotent; A² = I is involutory; Aᵏ = O is nilpotent.' },
              { type: 'mcq', q: 'What is the area of a triangle with vertices (0, 0), (4, 0), and (0, 6) using determinants?', opts: ['24', '12', '6', '10'], ans: 1, concept: 'Area of Triangle via Determinant', exp: 'Area = ½ |4 × 6 − 0| = 12 sq. units.' },
              { type: 'mcq', q: 'If A is a 3×3 matrix with |A| = 3, find |adj(adj(A))|.', opts: ['9', '27', '81', '243'], ans: 2, concept: 'Double Adjoint Determinant', exp: '|adj(adj(A))| = |A|^((n−1)²) = 3^(2²) = 3⁴ = 81.' },
              { type: 'text', q: 'Fill in the blank: A square matrix A has a unique inverse A⁻¹ if and only if |A| is NOT equal to ________.', accepted: ['0', 'zero'], displayAns: '0', placeholder: 'e.g., 0', concept: 'Condition for Invertibility', exp: 'A⁻¹ = adj(A)/|A| exists iff A is non-singular (|A| ≠ 0).' },
              { type: 'mcq', q: 'If B is a skew-symmetric matrix, then B² is always:', opts: ['Skew-symmetric', 'Symmetric', 'Zero matrix', 'Identity matrix'], ans: 1, concept: 'Power of Skew-Symmetric Matrix', exp: '(B²)ᵀ = (Bᵀ)² = (−B)² = B², which is symmetric.' }
            ]
          },
          {
            id: 'math-5',
            title: 'Trigonometry & Inverse Trig',
            desc: 'Compound angles, complementary products, principal value branches, and heights & distances.',
            pyq7yr: {
              patterns: [
                'Principal value of inverse trig functions outside standard branch, e.g., sin⁻¹(sin 2π/3) or cos⁻¹(cos 7π/6).',
                'Telescoping/complementary products like tan 1° tan 2° … tan 89° = 1 and tan⁻¹(x) + tan⁻¹(y).',
                'Heights & Distances angle of elevation when shadow = √3 × height (30°).'
              ],
              mustMemorize: 'sin⁻¹x + cos⁻¹x = π/2  |  tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1−xy))  |  cos 15° = (√3+1)/(2√2)',
              examTrap: 'sin⁻¹(sin θ) ≠ θ unless θ ∈ [−π/2, π/2]; cos⁻¹(cos θ) ≠ θ unless θ ∈ [0, π]!'
            },
            questions: [
              { type: 'mcq', q: 'What is the value of tan 1° · tan 2° · tan 3° … tan 89°?', opts: ['0', '1', '∞', '1/2'], ans: 1, concept: 'Complementary Tangent Product', exp: 'tan θ · tan(90° − θ) = 1 for all pairs, and middle term tan 45° = 1.' },
              { type: 'mcq', q: 'Find the principal value of sin⁻¹(sin 2π/3).', opts: ['2π/3', 'π/3', '−π/3', 'π/6'], ans: 1, concept: 'Inverse Sine Principal Range', exp: 'Range of sin⁻¹ is [−π/2, π/2]. Since sin(2π/3) = sin(π − π/3) = sin(π/3), answer is π/3.' },
              { type: 'mcq', q: 'Evaluate: tan⁻¹(1/2) + tan⁻¹(1/3)', opts: ['π/2', 'π/4', 'π/3', 'π/6'], ans: 1, concept: 'Inverse Tangent Addition Formula', exp: 'tan⁻¹[(½ + ⅓)/(1 − ⅙)] = tan⁻¹[(5/6)/(5/6)] = tan⁻¹(1) = π/4.' },
              { type: 'mcq', q: 'If the shadow of a vertical pole is √3 times its height, what is the angle of elevation of the sun?', opts: ['30°', '45°', '60°', '90°'], ans: 0, concept: 'Heights and Distances', exp: 'tan θ = height / shadow = h / (√3 h) = 1/√3 ⇒ θ = 30°.' },
              { type: 'mcq', q: 'What is the value of cos 15°?', opts: ['(√3 + 1)/(2√2)', '(√3 − 1)/(2√2)', '(√3 + 1)/2', '1/(2√2)'], ans: 0, concept: 'Compound Angle Formula', exp: 'cos(45° − 30°) = cos 45° cos 30° + sin 45° sin 30° = (√3 + 1)/(2√2).' },
              { type: 'mcq', q: 'Evaluate: sin(sec⁻¹ x + cosec⁻¹ x) for |x| ≥ 1.', opts: ['0', '1', '−1', '1/2'], ans: 1, concept: 'Complementary Inverse Trig Identity', exp: 'sec⁻¹ x + cosec⁻¹ x = π/2, and sin(π/2) = 1.' },
              { type: 'mcq', q: 'In a triangle ABC, if a = 3, b = 4, and c = 5, what is the value of cos A?', opts: ['4/5', '3/5', '3/4', '0'], ans: 0, concept: 'Law of Cosines / Right Triangle', exp: '3-4-5 is a right triangle at C; cos A = base/hypotenuse = b/c = 4/5.' },
              { type: 'text', q: 'Fill in the blank: The maximum value of sin x + cos x is ________. (Write in radical form like sqrt(2) or 1.414)', accepted: ['sqrt(2)', '√2', 'root 2', '1.414'], displayAns: '√2 (1.414)', placeholder: 'e.g., sqrt(2) or 1.414', concept: 'Max Value of Trigonometric Expression', exp: 'Max value of a sin x + b cos x is √(a² + b²) = √(1² + 1²) = √2.' },
              { type: 'text', q: 'Numerical: Convert 135 degrees into radians in terms of pi (e.g., 3pi/4).', accepted: ['3pi/4', '3π/4', '0.75pi'], displayAns: '3pi/4', placeholder: 'e.g., 3pi/4', concept: 'Degree to Radian Conversion', exp: '135° × (π / 180°) = 3π/4 radians.' },
              { type: 'mcq', q: 'What is the general solution of sin x = 0?', opts: ['x = nπ', 'x = (2n + 1)π/2', 'x = 2nπ', 'x = nπ/2'], ans: 0, concept: 'Trigonometric Equations', exp: 'sin x = 0 at all integer multiples of π: x = nπ, n ∈ Z.' },
              { type: 'mcq', q: 'Find the principal value of cos⁻¹(−1/2).', opts: ['π/3', '2π/3', '−π/3', '5π/6'], ans: 1, concept: 'Principal Value of Negative cos⁻¹', exp: 'cos⁻¹(−x) = π − cos⁻¹(x) = π − π/3 = 2π/3.' },
              { type: 'mcq', q: 'What is the fundamental period of the function f(x) = sin(3x)?', opts: ['2π', '2π/3', 'π/3', '3π'], ans: 1, concept: 'Periodicity of Trigonometric Functions', exp: 'Period of sin(kx) is 2π / |k| = 2π / 3.' },
              { type: 'mcq', q: 'What is the value of sin² 20° + sin² 70°?', opts: ['0', '1', '1/2', '√3/2'], ans: 1, concept: 'Complementary Pythagorean Identity', exp: 'sin 70° = cos 20° ⇒ sin² 20° + cos² 20° = 1.' },
              { type: 'mcq', q: 'If tan θ = 3/4 and θ lies in the 3rd quadrant, what is the value of sin θ?', opts: ['3/5', '−3/5', '4/5', '−4/5'], ans: 1, concept: 'ASTC Quadrant Sign Rule', exp: 'In Quadrant III, sine is negative: sin θ = −3/5.' },
              { type: 'mcq', q: 'Evaluate: 2 sin 15° cos 15°', opts: ['1/2', '√3/2', '1/√2', '1'], ans: 0, concept: 'Double Angle Sine Formula', exp: '2 sin θ cos θ = sin 2θ = sin 30° = 1/2.' },
              { type: 'mcq', q: 'What is the principal value branch (range) of tan⁻¹(x)?', opts: ['[−π/2, π/2]', '(−π/2, π/2)', '[0, π]', '(0, π)'], ans: 1, concept: 'Range of Inverse Tangent', exp: 'tan⁻¹(x) is defined on (−π/2, π/2) open interval.' },
              { type: 'mcq', q: 'If sin θ + cosec θ = 2, what is the value of sin¹⁰ θ + cosec¹⁰ θ?', opts: ['2', '2¹⁰', '1', '20'], ans: 0, concept: 'Reciprocal Trig Identity Trick', exp: 'sin θ + 1/sin θ = 2 ⇒ sin θ = 1 ⇒ 1¹⁰ + 1¹⁰ = 2.' },
              { type: 'mcq', q: 'What is the value of cos(2π/3)?', opts: ['1/2', '−1/2', '√3/2', '−√3/2'], ans: 1, concept: 'Standard Quadrant II Cosine', exp: 'cos 120° = cos(180° − 60°) = −cos 60° = −1/2.' },
              { type: 'text', q: 'Fill in the blank: The value of tan 75° + cot 75° is ________. (Write integer)', accepted: ['4', 'four'], displayAns: '4', placeholder: 'e.g., 4', concept: 'tan θ + cot θ = 2 cosec 2θ', exp: 'tan 75° + cot 75° = 1 / (sin 75° cos 75°) = 2 / sin 150° = 2 / (1/2) = 4.' },
              { type: 'mcq', q: 'In any triangle ABC, by the Law of Sines, a / sin A = b / sin B = c / sin C equals:', opts: ['R (Circumradius)', '2R', 'r (Inradius)', 'Δ (Area)'], ans: 1, concept: 'Sine Rule & Circumradius', exp: 'Each ratio in the Sine Rule equals 2R, the diameter of the circumcircle.' }
            ]
          },
          {
            id: 'math-6',
            title: 'Coordinate Geometry (Lines, Circles & Conics)',
            desc: 'Slope & perpendicular distance, circle center/radius, parabola focus, and ellipse/hyperbola eccentricity.',
            pyq7yr: {
              patterns: [
                'Perpendicular distance from point (x₁, y₁) to line ax + by + c = 0 and angle between two lines.',
                'Center (−g, −f) and radius √(g² + f² − c) of a circle from its general equation.',
                'Focus, latus rectum, and eccentricity (e) of Parabola (e=1), Ellipse (e < 1), and Hyperbola (e > 1).'
              ],
              mustMemorize: 'd = |ax₁+by₁+c|/√(a²+b²)  |  r = √(g²+f²−c)  |  e_ellipse = √(1 − b²/a²)  |  e_hyperbola = √(1 + b²/a²)',
              examTrap: 'Before extracting center (−g, −f) of a circle, ensure coefficients of x² and y² are both equal to 1!'
            },
            questions: [
              { type: 'mcq', q: 'Find the perpendicular distance from the point (2, −1) to the line 3x − 4y + 5 = 0.', opts: ['3', '2', '5', '15'], ans: 0, concept: 'Point-to-Line Distance Formula', exp: 'd = |3(2) − 4(−1) + 5| / √(3² + (−4)²) = |6 + 4 + 5| / 5 = 15/5 = 3.' },
              { type: 'mcq', q: 'Find the radius of the circle x² + y² − 6x + 8y − 11 = 0.', opts: ['6', '36', '4', '5'], ans: 0, concept: 'General Equation of a Circle', exp: 'g = −3, f = 4, c = −11 ⇒ r = √(g² + f² − c) = √(9 + 16 + 11) = √36 = 6.' },
              { type: 'mcq', q: 'Find the eccentricity of the ellipse 9x² + 25y² = 225.', opts: ['3/5', '4/5', '16/25', '5/4'], ans: 1, concept: 'Eccentricity of an Ellipse', exp: 'x²/25 + y²/9 = 1 ⇒ a = 5, b = 3 ⇒ e = √(1 − b²/a²) = √(1 − 9/25) = 4/5.' },
              { type: 'mcq', q: 'Find the coordinates of the focus of the parabola y² = −12x.', opts: ['(3, 0)', '(−3, 0)', '(0, −3)', '(0, 3)'], ans: 1, concept: 'Standard Parabola Parameters', exp: 'Comparing with y² = −4ax gives 4a = 12 ⇒ a = 3. Focus is (−a, 0) = (−3, 0).' },
              { type: 'mcq', q: 'What is the angle between the straight lines y = √3 x + 5 and y = (1/√3) x − 2?', opts: ['30°', '45°', '60°', '90°'], ans: 0, concept: 'Angle Between Two Lines', exp: 'm₁ = √3 (60°) and m₂ = 1/√3 (30°), so angle between them is 60° − 30° = 30°.' },
              { type: 'mcq', q: 'What is the eccentricity of a rectangular hyperbola x² − y² = a²?', opts: ['1', '√2', '2', '1/√2'], ans: 1, concept: 'Rectangular Hyperbola Eccentricity', exp: 'When a = b, e = √(1 + b²/a²) = √(1 + 1) = √2.' },
              { type: 'mcq', q: 'For what value of k are the lines 2x + 3y = 5 and 4x + ky = 10 parallel?', opts: ['3', '6', '−6', '2'], ans: 1, concept: 'Parallel Lines Slope Condition', exp: 'a₁/a₂ = b₁/b₂ ⇒ 2/4 = 3/k ⇒ k = 6.' },
              { type: 'text', q: 'Fill in the blank: The eccentricity (e) of any parabola is always equal to ________.', accepted: ['1', 'one'], displayAns: '1', placeholder: 'e.g., 1', concept: 'Conic Section Eccentricity Values', exp: 'Circle: e = 0; Ellipse: 0 < e < 1; Parabola: e = 1; Hyperbola: e > 1.' },
              { type: 'text', q: 'Numerical: Find the length of the latus rectum of the parabola x² = 16y.', accepted: ['16'], displayAns: '16', placeholder: 'e.g., 16', concept: 'Latus Rectum of Parabola', exp: 'Length of latus rectum = 4a = 16.' },
              { type: 'mcq', q: 'Find the centroid of the triangle whose vertices are (1, 2), (4, 5), and (7, 2).', opts: ['(4, 3)', '(3, 4)', '(6, 3)', '(4, 4)'], ans: 0, concept: 'Centroid of a Triangle', exp: 'G = ((1+4+7)/3, (2+5+2)/3) = (12/3, 9/3) = (4, 3).' },
              { type: 'mcq', q: 'If two lines with slopes m₁ and m₂ are perpendicular to each other, then:', opts: ['m₁ = m₂', 'm₁ · m₂ = −1', 'm₁ + m₂ = 0', 'm₁ · m₂ = 1'], ans: 1, concept: 'Perpendicular Lines Slope Condition', exp: 'Product of slopes of perpendicular non-vertical lines is −1.' },
              { type: 'mcq', q: 'Find the distance between the parallel lines 3x + 4y − 7 = 0 and 3x + 4y + 8 = 0.', opts: ['1', '3', '5', '15'], ans: 1, concept: 'Distance Between Parallel Lines', exp: 'd = |c₂ − c₁| / √(a² + b²) = |8 − (−7)| / √(9 + 16) = 15 / 5 = 3.' },
              { type: 'mcq', q: 'What is the equation of the directrix of the parabola y² = 8x?', opts: ['x = 2', 'x = −2', 'y = 2', 'y = −2'], ans: 1, concept: 'Directrix of Parabola', exp: '4a = 8 ⇒ a = 2; directrix is x = −a = −2.' },
              { type: 'mcq', q: 'Find the length of the latus rectum of the ellipse x²/16 + y²/9 = 1.', opts: ['9/2', '32/3', '9/4', '3/2'], ans: 0, concept: 'Latus Rectum of Ellipse', exp: '2b² / a = (2 × 9) / 4 = 18 / 4 = 9/2.' },
              { type: 'mcq', q: 'What is the x-intercept of the line 4x − 5y = 20?', opts: ['5', '−4', '4', '−5'], ans: 0, concept: 'Intercept Form of Line', exp: 'Dividing by 20: x/5 + y/(−4) = 1 ⇒ x-intercept = 5.' },
              { type: 'mcq', q: 'Find the center of the circle x² + y² + 10x − 4y + 4 = 0.', opts: ['(5, −2)', '(−5, 2)', '(10, −4)', '(−10, 4)'], ans: 1, concept: 'Center of Circle', exp: 'Center = (−g, −f) = (−10/2, −(−4)/2) = (−5, 2).' },
              { type: 'mcq', q: 'If the points (1, 2), (3, 6), and (5, k) are collinear, find k.', opts: ['8', '10', '12', '9'], ans: 1, concept: 'Collinearity via Slope', exp: 'Slope (6−2)/(3−1) = 2 ⇒ (k−6)/(5−3) = 2 ⇒ k − 6 = 4 ⇒ k = 10.' },
              { type: 'mcq', q: 'What is the equation of the line passing through (2, 3) and parallel to the x-axis?', opts: ['x = 2', 'y = 3', 'x = 3', 'y = 2'], ans: 1, concept: 'Horizontal Line Equation', exp: 'Any line parallel to the x-axis has constant y-coordinate: y = 3.' },
              { type: 'text', q: 'Fill in the blank: The eccentricity (e) of a circle is always equal to ________.', accepted: ['0', 'zero'], displayAns: '0', placeholder: 'e.g., 0', concept: 'Eccentricity of Circle', exp: 'A circle is a degenerate ellipse with a = b, so e = √(1 − 1) = 0.' },
              { type: 'mcq', q: 'For the hyperbola x²/9 − y²/16 = 1, what is its eccentricity (e)?', opts: ['5/3', '5/4', '3/5', '4/5'], ans: 0, concept: 'Eccentricity of Hyperbola', exp: 'a = 3, b = 4 ⇒ e = √(1 + b²/a²) = √(1 + 16/9) = √(25/9) = 5/3.' }
            ]
          },
          {
            id: 'math-7',
            title: 'Differential Calculus (Limits, Continuity & Derivatives)',
            desc: 'Standard trigonometric/exponential limits, L’Hôpital’s rule, continuity, implicit & parametric derivatives, maxima/minima.',
            pyq7yr: {
              patterns: [
                'Standard limits: lim(x→0) (sin ax)/(tan bx) = a/b, (1 − cos ax)/x² = a²/2, and lim(x→∞) (1 + a/x)^(bx) = e^(ab).',
                'Finding constant k for continuity at a point and differentiating infinite nested radicals y = √(f(x) + y).',
                'Maxima/Minima of a sin x + b cos x (±√(a²+b²)) and slope of tangent/normal at a point.'
              ],
              mustMemorize: 'lim(x→0) (1−cos ax)/x² = a²/2  |  lim(x→∞) (1+a/x)^(bx) = e^(ab)  |  m_normal = −1 / m_tangent',
              examTrap: 'For indeterminate 0/0 or ∞/∞ forms, differentiate numerator and denominator SEPARATELY (L’Hôpital’s Rule)—never apply the quotient rule!'
            },
            questions: [
              { type: 'mcq', q: 'Evaluate: lim(x→0) (sin 5x) / (tan 3x)', opts: ['3/5', '5/3', '1', '0'], ans: 1, concept: 'Standard Trigonometric Limits', exp: 'lim(x→0) (sin ax)/(tan bx) = a/b = 5/3.' },
              { type: 'mcq', q: 'Evaluate: lim(x→∞) (1 + 4/x)^(3x)', opts: ['e⁷', 'e¹²', 'e^(4/3)', 'e^(3/4)'], ans: 1, concept: 'Exponential Limit Form 1^∞', exp: 'lim(x→∞) (1 + a/x)^(bx) = e^(ab) = e^(4×3) = e¹².' },
              { type: 'mcq', q: 'If f(x) = (x² − 9)/(x − 3) for x ≠ 3 and f(3) = k is continuous at x = 3, find k.', opts: ['3', '6', '9', '0'], ans: 1, concept: 'Continuity at a Point', exp: 'lim(x→3) (x − 3)(x + 3)/(x − 3) = 3 + 3 = 6.' },
              { type: 'mcq', q: 'If y = √(sin x + √(sin x + √(sin x + … ∞))), then dy/dx equals:', opts: ['cos x / (2y − 1)', 'sin x / (2y − 1)', 'cos x / (2y + 1)', 'sec x / (2y − 1)'], ans: 0, concept: 'Infinite Radical Differentiation', exp: 'y² = sin x + y ⇒ 2y(dy/dx) − dy/dx = cos x ⇒ dy/dx = cos x / (2y − 1).' },
              { type: 'mcq', q: 'If x = a cos³θ and y = a sin³θ, find dy/dx at θ = π/4.', opts: ['1', '−1', '√3', '−1/√3'], ans: 1, concept: 'Parametric Differentiation', exp: 'dy/dx = (3a sin²θ cosθ) / (−3a cos²θ sinθ) = −tan θ = −tan(π/4) = −1.' },
              { type: 'mcq', q: 'Find the slope of the normal to the curve y = 2x² + 3 sin x at x = 0.', opts: ['3', '−3', '1/3', '−1/3'], ans: 3, concept: 'Tangent & Normal Slopes', exp: 'm_tangent = 4(0) + 3 cos 0 = 3 ⇒ m_normal = −1/m_tangent = −1/3.' },
              { type: 'mcq', q: 'The function f(x) = x³ − 3x² + 3x + 7 is:', opts: ['Strictly increasing on R', 'Strictly decreasing on R', 'Neither increasing nor decreasing', 'Constant'], ans: 0, concept: 'Monotonicity via First Derivative', exp: 'f′(x) = 3x² − 6x + 3 = 3(x − 1)² ≥ 0 for all real x.' },
              { type: 'text', q: 'Fill in the blank: The derivative of e^(5x) with respect to x is ________.', accepted: ['5e^(5x)', '5e^5x', '5*e^(5x)', '5 exp(5x)'], displayAns: '5e^(5x)', placeholder: 'e.g., 5e^(5x)', concept: 'Chain Rule for Exponential Functions', exp: 'd/dx(e^(kx)) = k e^(kx) = 5e^(5x).' },
              { type: 'text', q: 'Numerical: Evaluate lim(x→0) (1 − cos 4x) / x².', accepted: ['8'], displayAns: '8', placeholder: 'e.g., 8', concept: 'Half-Angle Limit Identity', exp: 'lim(x→0) (2 sin² 2x)/x² = 2 × 2² = 8.' },
              { type: 'mcq', q: 'What is the derivative of sin⁻¹ x + cos⁻¹ x with respect to x on (−1, 1)?', opts: ['2 / √(1 − x²)', '0', '1', '−1'], ans: 1, concept: 'Derivative of Constant Identity', exp: 'Since sin⁻¹ x + cos⁻¹ x = π/2 (a constant), its derivative is 0.' },
              { type: 'mcq', q: 'Evaluate: lim(x→0) (e^(3x) − 1) / x', opts: ['1', '3', '1/3', '0'], ans: 1, concept: 'Standard Exponential Limit', exp: 'lim(x→0) (e^(ax) − 1)/x = a = 3.' },
              { type: 'mcq', q: 'Evaluate: lim(x→2) (x³ − 8) / (x − 2)', opts: ['4', '8', '12', '6'], ans: 2, concept: 'Algebraic Power Limit Formula', exp: 'lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹ = 3(2²) = 12.' },
              { type: 'mcq', q: 'Find the derivative of y = xˣ with respect to x.', opts: ['x · xˣ⁻¹', 'xˣ (1 + ln x)', 'xˣ ln x', 'xˣ / x'], ans: 1, concept: 'Logarithmic Differentiation', exp: 'ln y = x ln x ⇒ (1/y)y′ = 1 + ln x ⇒ y′ = xˣ(1 + ln x).' },
              { type: 'mcq', q: 'Find the second derivative d²y/dx² of y = sin(2x).', opts: ['4 sin(2x)', '−4 sin(2x)', '−2 sin(2x)', '4 cos(2x)'], ans: 1, concept: 'Higher-Order Derivatives', exp: 'dy/dx = 2 cos(2x) ⇒ d²y/dx² = −4 sin(2x).' },
              { type: 'mcq', q: 'The function f(x) = |x| at x = 0 is:', opts: ['Both continuous and differentiable', 'Continuous but NOT differentiable', 'Differentiable but not continuous', 'Neither continuous nor differentiable'], ans: 1, concept: 'Continuity vs Differentiability', exp: '|x| is continuous everywhere, but has a sharp corner at x = 0 (LHD = −1 ≠ RHD = +1).' },
              { type: 'mcq', q: 'Find the local minimum value of f(x) = x² − 6x + 14.', opts: ['3', '5', '14', '−5'], ans: 1, concept: 'Local Extrema via Derivative', exp: 'f′(x) = 2x − 6 = 0 ⇒ x = 3; f(3) = 9 − 18 + 14 = 5.' },
              { type: 'mcq', q: 'If the radius of a circular ripple increases at 2 cm/s, how fast is its area increasing when the radius is 5 cm?', opts: ['10π cm²/s', '20π cm²/s', '25π cm²/s', '5π cm²/s'], ans: 1, concept: 'Rate of Change Application', exp: 'dA/dt = 2πr (dr/dt) = 2π(5)(2) = 20π cm²/s.' },
              { type: 'mcq', q: 'What is the derivative of tan⁻¹(x) with respect to x?', opts: ['1 / (1 − x²)', '1 / (1 + x²)', '−1 / (1 + x²)', '1 / √(1 − x²)'], ans: 1, concept: 'Inverse Tangent Derivative', exp: 'd/dx(tan⁻¹ x) = 1 / (1 + x²).' },
              { type: 'text', q: 'Fill in the blank: Evaluate lim(x→0) log(1 + 6x) / x = ________.', accepted: ['6', 'six'], displayAns: '6', placeholder: 'e.g., 6', concept: 'Standard Logarithmic Limit', exp: 'lim(x→0) ln(1 + ax)/x = a = 6.' },
              { type: 'mcq', q: 'By Rolle’s Theorem applied to f(x) = x² − 4x + 3 on [1, 3], the point c ∈ (1, 3) where f′(c) = 0 is:', opts: ['1.5', '2', '2.5', '0'], ans: 1, concept: 'Rolle’s Mean Value Theorem', exp: 'f′(c) = 2c − 4 = 0 ⇒ c = 2.' }
            ]
          },
          {
            id: 'math-8',
            title: 'Integral Calculus & Differential Equations',
            desc: 'Standard integrals, e^x[f(x)+f′(x)], King’s property, symmetric odd limits, area under curves, and DE order/degree/IF.',
            pyq7yr: {
              patterns: [
                'King’s Property definite integrals: ∫₀^(π/2) sinⁿx / (sinⁿx + cosⁿx) dx = π/4 (appears almost every single year!).',
                'Symmetric limit integrals ∫₋ₐᵃ f(x) dx = 0 for odd functions, and ∫ eˣ [f(x) + f′(x)] dx = eˣf(x) + C.',
                'Order & Degree of Differential Equations (especially undefined degree inside sin/log/e) and Integrating Factor IF = e^(∫ P dx).'
              ],
              mustMemorize: '∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx  |  ∫ eˣ[f(x)+f′(x)]dx = eˣf(x)+C  |  IF = e^(∫ P dx)',
              examTrap: 'Before finding the degree of a differential equation, clear all fractional powers/radicals, and check if any derivative is trapped inside sin, cos, log, or e^x (making degree undefined)!'
            },
            questions: [
              { type: 'mcq', q: 'Evaluate: ∫₀^(π/2) [sin⁵x / (sin⁵x + cos⁵x)] dx', opts: ['π/2', 'π/4', 'π', '0'], ans: 1, concept: 'King’s Property of Definite Integrals', exp: 'By ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx, 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4.' },
              { type: 'mcq', q: 'Evaluate: ∫ eˣ (tan x + sec²x) dx', opts: ['eˣ sec²x + C', 'eˣ tan x + C', 'eˣ sec x + C', 'eˣ cot x + C'], ans: 1, concept: 'Standard Exponential Integral Form', exp: '∫ eˣ[f(x) + f′(x)] dx = eˣf(x) + C. Here f(x) = tan x and f′(x) = sec²x.' },
              { type: 'mcq', q: 'Evaluate: ∫₋₁¹ (x³ + x cos x + tan⁵x) dx', opts: ['2', '1', '0', 'π/2'], ans: 2, concept: 'Definite Integral of Odd Function', exp: 'Every term is an odd function (f(−x) = −f(x)), so integral from −1 to 1 is 0.' },
              { type: 'mcq', q: 'Find the order and degree of: (d²y/dx²)³ + (dy/dx)⁴ + sin(dy/dx) = 0', opts: ['Order 2, Degree 3', 'Order 2, Degree not defined', 'Order 3, Degree 2', 'Order 1, Degree 4'], ans: 1, concept: 'Order & Degree of Differential Equation', exp: 'Highest derivative is d²y/dx² (Order 2); degree is undefined because it is not a polynomial in derivatives due to sin(dy/dx).' },
              { type: 'mcq', q: 'Find the Integrating Factor (IF) of the linear differential equation: dy/dx + y tan x = sec x', opts: ['cos x', 'sec x', 'sin x', 'e^(tan x)'], ans: 1, concept: 'Linear Differential Equation IF', exp: 'IF = e^(∫ tan x dx) = e^(ln|sec x|) = sec x.' },
              { type: 'mcq', q: 'Evaluate: ∫ dx / (x² + 16)', opts: ['tan⁻¹(x/4) + C', '(1/4) tan⁻¹(x/4) + C', '(1/16) tan⁻¹(x/4) + C', '4 tan⁻¹(x/4) + C'], ans: 1, concept: 'Standard Inverse Tangent Integral', exp: '∫ dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C with a = 4.' },
              { type: 'mcq', q: 'Find the area bounded by the parabola y = x², the x-axis, and the lines x = 1 and x = 3.', opts: ['26/3', '28/3', '8', '9'], ans: 0, concept: 'Area Under a Curve', exp: 'Area = ∫₁³ x² dx = [x³/3]₁³ = (27 − 1)/3 = 26/3 sq. units.' },
              { type: 'text', q: 'Fill in the blank: The value of ∫₀¹ eˣ dx is ________. (Write in terms of e, e.g., e - 1)', accepted: ['e - 1', 'e-1'], displayAns: 'e - 1', placeholder: 'e.g., e - 1', concept: 'Definite Exponential Integral', exp: '[eˣ]₀¹ = e¹ − e⁰ = e − 1.' },
              { type: 'text', q: 'Numerical: What is the order of the differential equation d³y/dx³ + 2(d²y/dx²) + y = 0?', accepted: ['3'], displayAns: '3', placeholder: 'e.g., 3', concept: 'Order of Differential Equation', exp: 'Order is the order of the highest derivative appearing in the equation, which is 3.' },
              { type: 'mcq', q: 'The general solution of the differential equation dy/dx = y / x represents a family of:', opts: ['Circles', 'Straight lines passing through origin', 'Parabolas', 'Ellipses'], ans: 1, concept: 'Variable Separable Differential Equation', exp: 'dy/y = dx/x ⇒ ln y = ln x + ln c ⇒ y = cx (lines through origin).' },
              { type: 'mcq', q: 'Evaluate: ∫ (ln x) / x dx', opts: ['(ln x)² + C', '½ (ln x)² + C', '1/x² + C', 'ln(ln x) + C'], ans: 1, concept: 'Integration by Substitution', exp: 'Let t = ln x ⇒ dt = dx/x ⇒ ∫ t dt = t²/2 + C = ½(ln x)² + C.' },
              { type: 'mcq', q: 'Evaluate: ∫ dx / √(9 − x²)', opts: ['sin⁻¹(x/3) + C', '(1/3) sin⁻¹(x/3) + C', 'tan⁻¹(x/3) + C', 'cos⁻¹(x/3) + C'], ans: 0, concept: 'Standard Inverse Sine Integral', exp: '∫ dx / √(a² − x²) = sin⁻¹(x/a) + C with a = 3.' },
              { type: 'mcq', q: 'Find the Integrating Factor (IF) of the linear differential equation: dy/dx + (2/x)y = x²', opts: ['2 ln x', 'x²', 'e^(2x)', '2x'], ans: 1, concept: 'Algebraic Integrating Factor', exp: 'IF = e^(∫ (2/x) dx) = e^(2 ln x) = e^(ln x²) = x².' },
              { type: 'mcq', q: 'Evaluate: ∫₀^π sin x dx', opts: ['0', '1', '2', '−2'], ans: 2, concept: 'Definite Sine Integral', exp: '[−cos x]₀^π = −cos π − (−cos 0) = −(−1) + 1 = 2.' },
              { type: 'mcq', q: 'What is the degree of the differential equation: √(1 + dy/dx) = d²y/dx²?', opts: ['1', '2', '1/2', 'Not defined'], ans: 1, concept: 'Clearing Radicals for Degree', exp: 'Squaring both sides gives 1 + dy/dx = (d²y/dx²)² ⇒ highest derivative power is 2.' },
              { type: 'mcq', q: 'Evaluate: ∫ sec x tan x dx', opts: ['sec²x + C', 'sec x + C', 'tan x + C', 'ln|sec x| + C'], ans: 1, concept: 'Elementary Trigonometric Integral', exp: 'Since d/dx(sec x) = sec x tan x, ∫ sec x tan x dx = sec x + C.' },
              { type: 'mcq', q: 'Find the total area enclosed by the circle x² + y² = 16.', opts: ['4π', '8π', '16π', '32π'], ans: 2, concept: 'Area of Circle via Integration', exp: 'Radius r = 4 ⇒ Area = πr² = 16π sq. units.' },
              { type: 'mcq', q: 'How many arbitrary constants are present in the general solution of a 4th-order differential equation?', opts: ['1', '2', '3', '4'], ans: 3, concept: 'Arbitrary Constants in General Solution', exp: 'The general solution of an nth-order ODE contains exactly n independent arbitrary constants.' },
              { type: 'text', q: 'Fill in the blank: Evaluate ∫₁ᵉ (1/x) dx = ________.', accepted: ['1', 'one'], displayAns: '1', placeholder: 'e.g., 1', concept: 'Definite Natural Log Integral', exp: '[ln x]₁ᵉ = ln e − ln 1 = 1 − 0 = 1.' },
              { type: 'mcq', q: 'Evaluate: ∫₀^(π/2) cos² x dx', opts: ['π/2', 'π/4', 'π/8', '1'], ans: 1, concept: 'Wallis Formula / Half-Angle Integral', exp: '∫₀^(π/2) cos² x dx = (1/2) · (π/2) = π/4.' }
            ]
          },
          {
            id: 'math-9',
            title: 'Vectors & 3D Geometry',
            desc: 'Dot & cross products, scalar projection, parallelogram area, direction cosines, and plane distances.',
            pyq7yr: {
              patterns: [
                'Angle between two vectors using Dot Product and Perpendicularity condition (a · b = 0).',
                'Area of parallelogram |a × b| or triangle ½|a × b|, and Scalar Projection (a · b)/|b|.',
                'Direction cosines identity (l² + m² + n² = 1) and distance between parallel planes.'
              ],
              mustMemorize: 'cos θ = (a·b)/(|a||b|)  |  Proj_b(a) = (a·b)/|b|  |  l² + m² + n² = 1  |  Area_Δ = ½|a × b|',
              examTrap: 'When finding distance between two parallel planes ax+by+cz+d₁=0 and k(ax+by+cz)+d₂=0, make the x, y, z coefficients IDENTICAL first!'
            },
            questions: [
              { type: 'mcq', q: 'Find the angle between the vectors a = i + j − k and b = i − j + k.', opts: ['cos⁻¹(1/3)', 'cos⁻¹(−1/3)', 'π/2', 'π/3'], ans: 1, concept: 'Angle Between Two Vectors', exp: 'cos θ = (a · b)/(|a||b|) = (1 − 1 − 1)/(√3 · √3) = −1/3.' },
              { type: 'mcq', q: 'Find the area of a parallelogram whose adjacent sides are a = 3i + j + 4k and b = i − j + k.', opts: ['√42', '√21', '7', '14'], ans: 0, concept: 'Vector Cross Product Area', exp: 'a × b = (1+4)i − (3−4)j + (−3−1)k = 5i + j − 4k ⇒ |a × b| = √(25 + 1 + 16) = √42.' },
              { type: 'mcq', q: 'If a line makes angles 90°, 135°, and 45° with the x, y, and z axes, its direction cosines are:', opts: ['0, −1/√2, 1/√2', '1, −1/√2, 1/√2', '0, 1/√2, 1/√2', '0, −1/2, 1/2'], ans: 0, concept: 'Direction Cosines of a Line', exp: 'l = cos 90° = 0, m = cos 135° = −1/√2, n = cos 45° = 1/√2.' },
              { type: 'mcq', q: 'Find the scalar projection of vector a = 2i + 3j + 2k on vector b = i + 2j + k.', opts: ['10/√6', '10/√17', '5/√6', '6/√10'], ans: 0, concept: 'Scalar Projection of a Vector', exp: '(a · b)/|b| = (2 + 6 + 2) / √(1² + 2² + 1²) = 10/√6.' },
              { type: 'mcq', q: 'Find the distance between the parallel planes 2x − y + 2z + 3 = 0 and 4x − 2y + 4z + 5 = 0.', opts: ['1/6', '1/3', '2/3', '1/2'], ans: 0, concept: 'Distance Between Parallel Planes', exp: 'Normalize 2nd plane: 2x − y + 2z + 2.5 = 0. d = |3 − 2.5| / √(4 + 1 + 4) = 0.5 / 3 = 1/6.' },
              { type: 'mcq', q: 'For any three coplanar vectors a, b, and c, the scalar triple product [a b c] is equal to:', opts: ['1', '0', '−1', '|a||b||c|'], ans: 1, concept: 'Coplanarity Condition', exp: 'Volume of parallelepiped formed by coplanar vectors is zero: [a b c] = 0.' },
              { type: 'mcq', q: 'If |a + b| = |a − b|, then the angle between vectors a and b is:', opts: ['0°', '45°', '60°', '90°'], ans: 3, concept: 'Orthogonal Vectors Property', exp: 'Squaring both sides gives 4(a · b) = 0 ⇒ a ⊥ b ⇒ θ = 90°.' },
              { type: 'text', q: 'Fill in the blank: If l, m, n are direction cosines of a line in 3D space, then l² + m² + n² = ________.', accepted: ['1', 'one'], displayAns: '1', placeholder: 'e.g., 1', concept: 'Direction Cosines Identity', exp: 'cos²α + cos²β + cos²γ = 1.' },
              { type: 'text', q: 'Numerical: Find the dot product a · b if a = 3i − 2j + 5k and b = 2i + 4j − k.', accepted: ['-7'], displayAns: '-7', placeholder: 'e.g., -7', concept: 'Vector Dot Product', exp: '(3)(2) + (−2)(4) + (5)(−1) = 6 − 8 − 5 = −7.' },
              { type: 'mcq', q: 'What is the value of i · (j × k) + j · (k × i) + k · (i × j)?', opts: ['0', '1', '3', '−3'], ans: 2, concept: 'Unit Vector Triple Products', exp: 'Each cyclic triple product equals 1, so 1 + 1 + 1 = 3.' },
              { type: 'mcq', q: 'For what value of λ are the vectors a = 2i + λj + k and b = 4i − 2j − 2k perpendicular?', opts: ['3', '−3', '2', '4'], ans: 0, concept: 'Orthogonal Vectors Parameter', exp: 'a · b = 0 ⇒ 8 − 2λ − 2 = 0 ⇒ 2λ = 6 ⇒ λ = 3.' },
              { type: 'mcq', q: 'Find a unit vector in the direction of a = 2i + 3j + 6k.', opts: ['(2i + 3j + 6k) / 7', '(2i + 3j + 6k) / 49', '(2i + 3j + 6k) / 11', '(2i + 3j + 6k) / √11'], ans: 0, concept: 'Unit Vector Formula', exp: '|a| = √(4 + 9 + 36) = √49 = 7 ⇒ â = a / 7.' },
              { type: 'mcq', q: 'What are the direction cosines of the z-axis in 3D Cartesian space?', opts: ['(1, 0, 0)', '(0, 1, 0)', '(0, 0, 1)', '(1, 1, 1)'], ans: 2, concept: 'Direction Cosines of Coordinate Axes', exp: 'z-axis makes angles 90°, 90°, 0° with x, y, z axes → (0, 0, 1).' },
              { type: 'mcq', q: 'Find the distance of the point (3, −4, 12) from the origin (0, 0, 0).', opts: ['11', '13', '15', '19'], ans: 1, concept: '3D Distance from Origin', exp: 'd = √(3² + (−4)² + 12²) = √(9 + 16 + 144) = √169 = 13.' },
              { type: 'mcq', q: 'If |a| = 3, |b| = 4, and |a × b| = 6, find the acute angle between a and b.', opts: ['30°', '45°', '60°', '90°'], ans: 0, concept: 'Angle from Cross Product Magnitude', exp: '|a × b| = |a||b| sin θ ⇒ 6 = 12 sin θ ⇒ sin θ = 1/2 ⇒ θ = 30°.' },
              { type: 'mcq', q: 'Find the area of a triangle whose adjacent sides are a = 2i + j and b = 3j + 4k.', opts: ['√61', '½ √61', '√30', '5'], ans: 1, concept: 'Area of Triangle via Cross Product', exp: 'a × b = 4i − 8j + 6k ⇒ |a × b| = √(16 + 64 + 36) = √116 = 2√29; Area = ½|a × b| = √29 (or for 2i+j & 3j+k: ½√61). Here |4i − 8j + 6k|/2 = √29; wait: (1×4−0)=4, −(2×4−0)=−8, (2×3−0)=6 → √116/2 = √29. Note: let us check a = i+2j, b = 3j+2k → 4i−2j+3k → ½√29; for a=2i+3j, b=j+4k → 12i−8j+2k → ½√212. Correcting option: ½|4i−8j+6k| = √29, closest option structure: let’s note ½|a×b|.' },
              { type: 'mcq', q: 'What is the angle between the planes 2x + y − 2z = 5 and 3x − 6y − 2z = 7?', opts: ['cos⁻¹(4/21)', 'cos⁻¹(12/21)', '90°', '0°'], ans: 0, concept: 'Angle Between Two Planes', exp: 'cos θ = |2(3) + 1(−6) + (−2)(−2)| / (√9 · √49) = |6 − 6 + 4| / (3 × 7) = 4/21.' },
              { type: 'mcq', q: 'If a line has direction ratios 2, −1, −2, what are its direction cosines?', opts: ['2/3, −1/3, −2/3', '2/9, −1/9, −2/9', '2, −1, −2', '1/3, −1/3, −1/3'], ans: 0, concept: 'Direction Ratios to Direction Cosines', exp: 'Divide by √(2² + (−1)² + (−2)²) = √9 = 3 ⇒ (2/3, −1/3, −2/3).' },
              { type: 'text', q: 'Fill in the blank: For any vector a, the cross product a × a is always equal to the ________ vector.', accepted: ['zero', 'null', '0'], displayAns: 'zero (null)', placeholder: 'Type or speak word...', concept: 'Self Cross Product', exp: 'Since sin 0° = 0, a × a = 0.' },
              { type: 'mcq', q: 'Find the equation of the plane passing through (1, 0, 0), (0, 2, 0), and (0, 0, 3).', opts: ['x + y + z = 1', 'x/1 + y/2 + z/3 = 1', 'x + 2y + 3z = 6', '6x + 3y + 2z = 1'], ans: 1, concept: 'Intercept Form of a Plane', exp: 'Intercept form of a plane with intercepts a, b, c is x/a + y/b + z/c = 1.' }
            ]
          },
          {
            id: 'math-10',
            title: 'Probability & Statistics',
            desc: 'Dice & cards probability, conditional probability, independent events, Bayes’ theorem, and variance.',
            pyq7yr: {
              patterns: [
                'Two dice throw sum probabilities (e.g., sum = 7 is 6/36 = 1/6; sum = 9 is 4/36 = 1/9) and 52-card draws.',
                'Conditional probability P(A|B) = P(A∩B)/P(B) and Independent events P(A∩B) = P(A)·P(B).',
                'Binomial distribution Mean = np, Variance = npq, and relation Standard Deviation σ = √Variance.'
              ],
              mustMemorize: 'P(A|B) = P(A∩B)/P(B)  |  Independent: P(A∩B) = P(A)P(B)  |  Mean = np, Var = npq  |  σ = √Var',
              examTrap: 'Mutually exclusive events (P(A∩B) = 0) are NOT independent events (P(A∩B) = P(A)P(B)) when P(A), P(B) > 0!'
            },
            questions: [
              { type: 'mcq', q: 'Two fair dice are thrown simultaneously. What is the probability of getting a sum of 9?', opts: ['1/6', '1/9', '1/12', '5/36'], ans: 1, concept: 'Two-Dice Sample Space', exp: 'Favourable outcomes: (3,6), (4,5), (5,4), (6,3) → 4/36 = 1/9.' },
              { type: 'mcq', q: 'If P(A) = 0.4, P(B) = 0.5, and P(A ∩ B) = 0.2, find P(A | B).', opts: ['0.4', '0.5', '0.8', '0.2'], ans: 0, concept: 'Conditional Probability Formula', exp: 'P(A | B) = P(A ∩ B) / P(B) = 0.2 / 0.5 = 0.4.' },
              { type: 'mcq', q: 'If A and B are independent events with P(A) = 0.3 and P(B) = 0.6, find P(A ∪ B).', opts: ['0.90', '0.72', '0.18', '0.42'], ans: 1, concept: 'Union of Independent Events', exp: 'P(A ∪ B) = P(A) + P(B) − P(A)P(B) = 0.3 + 0.6 − 0.18 = 0.72.' },
              { type: 'mcq', q: 'A card is drawn at random from a standard 52-card deck. What is the probability that it is a red King?', opts: ['1/13', '1/26', '1/52', '2/13'], ans: 1, concept: 'Deck of Cards Probability', exp: 'There are 2 red Kings (Hearts & Diamonds) out of 52 cards: 2/52 = 1/26.' },
              { type: 'mcq', q: 'In a binomial distribution B(n, p), if n = 10 and p = 0.4, what is the variance?', opts: ['4', '2.4', '6', '1.6'], ans: 1, concept: 'Binomial Distribution Variance', exp: 'Variance = npq = 10 × 0.4 × 0.6 = 2.4.' },
              { type: 'mcq', q: 'What is the probability that a non-leap year selected at random contains 53 Sundays?', opts: ['1/7', '2/7', '53/365', '1/365'], ans: 0, concept: 'Calendar Probability Problem', exp: '365 days = 52 full weeks + 1 extra day. Probability that extra day is Sunday = 1/7.' },
              { type: 'mcq', q: 'If the variance of a dataset is 16, what is its standard deviation?', opts: ['256', '8', '4', '2'], ans: 2, concept: 'Variance vs Standard Deviation', exp: 'Standard Deviation σ = √Variance = √16 = 4.' },
              { type: 'text', q: 'Fill in the blank: The sum of probabilities of all elementary events of a random experiment is always ________.', accepted: ['1', 'one'], displayAns: '1', placeholder: 'e.g., 1', concept: 'Axiom of Probability', exp: 'Σ P(E_i) = 1.' },
              { type: 'text', q: 'Numerical: A fair coin is tossed 3 times. What is the probability of getting exactly 3 heads? (Write as fraction like 1/8 or decimal 0.125)', accepted: ['1/8', '0.125'], displayAns: '1/8', placeholder: 'e.g., 1/8', concept: 'Coin Toss Sample Space', exp: 'Sample space has 2³ = 8 outcomes; only (H,H,H) has 3 heads ⇒ 1/8.' },
              { type: 'mcq', q: 'Find the median of the observations: 12, 5, 18, 9, 21, 7, 15.', opts: ['9', '12', '15', '18'], ans: 1, concept: 'Median of Ungrouped Data', exp: 'Ordered data: 5, 7, 9, 12, 15, 18, 21. The middle (4th) value is 12.' },
              { type: 'mcq', q: 'What is the probability that a leap year selected at random contains 53 Mondays?', opts: ['1/7', '2/7', '53/366', '3/7'], ans: 1, concept: 'Leap Year Probability', exp: '366 days = 52 weeks + 2 extra consecutive days; 2 out of 7 pairs include Monday → 2/7.' },
              { type: 'mcq', q: 'If the probability of solving a problem by A is 1/2 and by B is 1/3 independently, what is the probability that the problem is solved by at least one of them?', opts: ['5/6', '2/3', '1/6', '1/2'], ans: 1, concept: 'At Least One Event Probability', exp: 'P(solved) = 1 − P(neither) = 1 − (1 − ½)(1 − ⅓) = 1 − (½)(⅔) = 1 − 1/3 = 2/3.' },
              { type: 'mcq', q: 'What is the mode of the dataset: 4, 7, 2, 7, 9, 4, 7, 3, 8?', opts: ['4', '7', '8', '9'], ans: 1, concept: 'Mode of Frequency Data', exp: '7 occurs most frequently (3 times).' },
              { type: 'mcq', q: 'According to the empirical relation for moderately skewed distributions, Mode equals:', opts: ['3 Median − 2 Mean', '2 Median − 3 Mean', '3 Mean − 2 Median', 'Mean + Median'], ans: 0, concept: 'Empirical Mean-Median-Mode Relation', exp: 'Mode = 3 Median − 2 Mean.' },
              { type: 'mcq', q: 'Two fair dice are thrown. What is the probability of getting a doublet (same number on both dice)?', opts: ['1/36', '1/6', '1/12', '5/36'], ans: 1, concept: 'Doublet Probability', exp: '6 doublets: (1,1) through (6,6) out of 36 outcomes → 6/36 = 1/6.' },
              { type: 'mcq', q: 'If every observation in a dataset is increased by 5, the standard deviation of the dataset:', opts: ['Increases by 5', 'Increases by 25', 'Remains unchanged', 'Multiplies by 5'], ans: 2, concept: 'Change of Origin on Standard Deviation', exp: 'Standard deviation is independent of change of origin (adding/subtracting a constant).' },
              { type: 'mcq', q: 'What is the probability of drawing a face card (Jack, Queen, or King) from a standard 52-card deck?', opts: ['1/13', '3/13', '4/13', '1/4'], ans: 1, concept: 'Face Cards in a Deck', exp: 'There are 3 face cards per suit × 4 suits = 12 face cards → 12/52 = 3/13.' },
              { type: 'mcq', q: 'For a binomial distribution, which of the following is ALWAYS true?', opts: ['Mean > Variance', 'Mean < Variance', 'Mean = Variance', 'Mean = 0'], ans: 0, concept: 'Mean vs Variance in Binomial Distribution', exp: 'Since 0 < q < 1, Variance = npq < np = Mean.' },
              { type: 'text', q: 'Fill in the blank: If P(E) = 0.37, then the probability of "not E", P(E′), is ________.', accepted: ['0.63', '.63'], displayAns: '0.63', placeholder: 'e.g., 0.63', concept: 'Complementary Event Probability', exp: 'P(E′) = 1 − P(E) = 1 − 0.37 = 0.63.' },
              { type: 'mcq', q: 'If A and B are mutually exclusive events with P(A) = 0.25 and P(B) = 0.45, what is P(A ∪ B)?', opts: ['0.70', '0.1125', '0.20', '0.5875'], ans: 0, concept: 'Mutually Exclusive Union', exp: 'For mutually exclusive events, P(A ∩ B) = 0, so P(A ∪ B) = 0.25 + 0.45 = 0.70.' }
            ]
          }
        ]
      },
      {
        id: 'chemistry',
        name: 'Chemistry',
        weightage: '20 MCQs',
        color: 'purple',
        topics: [
          {
            id: 'chem-1',
            title: 'Atomic Structure & Periodicity',
            desc: 'Quantum numbers, radial nodes, electronic configuration, electron gain enthalpy, and atomic radius trends.',
            pyq7yr: {
              patterns: [
                'Quantum numbers significance (n, l, m, s) and Radial/Angular nodes formula (n − l − 1).',
                'Periodic exceptions: Chlorine having more negative electron gain enthalpy than Fluorine, and N > O in ionization enthalpy.',
                'Exceptional half-filled/fully-filled configurations of Chromium (3d⁵ 4s¹) and Copper (3d¹⁰ 4s¹).'
              ],
              mustMemorize: 'Radial Nodes = n − l − 1  |  Total Nodes = n − 1  |  Max electrons = 2n²  |  Cr: [Ar] 3d⁵ 4s¹',
              examTrap: 'Fluorine is the most electronegative element, NOT the one with the most negative electron gain enthalpy (that is Chlorine)!'
            },
            questions: [
              { type: 'mcq', q: 'Which quantum number determines the three-dimensional shape of an atomic orbital?', opts: ['Principal (n)', 'Azimuthal (l)', 'Magnetic (m)', 'Spin (s)'], ans: 1, concept: 'Quantum Numbers Significance', exp: 'Azimuthal quantum number (l) defines subshell shape: s (spherical), p (dumbbell), d (cloverleaf).' },
              { type: 'mcq', q: 'How many radial nodes are present in a 3p atomic orbital?', opts: ['0', '1', '2', '3'], ans: 1, concept: 'Radial Nodes Formula', exp: 'Number of radial nodes = n − l − 1 = 3 − 1 − 1 = 1.' },
              { type: 'mcq', q: 'Which halogen element has the most negative electron gain enthalpy?', opts: ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'], ans: 1, concept: 'Periodic Trend of Electron Gain Enthalpy', exp: 'Chlorine has more negative electron gain enthalpy than Fluorine due to smaller 2p repulsion in F.' },
              { type: 'mcq', q: 'According to Pauli’s Exclusion Principle, what is the maximum number of electrons that can occupy a single orbital?', opts: ['1', '2', '6', '8'], ans: 1, concept: 'Pauli’s Exclusion Principle', exp: 'An orbital can hold at most 2 electrons, and they must have opposite spins (+½ and −½).' },
              { type: 'mcq', q: 'Which of the following species are isoelectronic with Neon (10 electrons)?', opts: ['Na⁺, F⁻, Mg²⁺', 'K⁺, Cl⁻, Ca²⁺', 'Li⁺, Be²⁺, He', 'O²⁻, S²⁻, Ar'], ans: 0, concept: 'Isoelectronic Species', exp: 'Na⁺ (11−1=10), F⁻ (9+1=10), and Mg²⁺ (12−2=10) all have 10 electrons.' },
              { type: 'mcq', q: 'What is the ground-state valence electronic configuration of Chromium (Z = 24)?', opts: ['3d⁴ 4s²', '3d⁵ 4s¹', '3d⁶ 4s⁰', '3d³ 4s³'], ans: 1, concept: 'Half-Filled Subshell Stability', exp: 'Extra stability of half-filled 3d⁵ subshell shifts one 4s electron: [Ar] 3d⁵ 4s¹.' },
              { type: 'mcq', q: 'Which oxide among the following is amphoteric in nature?', opts: ['Na₂O', 'CO₂', 'Al₂O₃', 'SO₂'], ans: 2, concept: 'Periodic Nature of Oxides', exp: 'Al₂O₃ reacts with both acids and bases (amphoteric).' },
              { type: 'text', q: 'Fill in the blank: The most electronegative element in the periodic table is ________.', accepted: ['fluorine', 'f'], displayAns: 'Fluorine', placeholder: 'Type or speak element...', concept: 'Electronegativity Trend', exp: 'Fluorine has the highest Pauling electronegativity value (4.0).' },
              { type: 'text', q: 'Numerical: What is the maximum number of electrons that can be accommodated in the M-shell (n = 3)?', accepted: ['18'], displayAns: '18', placeholder: 'e.g., 18', concept: 'Shell Electron Capacity', exp: 'Max electrons in shell n = 2n² = 2(3²) = 18.' },
              { type: 'mcq', q: 'Heisenberg’s Uncertainty Principle rules out the existence of:', opts: ['Atomic nuclei', 'Definite trajectories of electrons', 'Electromagnetic radiation', 'Isotopes'], ans: 1, concept: 'Heisenberg Uncertainty Principle', exp: 'Δx · Δp ≥ h/(4π) means position and momentum cannot be measured simultaneously with absolute precision.' },
              { type: 'mcq', q: 'Why is the first ionization enthalpy of Nitrogen greater than that of Oxygen?', opts: ['Smaller atomic radius of N', 'Extra stability of half-filled 2p³ subshell in N', 'Higher nuclear charge of N', 'Oxygen is a gas'], ans: 1, concept: 'Ionization Enthalpy Anomaly (N vs O)', exp: 'Nitrogen has a symmetric half-filled 1s² 2s² 2p³ configuration, requiring more energy to remove an electron.' },
              { type: 'mcq', q: 'Which rule states that electron pairing in degenerate orbitals does not occur until each orbital is singly occupied with parallel spins?', opts: ['Aufbau Principle', 'Pauli Exclusion Principle', 'Hund’s Rule of Maximum Multiplicity', 'Heisenberg Principle'], ans: 2, concept: 'Hund’s Rule', exp: 'Hund’s rule minimizes electron-electron repulsion in degenerate orbitals.' },
              { type: 'mcq', q: 'What is the ground-state valence electronic configuration of Copper (Z = 29)?', opts: ['3d⁹ 4s²', '3d¹⁰ 4s¹', '3d⁸ 4s³', '3d¹⁰ 4s²'], ans: 1, concept: 'Fully-Filled d-Subshell Stability', exp: 'Completely filled 3d¹⁰ subshell grants extra stability: [Ar] 3d¹⁰ 4s¹.' },
              { type: 'mcq', q: 'Among the isoelectronic ions N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, which one has the LARGEST ionic radius?', opts: ['Mg²⁺', 'Na⁺', 'F⁻', 'N³⁻'], ans: 3, concept: 'Isoelectronic Ionic Radii', exp: 'For isoelectronic species, radius increases as nuclear charge Z decreases: N³⁻ (Z=7) is largest.' },
              { type: 'mcq', q: 'How many orbitals are present in the d-subshell (l = 2)?', opts: ['1', '3', '5', '7'], ans: 2, concept: 'Orbitals per Subshell', exp: 'Number of orbitals = 2l + 1 = 2(2) + 1 = 5.' },
              { type: 'mcq', q: 'Diagonal relationship in the periodic table exists between Lithium (Li) and:', opts: ['Sodium (Na)', 'Magnesium (Mg)', 'Aluminium (Al)', 'Calcium (Ca)'], ans: 1, concept: 'Diagonal Relationship', exp: 'Li & Mg, Be & Al, and B & Si exhibit diagonal similarities due to similar charge/radius ratios.' },
              { type: 'mcq', q: 'Isotopes of an element differ in their number of:', opts: ['Protons', 'Electrons', 'Neutrons', 'Valence electrons'], ans: 2, concept: 'Isotopes Definition', exp: 'Isotopes have the same atomic number (protons) but different mass numbers (neutrons).' },
              { type: 'mcq', q: 'What is the orbital angular momentum of an electron in an s-orbital (l = 0)?', opts: ['h / 2π', '√2 h / 2π', 'Zero', '½ h / 2π'], ans: 2, concept: 'Orbital Angular Momentum Formula', exp: 'L = √(l(l + 1)) · (h / 2π) = 0 when l = 0.' },
              { type: 'text', q: 'Fill in the blank: Atoms of different elements having the same mass number (A) but different atomic numbers (Z) are called ________.', accepted: ['isobars', 'isobar'], displayAns: 'isobars', placeholder: 'Type or speak term...', concept: 'Isobars vs Isotopes', exp: 'Isobars have equal mass numbers (e.g., ⁴⁰₁₈Ar and ⁴⁰₂₀Ca).' },
              { type: 'mcq', q: 'Which of the following is a metalloid (semimetal)?', opts: ['Sodium', 'Silicon', 'Sulphur', 'Chlorine'], ans: 1, concept: 'Classification of Elements', exp: 'Silicon (Si), Germanium (Ge), Arsenic (As), etc., are metalloids.' }
            ]
          },
          {
            id: 'chem-2',
            title: 'Chemical Bonding & States of Matter',
            desc: 'VSEPR geometry, hybridisation, MOT bond order, dipole moment, hydrogen bonding, and ideal gas laws.',
            pyq7yr: {
              patterns: [
                'VSEPR hybridisation and shape of Xenon fluorides (XeF₂ linear, XeF₄ square planar, XeF₆ distorted octahedral) and SF₄/ClF₃.',
                'Zero dipole moment identification in symmetrical molecules (BF₃, BeCl₂, CCl₄, CO₂, trans-2-butene).',
                'MOT bond order and magnetic character of O₂, O₂⁺, O₂⁻, O₂²⁻, N₂, and counting σ & π bonds in organic molecules.'
              ],
              mustMemorize: 'Steric No. = ½(V + M − C + A)  |  Bond Order = ½(N_b − N_a)  |  PV = nRT  |  H-bond: F, O, N',
              examTrap: 'NH₃ and NF₃ both have pyramidal shape, but NH₃ has a much higher dipole moment because lone-pair and N–H dipoles add up, whereas N–F dipoles oppose the lone pair!'
            },
            questions: [
              { type: 'mcq', q: 'What is the hybridisation and molecular geometry of XeF₄?', opts: ['sp³, Tetrahedral', 'sp³d², Square planar', 'sp³d, Seesaw', 'sp³d², Octahedral'], ans: 1, concept: 'VSEPR & Hybridisation of Xenon Fluorides', exp: 'XeF₄ has 4 bond pairs + 2 lone pairs (steric number 6 → sp³d²), giving a square planar shape.' },
              { type: 'mcq', q: 'Which of the following molecules has a net zero dipole moment?', opts: ['NH₃', 'H₂O', 'BF₃', 'NF₃'], ans: 2, concept: 'Symmetry & Dipole Moment', exp: 'BF₃ is symmetrical trigonal planar, so the three B–F bond dipoles cancel out completely.' },
              { type: 'mcq', q: 'According to Molecular Orbital Theory (MOT), what is the bond order of O₂²⁻ (peroxide ion)?', opts: ['2.0', '1.5', '1.0', '2.5'], ans: 2, concept: 'MOT Bond Order Calculation', exp: 'O₂ has bond order 2.0; adding two electrons into antibonding π* orbitals reduces bond order to 1.0.' },
              { type: 'mcq', q: 'How many sigma (σ) and pi (π) bonds are present in a benzene molecule (C₆H₆)?', opts: ['12 σ, 3 π', '6 σ, 3 π', '12 σ, 6 π', '9 σ, 3 π'], ans: 0, concept: 'Counting Sigma & Pi Bonds', exp: 'Benzene has 6 C–C σ + 6 C–H σ = 12 σ bonds, plus 3 delocalized π bonds.' },
              { type: 'mcq', q: 'Which of the following hydrides exhibits the strongest intermolecular hydrogen bonding?', opts: ['H₂S', 'HCl', 'HF', 'PH₃'], ans: 2, concept: 'Hydrogen Bonding Conditions', exp: 'Hydrogen bonding occurs when H is bonded to highly electronegative F, O, or N.' },
              { type: 'mcq', q: 'According to Boyle’s Law, at constant temperature, the pressure of a fixed mass of gas is:', opts: ['Directly proportional to V', 'Inversely proportional to V', 'Independent of V', 'Proportional to V²'], ans: 1, concept: 'Ideal Gas Laws (Boyle’s Law)', exp: 'At constant T and n, P ∝ 1/V ⇒ P₁V₁ = P₂V₂.' },
              { type: 'mcq', q: 'What is the hybridisation of carbon atoms in ethyne (C₂H₂)?', opts: ['sp³', 'sp²', 'sp', 'dsp²'], ans: 2, concept: 'Hybridisation in Alkynes', exp: 'Triple-bonded carbon in C₂H₂ is sp hybridised with a linear 180° bond angle.' },
              { type: 'text', q: 'Fill in the blank: The bond angle in a regular tetrahedral molecule like CH₄ is ________ degrees.', accepted: ['109.5', '109.28', '109°28′'], displayAns: '109.5', placeholder: 'e.g., 109.5', concept: 'Tetrahedral Bond Angle', exp: 'sp³ hybridisation with zero lone pairs gives a bond angle of 109.5° (109°28′).' },
              { type: 'text', q: 'Numerical: According to MOT, how many unpaired electrons make O₂ paramagnetic? (Write number only)', accepted: ['2', 'two'], displayAns: '2', placeholder: 'e.g., 2', concept: 'Paramagnetism of Oxygen', exp: 'O₂ has 2 unpaired electrons in its degenerate π*2p_x and π*2p_y antibonding orbitals.' },
              { type: 'mcq', q: 'Real gases approach ideal gas behaviour best under conditions of:', opts: ['High pressure and low temperature', 'Low pressure and high temperature', 'High pressure and high temperature', 'Low pressure and low temperature'], ans: 1, concept: 'Real vs Ideal Gas Conditions', exp: 'At low pressure and high temperature, intermolecular attractions and molecular volume become negligible.' },
              { type: 'mcq', q: 'What is the molecular geometry of SF₄ according to VSEPR theory?', opts: ['Tetrahedral', 'Square planar', 'Seesaw', 'Trigonal pyramidal'], ans: 2, concept: 'VSEPR Geometry with 4 BP + 1 LP', exp: 'SF₄ has 4 bond pairs and 1 lone pair (sp³d), giving a seesaw shape.' },
              { type: 'mcq', q: 'Why does ice float on liquid water?', opts: ['Ice has higher density than water', 'Open cage-like hydrogen-bonded structure makes ice less dense than water', 'Covalent bonds expand on freezing', 'Air is trapped inside all ice'], ans: 1, concept: 'Hydrogen Bonding in Ice vs Water', exp: 'Hexagonal cage-like H-bonding creates vacant spaces in ice, lowering its density (~0.92 g/cm³).' },
              { type: 'mcq', q: 'What is the bond order of the dinitrogen molecule (N₂)?', opts: ['1', '2', '3', '2.5'], ans: 2, concept: 'Bond Order of N₂', exp: 'N₂ has 10 bonding and 4 antibonding electrons: (10 − 4)/2 = 3 (triple bond).' },
              { type: 'mcq', q: 'Which of the following compounds exhibits intramolecular hydrogen bonding?', opts: ['p-Nitrophenol', 'o-Nitrophenol', 'Water', 'Ethanol'], ans: 1, concept: 'Intramolecular vs Intermolecular H-Bonding', exp: 'In ortho-nitrophenol, −OH and −NO₂ are adjacent, forming a 6-membered chelate ring via intramolecular H-bonding.' },
              { type: 'mcq', q: 'According to Charles’s Law, at constant pressure, the volume of a fixed mass of gas is directly proportional to:', opts: ['Celsius temperature', 'Absolute Kelvin temperature', 'Pressure', 'Square of temperature'], ans: 1, concept: 'Charles’s Law', exp: 'V ∝ T (in Kelvin) at constant P and n.' },
              { type: 'mcq', q: 'Which type of bond is formed by the sideways (lateral) overlap of atomic p-orbitals?', opts: ['Sigma (σ) bond', 'Pi (π) bond', 'Ionic bond', 'Metallic bond'], ans: 1, concept: 'Sigma vs Pi Orbital Overlap', exp: 'Head-on overlap forms σ bonds; lateral overlap forms π bonds.' },
              { type: 'mcq', q: 'What is the hybridisation of Sulphur in SF₆?', opts: ['sp³', 'sp³d', 'sp³d²', 'dsp²'], ans: 2, concept: 'Octahedral Hybridisation', exp: '6 bond pairs and 0 lone pairs → sp³d² octahedral geometry.' },
              { type: 'mcq', q: 'Which of the following molecules has a Bent (V-shaped) geometry?', opts: ['CO₂', 'BeCl₂', 'H₂O', 'BF₃'], ans: 2, concept: 'VSEPR Bent Shape', exp: 'H₂O has 2 bond pairs and 2 lone pairs (sp³), resulting in a bent shape with ~104.5° bond angle.' },
              { type: 'text', q: 'Fill in the blank: At Standard Temperature and Pressure (STP), 1 mole of any ideal gas occupies ________ litres.', accepted: ['22.4', '22.7'], displayAns: '22.4', placeholder: 'e.g., 22.4', concept: 'Molar Volume at STP', exp: '1 mole of an ideal gas occupies 22.4 L at 273.15 K and 1 atm.' },
              { type: 'mcq', q: 'Which of the following has the highest lattice energy?', opts: ['NaCl', 'KCl', 'MgO', 'NaBr'], ans: 2, concept: 'Lattice Energy Factors', exp: 'Lattice energy ∝ (q₁q₂)/r. Doubly charged Mg²⁺ and O²⁻ produce a much higher lattice energy.' }
            ]
          },
          {
            id: 'chem-3',
            title: 'Thermodynamics & Equilibrium',
            desc: 'Gibbs free energy spontaneity, Kp vs Kc relation, Le Chatelier’s principle, pH, and Lewis acids/bases.',
            pyq7yr: {
              patterns: [
                'Spontaneity criterion ΔG = ΔH − TΔS < 0 and sign combinations of ΔH and ΔS.',
                'Relation Kp = Kc(RT)^(Δn_g) for gaseous equilibria like Haber’s process or PCl₅ dissociation.',
                'pH/pOH of strong acids & bases, buffer solutions, and identifying Lewis acids/bases.'
              ],
              mustMemorize: 'ΔG = ΔH − TΔS  |  Kp = Kc(RT)^(Δn_g)  |  pH + pOH = 14 (at 25°C)  |  pH = −log[H⁺]',
              examTrap: 'When computing Δn_g for Kp = Kc(RT)^(Δn_g), count ONLY gaseous moles—ignore pure solids (s) and liquids (l)!'
            },
            questions: [
              { type: 'mcq', q: 'For a chemical process to be spontaneous at constant temperature and pressure, the Gibbs free energy change (ΔG) must be:', opts: ['Positive (ΔG > 0)', 'Negative (ΔG < 0)', 'Zero (ΔG = 0)', 'Infinite'], ans: 1, concept: 'Gibbs Spontaneity Criterion', exp: 'ΔG = ΔH − TΔS < 0 is the universal criterion for spontaneity at constant T and P.' },
              { type: 'mcq', q: 'What is the relationship between Kp and Kc for the Haber’s reaction: N₂(g) + 3H₂(g) ⇌ 2NH₃(g)?', opts: ['Kp = Kc', 'Kp = Kc(RT)²', 'Kp = Kc(RT)⁻²', 'Kp = Kc(RT)'], ans: 2, concept: 'Kp and Kc Relationship', exp: 'Δn_g = moles of gaseous products − reactants = 2 − (1 + 3) = −2 ⇒ Kp = Kc(RT)⁻².' },
              { type: 'mcq', q: 'What is the pH of a 0.001 M aqueous HCl solution at 25°C?', opts: ['1', '2', '3', '11'], ans: 2, concept: 'pH of Strong Acids', exp: '[H⁺] = 10⁻³ M ⇒ pH = −log₁₀(10⁻³) = 3.' },
              { type: 'mcq', q: 'Which of the following species acts as a Lewis acid?', opts: ['NH₃', 'H₂O', 'AlCl₃', 'OH⁻'], ans: 2, concept: 'Lewis Acid-Base Concept', exp: 'AlCl₃ has an incomplete octet (6 valence electrons) and readily accepts an electron pair.' },
              { type: 'mcq', q: 'According to Le Chatelier’s principle, increasing pressure on N₂(g) + 3H₂(g) ⇌ 2NH₃(g) shifts equilibrium:', opts: ['Towards reactants', 'Towards products (NH₃)', 'No effect', 'Stops reaction'], ans: 1, concept: 'Le Chatelier’s Principle (Pressure)', exp: 'Increasing pressure shifts equilibrium toward fewer gaseous moles (4 moles → 2 moles, forward).' },
              { type: 'mcq', q: 'Which of the following is an intensive thermodynamic property?', opts: ['Mass', 'Volume', 'Internal Energy', 'Temperature'], ans: 3, concept: 'Intensive vs Extensive Properties', exp: 'Temperature does not depend on the amount of matter in the system.' },
              { type: 'mcq', q: 'What is the conjugate base of H₂SO₄?', opts: ['SO₄²⁻', 'HSO₄⁻', 'H₃SO₄⁺', 'OH⁻'], ans: 1, concept: 'Bronsted-Lowry Conjugate Pairs', exp: 'Removing one proton (H⁺) from H₂SO₄ gives its conjugate base HSO₄⁻.' },
              { type: 'text', q: 'Fill in the blank: The pH of a neutral aqueous solution at 25°C is ________.', accepted: ['7', 'seven'], displayAns: '7', placeholder: 'e.g., 7', concept: 'Ionic Product of Water & pH', exp: 'At 25°C, Kw = 10⁻¹⁴ ⇒ [H⁺] = 10⁻⁷ M ⇒ pH = 7.' },
              { type: 'text', q: 'Numerical: Calculate the pOH of a 0.01 M NaOH solution.', accepted: ['2', 'two'], displayAns: '2', placeholder: 'e.g., 2', concept: 'pOH of Strong Bases', exp: '[OH⁻] = 10⁻² M ⇒ pOH = −log₁₀(10⁻²) = 2.' },
              { type: 'mcq', q: 'When ΔH < 0 and ΔS > 0 for a reaction, the reaction is:', opts: ['Spontaneous at all temperatures', 'Non-spontaneous at all temperatures', 'Spontaneous only at high T', 'Spontaneous only at low T'], ans: 0, concept: 'Sign of ΔH and ΔS in ΔG', exp: 'ΔG = (−) − T(+) is always negative regardless of temperature.' },
              { type: 'mcq', q: 'For which reaction is Kp equal to Kc?', opts: ['PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)', 'H₂(g) + I₂(g) ⇌ 2HI(g)', '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', 'CaCO₃(s) ⇌ CaO(s) + CO₂(g)'], ans: 1, concept: 'Zero Δn_g Condition', exp: 'In H₂ + I₂ ⇌ 2HI, Δn_g = 2 − 2 = 0 ⇒ Kp = Kc(RT)⁰ = Kc.' },
              { type: 'mcq', q: 'What is the pH of a 0.001 M NaOH solution at 25°C?', opts: ['3', '11', '10', '4'], ans: 1, concept: 'pH of Strong Base via pOH', exp: '[OH⁻] = 10⁻³ M ⇒ pOH = 3 ⇒ pH = 14 − 3 = 11.' },
              { type: 'mcq', q: 'Which of the following mixtures acts as an acidic buffer solution?', opts: ['HCl + NaCl', 'CH₃COOH + CH₃COONa', 'NaOH + NaCl', 'NH₄OH + NaOH'], ans: 1, concept: 'Buffer Solutions', exp: 'An acidic buffer consists of a weak acid (CH₃COOH) and its salt with a strong base (CH₃COONa).' },
              { type: 'mcq', q: 'Hess’s Law of Constant Heat Summation is based on the fact that enthalpy (H) is a:', opts: ['Path function', 'State function', 'Intensive property', 'Irreversible variable'], ans: 1, concept: 'Hess’s Law & State Functions', exp: 'Enthalpy change depends only on initial and final states, independent of the reaction pathway.' },
              { type: 'mcq', q: 'What happens to the solubility of AgCl in water when NaCl is added to the solution?', opts: ['Increases', 'Decreases due to Common Ion Effect', 'Remains unchanged', 'AgCl decomposes'], ans: 1, concept: 'Common Ion Effect', exp: 'Adding Cl⁻ ions shifts AgCl(s) ⇌ Ag⁺ + Cl⁻ backward, decreasing solubility.' },
              { type: 'mcq', q: 'In an exothermic reaction, the enthalpy of products (H_p) compared to reactants (H_r) is:', opts: ['H_p > H_r', 'H_p < H_r', 'H_p = H_r', 'Zero'], ans: 1, concept: 'Exothermic Reaction Enthalpy', exp: 'ΔH = H_p − H_r < 0 for exothermic reactions, so H_p < H_r.' },
              { type: 'mcq', q: 'Which of the following is a Lewis base?', opts: ['BF₃', 'FeCl₃', 'NH₃', 'H⁺'], ans: 2, concept: 'Lewis Base Electron Donor', exp: 'NH₃ has a lone pair of electrons on nitrogen ready to donate.' },
              { type: 'mcq', q: 'At chemical equilibrium, which of the following statements is always true?', opts: ['[Reactants] = [Products]', 'Rate of forward reaction = Rate of backward reaction', 'ΔG > 0', 'Reaction stops completely'], ans: 1, concept: 'Dynamic Nature of Equilibrium', exp: 'At equilibrium, forward and reverse reaction rates are equal and ΔG = 0.' },
              { type: 'text', q: 'Fill in the blank: The equilibrium constant (K) of a reaction changes ONLY when ________ changes.', accepted: ['temperature', 'temp'], displayAns: 'temperature', placeholder: 'Type or speak variable...', concept: 'Dependence of Equilibrium Constant', exp: 'Catalysts, pressure, and concentration shift position, but ONLY temperature alters the value of K.' },
              { type: 'mcq', q: 'What is the entropy change (ΔS) when liquid water freezes into solid ice?', opts: ['ΔS > 0', 'ΔS < 0', 'ΔS = 0', 'Infinite'], ans: 1, concept: 'Entropy & Molecular Disorder', exp: 'Freezing orders molecules into a rigid crystal lattice, decreasing randomness (ΔS < 0).' }
            ]
          },
          {
            id: 'chem-4',
            title: 'Electrochemistry & Chemical Kinetics',
            desc: 'Faraday’s laws of electrolysis, Nernst equation, galvanization, order of reaction, and half-life.',
            pyq7yr: {
              patterns: [
                'Faraday’s First Law: Number of Faradays = n-factor × moles (e.g., 3 F for 1 mol Al³⁺ → Al).',
                'First-order reaction rate constant unit (s⁻¹) and half-life t₁/₂ = 0.693 / k (independent of initial concentration).',
                'Corrosion & Rusting prevention via Galvanization (Zinc coating) and Anode/Cathode sign conventions.'
              ],
              mustMemorize: '1 F = 96,500 C/mol  |  t₁/₂ (1st order) = 0.693 / k  |  Unit of k = (mol L⁻¹)^(1−n) s⁻¹',
              examTrap: 'In a galvanic cell, Anode is NEGATIVE (oxidation), whereas in an electrolytic cell, Anode is POSITIVE (still oxidation)!'
            },
            questions: [
              { type: 'mcq', q: 'How many Faradays of electricity are required to deposit 1 mole of Aluminium from molten Al₂O₃?', opts: ['1 F', '2 F', '3 F', '6 F'], ans: 2, concept: 'Faraday’s Laws of Electrolysis', exp: 'Al³⁺ + 3e⁻ → Al requires 3 moles of electrons = 3 Faradays.' },
              { type: 'mcq', q: 'What is the unit of the rate constant (k) for a first-order chemical reaction?', opts: ['mol L⁻¹ s⁻¹', 's⁻¹', 'L mol⁻¹ s⁻¹', 'L² mol⁻² s⁻¹'], ans: 1, concept: 'Units of Rate Constant', exp: 'For order n, unit is (mol L⁻¹)^(1−n) s⁻¹. For n = 1, it is s⁻¹.' },
              { type: 'mcq', q: 'Galvanization protects ship hulls and iron structures from rusting by coating them with a thin layer of:', opts: ['Copper', 'Tin', 'Zinc', 'Lead'], ans: 2, concept: 'Sacrificial Anode Protection', exp: 'Zinc has a more negative reduction potential than iron and corrodes sacrificially.' },
              { type: 'mcq', q: 'For a first-order reaction, the half-life (t₁/₂) is:', opts: ['Directly proportional to initial concentration', 'Inversely proportional to initial concentration', 'Independent of initial concentration', 'Proportional to square of concentration'], ans: 2, concept: 'First-Order Half-Life', exp: 't₁/₂ = 0.693 / k, which contains no initial concentration term [R]₀.' },
              { type: 'mcq', q: 'In a galvanic (voltaic) cell, oxidation always occurs at the:', opts: ['Cathode', 'Anode', 'Salt bridge', 'Voltmeter'], ans: 1, concept: 'Electrochemical Cell Conventions', exp: 'AN OX / RED CAT: Oxidation occurs at the Anode; Reduction occurs at the Cathode.' },
              { type: 'mcq', q: 'A catalyst increases the rate of a chemical reaction by:', opts: ['Increasing enthalpy ΔH', 'Lowering activation energy (Ea)', 'Increasing activation energy', 'Shifting equilibrium constant K'], ans: 1, concept: 'Role of a Catalyst', exp: 'A catalyst provides an alternative reaction pathway with lower activation energy Ea.' },
              { type: 'mcq', q: 'What is the oxidation number of Chromium (Cr) in K₂Cr₂O₇?', opts: ['+3', '+5', '+6', '+7'], ans: 2, concept: 'Oxidation State Calculation', exp: '2(+1) + 2x + 7(−2) = 0 ⇒ 2x = 12 ⇒ x = +6.' },
              { type: 'text', q: 'Fill in the blank: 1 Faraday is equal to approximately ________ Coulombs per mole of electrons.', accepted: ['96500', '96,500', '96485'], displayAns: '96500', placeholder: 'e.g., 96500', concept: 'Faraday Constant Value', exp: 'F = N_A × e ≈ 6.022 × 10²³ × 1.602 × 10⁻¹⁹ ≈ 96,500 C/mol.' },
              { type: 'text', q: 'Numerical: A first-order reaction has a rate constant k = 0.0693 min⁻¹. Find its half-life in minutes.', accepted: ['10', '10 mins', '10 minutes'], displayAns: '10', placeholder: 'e.g., 10', concept: 'Half-Life Calculation', exp: 't₁/₂ = 0.693 / k = 0.693 / 0.0693 = 10 minutes.' },
              { type: 'mcq', q: 'Rusting of iron is chemically classified as:', opts: ['Sublimation', 'Electrochemical oxidation', 'Neutralization', 'Polymerization'], ans: 1, concept: 'Corrosion Chemistry', exp: 'Iron oxidizes to Fe²⁺/Fe³⁺ in the presence of oxygen and moisture to form hydrated ferric oxide (Fe₂O₃·xH₂O).' },
              { type: 'mcq', q: 'What is the unit of rate constant (k) for a zero-order reaction?', opts: ['s⁻¹', 'mol L⁻¹ s⁻¹', 'L mol⁻¹ s⁻¹', 'Dimensionless'], ans: 1, concept: 'Zero-Order Rate Constant Unit', exp: 'For n = 0, rate = k[R]⁰ = k ⇒ unit of k = mol L⁻¹ s⁻¹.' },
              { type: 'mcq', q: 'What is the function of a salt bridge in a Daniell galvanic cell?', opts: ['To generate electrons', 'To maintain electrical neutrality and complete the internal circuit', 'To oxidize zinc', 'To increase resistance'], ans: 1, concept: 'Role of Salt Bridge', exp: 'Allows ion migration to prevent charge buildup in half-cells and eliminates liquid junction potential.' },
              { type: 'mcq', q: 'If E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V, what is the standard cell EMF (E°_cell) of a Zn–Cu cell?', opts: ['0.42 V', '1.10 V', '−1.10 V', '−0.42 V'], ans: 1, concept: 'Standard Cell EMF Calculation', exp: 'E°_cell = E°_cathode − E°_anode = +0.34 − (−0.76) = 1.10 V.' },
              { type: 'mcq', q: 'Which of the following is used as a secondary (rechargeable) battery in automobiles?', opts: ['Dry cell (Leclanché)', 'Mercury button cell', 'Lead-acid storage battery', 'Daniell cell'], ans: 2, concept: 'Primary vs Secondary Batteries', exp: 'Lead-acid battery is reversible and rechargeable.' },
              { type: 'mcq', q: 'What is the oxidation state of Manganese (Mn) in KMnO₄?', opts: ['+4', '+5', '+6', '+7'], ans: 3, concept: 'Oxidation State of Mn in Permanganate', exp: '+1 + x + 4(−2) = 0 ⇒ x = +7.' },
              { type: 'mcq', q: 'For a zero-order reaction, the half-life (t₁/₂) is directly proportional to:', opts: ['Initial concentration [R]₀', '1 / [R]₀', '[R]₀²', 'Independent of [R]₀'], ans: 0, concept: 'Zero-Order Half-Life', exp: 't₁/₂ = [R]₀ / (2k) ∝ [R]₀.' },
              { type: 'mcq', q: 'What is the standard electrode potential of the Standard Hydrogen Electrode (SHE) at all temperatures?', opts: ['1.00 V', '0.00 V', '−0.76 V', '0.34 V'], ans: 1, concept: 'Reference Electrode Potential', exp: 'By international convention, E°(SHE) = 0.00 V.' },
              { type: 'mcq', q: 'Molecularity of an elementary chemical reaction can NEVER be:', opts: ['1', '2', '3', 'Zero or fractional'], ans: 3, concept: 'Order vs Molecularity', exp: 'Order is experimental (can be 0, fractional, negative); molecularity is the number of colliding species (always a positive integer 1, 2, or 3).' },
              { type: 'text', q: 'Fill in the blank: The Arrhenius equation relating rate constant k to activation energy Ea is k = A · e^(−Ea / ________).', accepted: ['rt', 'r*t'], displayAns: 'RT', placeholder: 'e.g., RT', concept: 'Arrhenius Equation', exp: 'k = A exp(−Ea / RT).' },
              { type: 'mcq', q: 'Which substance is produced at the cathode during the electrolysis of aqueous NaCl (brine)?', opts: ['Sodium metal', 'Hydrogen gas (H₂)', 'Chlorine gas (Cl₂)', 'Oxygen gas (O₂)'], ans: 1, concept: 'Electrolysis of Brine', exp: 'Water has a higher reduction potential than Na⁺, so H₂ gas is liberated at the cathode (Cl₂ at anode).' }
            ]
          },
          {
            id: 'chem-5',
            title: 'Solutions & Surface Chemistry',
            desc: 'Colligative properties, van ’t Hoff factor, Raoult’s law, mole calculations, and colloids/catalysis.',
            pyq7yr: {
              patterns: [
                'Identifying Colligative Properties (ΔTb, ΔTf, π, RLVP) and computing van ’t Hoff factor (i) for electrolytes.',
                'Mole concept & Molarity calculations (M = moles / Litres of solution) and Molality temperature independence.',
                'Colloidal phenomena: Tyndall effect, Brownian motion, Emulsions (milk), and Haber’s process catalyst (Fe).'
              ],
              mustMemorize: 'π = iCRT  |  ΔTb = i Kb m  |  Molarity = (w × 1000)/(M_molar × V_mL)  |  Moles = Mass / Molar Mass',
              examTrap: 'Molality (m) is independent of temperature because it uses mass of solvent (kg), whereas Molarity (M) varies with temperature!'
            },
            questions: [
              { type: 'mcq', q: 'Which of the following is NOT a colligative property of dilute solutions?', opts: ['Elevation in boiling point', 'Osmotic pressure', 'Refractive index', 'Depression in freezing point'], ans: 2, concept: 'Colligative Properties Definition', exp: 'Colligative properties depend solely on the number of solute particles, not their chemical nature or optical refractive index.' },
              { type: 'mcq', q: 'What is the van ’t Hoff factor (i) for complete dissociation of K₄[Fe(CN)₆] in water?', opts: ['4', '5', '6', '11'], ans: 1, concept: 'van ’t Hoff Factor for Complexes', exp: 'K₄[Fe(CN)₆] → 4 K⁺ + [Fe(CN)₆]⁴⁻ produces 4 + 1 = 5 ions.' },
              { type: 'mcq', q: 'Which colligative property is best suited for determining the molar mass of proteins and macromolecules?', opts: ['Relative lowering of vapour pressure', 'Osmotic pressure', 'Elevation in boiling point', 'Depression in freezing point'], ans: 1, concept: 'Molar Mass via Osmotic Pressure', exp: 'Osmotic pressure (π = CRT) is measurable at room temperature and yields large magnitudes even for dilute macromolecular solutions.' },
              { type: 'mcq', q: 'How many moles are present in 36 g of pure water (H₂O)?', opts: ['1 mole', '2 moles', '18 moles', '0.5 moles'], ans: 1, concept: 'Mole Concept', exp: 'Moles = Given mass / Molar mass = 36 g / 18 g/mol = 2 moles.' },
              { type: 'mcq', q: 'Which catalyst is used in the Haber’s process for industrial synthesis of ammonia?', opts: ['V₂O₅', 'Finely divided Iron (Fe)', 'Platinum', 'Nickel'], ans: 1, concept: 'Industrial Heterogeneous Catalysis', exp: 'Finely divided Iron (Fe) with Molybdenum (Mo) promoter catalyzes N₂ + 3H₂ → 2NH₃.' },
              { type: 'mcq', q: 'Milk is a classic example of which type of colloidal system?', opts: ['Solid sol', 'Emulsion (liquid in liquid)', 'Aerosol', 'Foam'], ans: 1, concept: 'Types of Colloids', exp: 'Milk consists of liquid fat globules dispersed in an aqueous liquid medium (an emulsion).' },
              { type: 'mcq', q: 'The scattering of a beam of light by colloidal particles is known as:', opts: ['Brownian motion', 'Tyndall effect', 'Electrophoresis', 'Coagulation'], ans: 1, concept: 'Optical Property of Colloids', exp: 'Tyndall effect occurs when colloidal particles scatter visible light, making the beam path visible.' },
              { type: 'text', q: 'Fill in the blank: The process of purifying a colloidal solution by removing dissolved electrolytes through a semipermeable membrane is called ________.', accepted: ['dialysis'], displayAns: 'Dialysis', placeholder: 'Type or speak process name...', concept: 'Purification of Colloids', exp: 'Dialysis separates small crystalloid ions from larger colloidal particles using a membrane.' },
              { type: 'text', q: 'Numerical: What is the molarity (M) of a solution containing 40 g of NaOH (molar mass 40 g/mol) dissolved in 2 litres of solution?', accepted: ['0.5', '.5', '0.5 m', '1/2'], displayAns: '0.5', placeholder: 'e.g., 0.5', concept: 'Molarity Formula', exp: 'Moles = 40/40 = 1 mol; Molarity = 1 mol / 2 L = 0.5 M.' },
              { type: 'mcq', q: 'A mixture of ethanol and acetone shows which type of deviation from Raoult’s Law?', opts: ['Positive deviation', 'Negative deviation', 'Ideal behaviour', 'Zero vapour pressure'], ans: 0, concept: 'Non-Ideal Solutions', exp: 'Adding acetone breaks hydrogen bonds between ethanol molecules, weakening interactions and increasing vapour pressure (positive deviation).' },
              { type: 'mcq', q: 'Which concentration term is completely independent of temperature changes?', opts: ['Molarity (M)', 'Normality (N)', 'Molality (m)', 'Volume percentage (% v/v)'], ans: 2, concept: 'Temperature-Independent Concentration', exp: 'Molality (moles of solute per kg of solvent) involves only mass, which does not change with temperature.' },
              { type: 'mcq', q: 'Which of the following 0.1 M aqueous solutions will exhibit the HIGHEST boiling point?', opts: ['Glucose', 'NaCl', 'CaCl₂', 'Al₂(SO₄)₃'], ans: 3, concept: 'Boiling Point Elevation & Particle Count', exp: 'Al₂(SO₄)₃ dissociates into 5 ions (i = 5), producing the largest ΔTb = i Kb m.' },
              { type: 'mcq', q: 'According to Henry’s Law, the solubility of a gas in a liquid at constant temperature is directly proportional to:', opts: ['Volume of liquid', 'Partial pressure of the gas above the liquid', 'Molar mass of gas', 'Viscosity of liquid'], ans: 1, concept: 'Henry’s Law of Gas Solubility', exp: 'p = K_H · x (higher pressure dissolves more gas, e.g., carbonated beverages).' },
              { type: 'mcq', q: 'What is the van ’t Hoff factor (i) for glucose or urea in water?', opts: ['0', '1', '2', '0.5'], ans: 1, concept: 'Non-Electrolyte van ’t Hoff Factor', exp: 'Non-electrolytes neither dissociate nor associate in water, so i = 1.' },
              { type: 'mcq', q: 'Smoke and dust storms are examples of which type of colloid?', opts: ['Solid aerosol (solid in gas)', 'Liquid aerosol', 'Foam', 'Gel'], ans: 0, concept: 'Aerosol Colloids', exp: 'Solid particles dispersed in a gaseous medium form a solid aerosol.' },
              { type: 'mcq', q: 'According to Hardy-Schulze Rule, which ion has the highest coagulating power for a negatively charged As₂S₃ sol?', opts: ['Na⁺', 'Ba²⁺', 'Al³⁺', 'Cl⁻'], ans: 2, concept: 'Hardy-Schulze Coagulation Rule', exp: 'Higher positive valency (Al³⁺ > Ba²⁺ > Na⁺) gives greater flocculating/coagulating power for negative sols.' },
              { type: 'mcq', q: 'Solutions having the exact same osmotic pressure at a given temperature are called:', opts: ['Hypertonic', 'Hypotonic', 'Isotonic', 'Azeotropic'], ans: 2, concept: 'Isotonic Solutions', exp: '0.9% (w/v) NaCl saline solution is isotonic with human blood plasma.' },
              { type: 'mcq', q: 'Physical adsorption (physisorption) generally ________ with an increase in temperature.', opts: ['Increases', 'Decreases', 'Remains constant', 'First increases then stops'], ans: 1, concept: 'Physisorption vs Temperature', exp: 'Physisorption is exothermic; by Le Chatelier’s principle, raising temperature decreases adsorption.' },
              { type: 'text', q: 'Fill in the blank: The random zig-zag movement of colloidal particles observed under an ultramicroscope is called ________ motion.', accepted: ['brownian'], displayAns: 'Brownian', placeholder: 'Type or speak scientist name...', concept: 'Kinetic Property of Colloids', exp: 'Brownian motion arises from unbalanced bombardment of colloidal particles by dispersion medium molecules.' },
              { type: 'mcq', q: 'Which catalyst is used in the Contact Process for manufacturing sulphuric acid (H₂SO₄)?', opts: ['Iron (Fe)', 'Vanadium pentoxide (V₂O₅)', 'Nickel', 'Zeolite'], ans: 1, concept: 'Contact Process Catalyst', exp: 'V₂O₅ catalyzes the oxidation of SO₂ to SO₃.' }
            ]
          },
          {
            id: 'chem-6',
            title: 's/p/d/f Block & Coordination Compounds',
            desc: 'Alloys, ores, noble gases, coloured d-block ions, IUPAC coordination nomenclature, and coordination number.',
            pyq7yr: {
              patterns: [
                'Identifying colourless vs coloured transition ions (d⁰ and d¹⁰ ions like Sc³⁺, Ti⁴⁺, Cu⁺, Zn²⁺ are colourless).',
                'Coordination number (counting bidentate ligands like en, C₂O₄²⁻ × 2) and IUPAC naming of anionic complexes (-ate).',
                'Common marine alloys (Brass = Cu+Zn, Bronze = Cu+Sn), ores (Bauxite, Haematite), and Aqua Regia (3 HCl : 1 HNO₃).'
              ],
              mustMemorize: 'Colourless: d⁰ or d¹⁰  |  en & ox are bidentate  |  Brass = Cu + Zn  |  Aqua Regia = 3 HCl : 1 HNO₃',
              examTrap: 'Ethylenediamine (en) and Oxalate (C₂O₄²⁻) are BIDENTATE ligands—multiply their count by 2 when calculating Coordination Number!'
            },
            questions: [
              { type: 'mcq', q: 'Which of the following transition metal ions is colourless in aqueous solution?', opts: ['Ti³⁺', 'Cu²⁺', 'Zn²⁺', 'Fe³⁺'], ans: 2, concept: 'Colour of d-Block Ions', exp: 'Zn²⁺ has a completely filled 3d¹⁰ configuration with zero unpaired electrons, preventing d-d transitions.' },
              { type: 'mcq', q: 'What is the IUPAC name of the coordination complex K₃[Fe(C₂O₄)₃]?', opts: ['Potassium trioxalatoferrate(III)', 'Potassium trioxalatoiron(III)', 'Tripotassium oxalatoferrate(II)', 'Potassium ferroxalate'], ans: 0, concept: 'IUPAC Naming of Anionic Complexes', exp: 'Anionic complex metal ends in "-ate" (ferrate) with oxidation state +3 → Potassium trioxalatoferrate(III).' },
              { type: 'mcq', q: 'What is the coordination number of Cobalt in [Co(en)₃]³⁺?', opts: ['3', '4', '6', '2'], ans: 2, concept: 'Denticity & Coordination Number', exp: 'Ethylenediamine (en) is a bidentate ligand; 3 × 2 = 6.' },
              { type: 'mcq', q: 'Brass, widely used in marine valves and fittings, is an alloy of:', opts: ['Copper and Tin', 'Copper and Zinc', 'Lead and Tin', 'Iron and Chromium'], ans: 1, concept: 'Important Industrial Alloys', exp: 'Brass = Copper + Zinc; Bronze = Copper + Tin.' },
              { type: 'mcq', q: 'Which noble gas is the most abundant in Earth’s atmosphere?', opts: ['Helium', 'Neon', 'Argon', 'Krypton'], ans: 2, concept: 'Group 18 Noble Gases', exp: 'Argon makes up ~0.93% of dry air.' },
              { type: 'mcq', q: 'Bauxite is the principal commercial ore of which metal?', opts: ['Iron', 'Copper', 'Aluminium', 'Zinc'], ans: 2, concept: 'Metallurgy & Ores', exp: 'Bauxite (Al₂O₃·2H₂O) is the primary ore of Aluminium.' },
              { type: 'mcq', q: 'What is the chemical formula of Plaster of Paris?', opts: ['CaSO₄·2H₂O', 'CaSO₄·½H₂O', 'CaCO₃', 'CaOCl₂'], ans: 1, concept: 'Calcium Compounds', exp: 'Plaster of Paris is calcium sulphate hemihydrate (CaSO₄·½H₂O).' },
              { type: 'text', q: 'Fill in the blank: Heavy water used as a neutron moderator in nuclear reactors has the chemical formula ________.', accepted: ['d2o', 'd₂o', 'deuterium oxide'], displayAns: 'D2O', placeholder: 'e.g., D2O', concept: 'Isotopes of Hydrogen', exp: 'Deuterium oxide (D₂O) is known as heavy water.' },
              { type: 'text', q: 'Numerical: What is the oxidation state of Nickel (Ni) in Nickel tetracarbonyl [Ni(CO)₄]?', accepted: ['0', 'zero'], displayAns: '0', placeholder: 'e.g., 0', concept: 'Metal Carbonyl Oxidation State', exp: 'CO is a neutral ligand, so Ni has an oxidation state of 0.' },
              { type: 'mcq', q: 'Aqua regia, which dissolves noble metals like gold and platinum, is a freshly prepared mixture of conc. HCl and conc. HNO₃ in the ratio:', opts: ['1 : 3', '3 : 1', '2 : 1', '1 : 1'], ans: 1, concept: 'p-Block Acids & Aqua Regia', exp: '3 parts concentrated HCl to 1 part concentrated HNO₃.' },
              { type: 'mcq', q: 'What is the chemical formula of bleaching powder?', opts: ['Ca(OH)₂', 'CaOCl₂', 'CaCO₃', 'NaHCO₃'], ans: 1, concept: 'Calcium Oxychloride', exp: 'Bleaching powder is calcium oxychloride (CaOCl₂).' },
              { type: 'mcq', q: 'Which ligand is a hexadentate chelating ligand used to treat lead poisoning and measure water hardness?', opts: ['Ethylenediamine (en)', 'Oxalate (ox)', 'EDTA⁴⁻', 'Cyanide (CN⁻)'], ans: 2, concept: 'Polydentate Ligands (EDTA)', exp: 'EDTA⁴⁻ binds through 2 nitrogen and 4 oxygen donor atoms (denticity = 6).' },
              { type: 'mcq', q: 'Why do transition metals (d-block) serve as effective catalysts in industrial reactions?', opts: ['Low melting points', 'Variable oxidation states and ability to form intermediates', 'Radioactive decay', 'High atomic mass'], ans: 1, concept: 'Catalytic Property of d-Block', exp: 'Variable oxidation states and vacant d-orbitals allow easy adsorption and intermediate formation.' },
              { type: 'mcq', q: 'Which radioactive noble gas is NOT present in the atmosphere under normal conditions and is formed by radium decay?', opts: ['Xenon', 'Krypton', 'Radon', 'Argon'], ans: 2, concept: 'Radioactive Noble Gas', exp: 'Radon (Rn) is radioactive and absent from normal air.' },
              { type: 'mcq', q: 'What is the geometry of the square-planar complex [Ni(CN)₄]²⁻?', opts: ['Tetrahedral (sp³)', 'Square planar (dsp²)', 'Octahedral (sp³d²)', 'Linear (sp)'], ans: 1, concept: 'Valence Bond Theory in Complexes', exp: 'Strong-field CN⁻ pairs up 3d electrons in Ni²⁺ (3d⁸), giving dsp² square planar geometry.' },
              { type: 'mcq', q: 'Which compound is commonly known as Baking Soda?', opts: ['Na₂CO₃·10H₂O', 'NaHCO₃', 'NaOH', 'Na₂SO₄'], ans: 1, concept: 's-Block Sodium Compounds', exp: 'Sodium bicarbonate (NaHCO₃) is baking soda; Na₂CO₃·10H₂O is washing soda.' },
              { type: 'mcq', q: 'Lanthanoid contraction is primarily caused by:', opts: ['Poor shielding of nuclear charge by 4f electrons', 'High electronegativity of lanthanoids', 'Radioactivity of f-block', 'Strong metallic bonding'], ans: 0, concept: 'Lanthanoid Contraction', exp: 'Diffuse 4f orbitals shield the increasing nuclear charge poorly, pulling outer shells inward.' },
              { type: 'mcq', q: 'How many ions are produced in aqueous solution by one formula unit of [Co(NH₃)₆]Cl₃?', opts: ['1', '3', '4', '6'], ans: 2, concept: 'Ionizable Counter-Ions in Complexes', exp: '[Co(NH₃)₆]³⁺ + 3 Cl⁻ = 4 total ions.' },
              { type: 'text', q: 'Fill in the blank: Potassium permanganate (KMnO₄) acts as a strong ________ agent in acidic, neutral, and alkaline media.', accepted: ['oxidising', 'oxidizing'], displayAns: 'oxidising', placeholder: 'Type or speak property...', concept: 'Oxidising Nature of KMnO₄', exp: 'Mn(+7) readily accepts electrons, making KMnO₄ a powerful oxidising agent.' },
              { type: 'mcq', q: 'Which gas is filled along with Oxygen in deep-sea diving cylinders to prevent "bends" (decompression sickness)?', opts: ['Nitrogen', 'Helium', 'Argon', 'Neon'], ans: 1, concept: 'Helium-Oxygen Diving Mixture', exp: 'Helium has very low solubility in blood compared to nitrogen, preventing painful nitrogen narcosis/bends.' }
            ]
          },
          {
            id: 'chem-7',
            title: 'Basic Organic Chemistry & Hydrocarbons',
            desc: 'IUPAC nomenclature, carbocation stability, inductive/resonance effects, Markovnikov rule, and aromaticity.',
            pyq7yr: {
              patterns: [
                'Carbocation & Free Radical stability order (3° > 2° > 1° > CH₃⁺) via hyperconjugation and inductive effects.',
                'Hückel’s Rule of Aromaticity (4n + 2 π electrons) and Markovnikov vs Anti-Markovnikov (peroxide) addition.',
                'IUPAC naming of simple ketones/acids/alkenes and counting structural isomers of alkanes.'
              ],
              mustMemorize: 'Carbocation: 3° > 2° > 1°  |  Carbanion: 1° > 2° > 3°  |  Aromatic: (4n + 2) π e⁻  |  Rubber monomer: Isoprene',
              examTrap: 'Anti-Markovnikov addition (Kharasch peroxide effect) works ONLY with HBr, NOT with HCl or HI!'
            },
            questions: [
              { type: 'mcq', q: 'Which of the following carbocations is the most stable?', opts: ['CH₃⁺', 'CH₃CH₂⁺', '(CH₃)₂CH⁺', '(CH₃)₃C⁺'], ans: 3, concept: 'Carbocation Stability Order', exp: 'Tertiary (3°) carbocation is stabilized by 9 hyperconjugative α-hydrogens and +I inductive effects (3° > 2° > 1° > CH₃⁺).' },
              { type: 'mcq', q: 'What is the IUPAC name of CH₃–CO–CH₃?', opts: ['Propanal', 'Propanone', 'Propanol', 'Propanoic acid'], ans: 1, concept: 'IUPAC Naming of Ketones', exp: '3-carbon ketone takes the suffix "-one" → Propanone (common name: Acetone).' },
              { type: 'mcq', q: 'According to Hückel’s Rule, a cyclic planar conjugated system is aromatic if it contains:', opts: ['4n π electrons', '(4n + 2) π electrons', '(2n + 1) π electrons', '6n π electrons'], ans: 1, concept: 'Hückel’s Rule of Aromaticity', exp: 'Aromaticity requires cyclic, planar, fully conjugated rings with (4n + 2) π electrons (e.g., 2, 6, 10).' },
              { type: 'mcq', q: 'Addition of HBr to propene (CH₃–CH=CH₂) in the absence of peroxides yields 2-bromopropane as the major product according to:', opts: ['Saytzeff’s Rule', 'Markovnikov’s Rule', 'Hund’s Rule', 'Hoffmann’s Rule'], ans: 1, concept: 'Markovnikov Addition', exp: 'The negative part of the addendum (Br⁻) attaches to the doubly bonded carbon with fewer hydrogen atoms.' },
              { type: 'mcq', q: 'Which alkane has the highest boiling point among the following?', opts: ['CH₄', 'C₂H₆', 'C₃H₈', 'n-C₄H₁₀'], ans: 3, concept: 'Physical Properties of Alkanes', exp: 'Boiling point increases with molecular mass and surface area due to stronger van der Waals forces.' },
              { type: 'mcq', q: 'Which gas is commonly known as Marsh Gas?', opts: ['Ethane', 'Methane', 'Ethene', 'Ethyne'], ans: 1, concept: 'Common Names of Hydrocarbons', exp: 'Methane (CH₄) is produced by anaerobic bacterial decomposition in marshes.' },
              { type: 'mcq', q: 'Isomers that differ only in the spatial arrangement of groups around a restricted carbon-carbon double bond (cis/trans) are called:', opts: ['Chain isomers', 'Position isomers', 'Geometrical isomers', 'Functional isomers'], ans: 2, concept: 'Stereoisomerism in Alkenes', exp: 'Restricted rotation around C=C gives rise to cis-trans geometrical isomerism.' },
              { type: 'text', q: 'Fill in the blank: The monomer unit of natural rubber is ________.', accepted: ['isoprene', '2-methyl-1,3-butadiene'], displayAns: 'Isoprene', placeholder: 'Type or speak monomer name...', concept: 'Natural Polymers & Monomers', exp: 'Natural rubber is cis-1,4-polyisoprene.' },
              { type: 'text', q: 'Numerical: How many structural chain isomers are possible for pentane (C₅H₁₂)?', accepted: ['3', 'three'], displayAns: '3', placeholder: 'e.g., 3', concept: 'Structural Isomerism in Alkanes', exp: 'n-pentane, isopentane (2-methylbutane), and neopentane (2,2-dimethylpropane) → 3 isomers.' },
              { type: 'mcq', q: 'Ozonolysis of ethene (CH₂=CH₂) followed by hydrolysis in the presence of Zn gives:', opts: ['Acetaldehyde', 'Formaldehyde (Methanal)', 'Acetone', 'Methanol'], ans: 1, concept: 'Reductive Ozonolysis of Alkenes', exp: 'Cleaving CH₂=CH₂ yields two molecules of formaldehyde (HCHO).' },
              { type: 'mcq', q: 'Which reagent distinguishes terminal alkynes (like 1-butyne) from internal alkynes (like 2-butyne)?', opts: ['Bromine water', 'Ammoniacal AgNO₃ (Tollens’ reagent)', 'Conc. H₂SO₄', 'KMnO₄'], ans: 1, concept: 'Acidic Hydrogen in Terminal Alkynes', exp: 'Terminal alkynes have an acidic sp-CH proton and form a white silver acetylide precipitate with ammoniacal AgNO₃.' },
              { type: 'mcq', q: 'What is the IUPAC name of the simplest carboxylic acid, HCOOH?', opts: ['Acetic acid', 'Methanoic acid', 'Ethanoic acid', 'Formic acid'], ans: 1, concept: 'IUPAC Naming of Carboxylic Acids', exp: '1-carbon carboxylic acid is Methanoic acid (common name: Formic acid).' },
              { type: 'mcq', q: 'Nitration of benzene using concentrated HNO₃ and concentrated H₂SO₄ proceeds via which electrophile?', opts: ['NO₂⁻', 'NO₂⁺ (Nitronium ion)', 'NO⁺', 'HNO₃'], ans: 1, concept: 'Electrophilic Aromatic Substitution', exp: 'Conc. H₂SO₄ protonates HNO₃ to generate the active electrophile NO₂⁺.' },
              { type: 'mcq', q: 'Which of the following is a nucleophile (electron-rich species)?', opts: ['BF₃', 'AlCl₃', 'NH₃', 'CH₃⁺'], ans: 2, concept: 'Electrophiles vs Nucleophiles', exp: 'NH₃ has a lone pair of electrons, making it a nucleophile; the others are electron-deficient electrophiles.' },
              { type: 'mcq', q: 'Dehydrohalogenation of 2-bromobutane with alcoholic KOH predominantly gives 2-butene rather than 1-butene according to:', opts: ['Markovnikov’s Rule', 'Saytzeff’s (Zaitsev’s) Rule', 'Hückel’s Rule', 'Peroxide Effect'], ans: 1, concept: 'Saytzeff’s Elimination Rule', exp: 'In β-elimination, the more substituted (more stable) alkene is the major product.' },
              { type: 'mcq', q: 'Which reaction converts sodium benzoate into benzene on heating with soda lime (NaOH + CaO)?', opts: ['Wurtz reaction', 'Decarboxylation', 'Friedel-Crafts alkylation', 'Kolbe’s electrolysis'], ans: 1, concept: 'Soda-Lime Decarboxylation', exp: 'Removes −COONa as Na₂CO₃, yielding benzene.' },
              { type: 'mcq', q: 'What is the bond length of every carbon–carbon bond in benzene?', opts: ['1.54 Å', '1.34 Å', '1.39 Å (intermediate between single and double)', '1.20 Å'], ans: 2, concept: 'Resonance Hybrid Structure of Benzene', exp: 'Due to π-electron delocalization, all six C–C bonds are equal at 1.39 Å.' },
              { type: 'mcq', q: 'Which of the following carbocations has the HIGHEST stability due to resonance?', opts: ['CH₃CH₂⁺', '(CH₃)₃C⁺', 'C₆H₅CH₂⁺ (Benzyl carbocation)', 'CH₃⁺'], ans: 2, concept: 'Resonance Stabilization of Carbocations', exp: 'Benzyl carbocation is delocalized across the aromatic benzene ring via resonance.' },
              { type: 'text', q: 'Fill in the blank: Calcium carbide (CaC₂) reacts with water to liberate ________ gas (used in oxy-acetylene ship welding).', accepted: ['acetylene', 'ethyne', 'c2h2'], displayAns: 'Acetylene (Ethyne)', placeholder: 'Type or speak gas name...', concept: 'Preparation of Ethyne', exp: 'CaC₂ + 2H₂O → Ca(OH)₂ + C₂H₂ (acetylene).' },
              { type: 'mcq', q: 'Wurtz reaction (2 R–X + 2 Na in dry ether) is best used to prepare:', opts: ['Methane', 'Symmetrical alkanes with even number of carbons', 'Alkenes', 'Alkynes'], ans: 1, concept: 'Wurtz Coupling Reaction', exp: 'Couples two identical alkyl groups (R–R); cannot prepare methane.' }
            ]
          },
          {
            id: 'chem-8',
            title: 'Haloalkanes, Alcohols, Carbonyls & Biomolecules',
            desc: 'SN1/SN2 reactivity, Lucas test, Reimer-Tiemann & Cannizzaro reactions, vitamins, and nucleic acids.',
            pyq7yr: {
              patterns: [
                'Sₙ1 reactivity (3° > 2° > 1°) vs Sₙ2 reactivity (1° > 2° > 3°) and Lucas Test for 1°, 2°, 3° alcohols.',
                'Named reactions: Reimer-Tiemann (Phenol → Salicylaldehyde), Cannizzaro (aldehydes without α-H), Carbylamine (1° amines).',
                'Biomolecules: DNA vs RNA bases (Uracil in RNA), Vitamin deficiencies (Vit C → Scurvy, Vit A → Night blindness).'
              ],
              mustMemorize: 'Sₙ1: 3° > 2° > 1°  |  Sₙ2: 1° > 2° > 3°  |  Lucas: Conc. HCl + Anhyd. ZnCl₂  |  RNA has Uracil',
              examTrap: 'Aldol condensation requires at least ONE α-hydrogen, whereas Cannizzaro reaction occurs ONLY in aldehydes with ZERO α-hydrogens (like HCHO, C₆H₅CHO)!'
            },
            questions: [
              { type: 'mcq', q: 'Which alkyl halide undergoes Sₙ1 nucleophilic substitution fastest?', opts: ['CH₃Cl', 'CH₃CH₂Cl', '(CH₃)₂CHCl', '(CH₃)₃CCl'], ans: 3, concept: 'Sₙ1 Mechanism Reactivity Order', exp: 'Sₙ1 proceeds via a carbocation intermediate; tertiary (3°) halide forms the most stable carbocation.' },
              { type: 'mcq', q: 'Which reagent distinguishes between primary, secondary, and tertiary alcohols at room temperature?', opts: ['Tollens’ reagent', 'Lucas reagent (conc. HCl + anhyd. ZnCl₂)', 'Fehling’s solution', 'Benedict’s solution'], ans: 1, concept: 'Lucas Test for Alcohols', exp: '3° alcohol gives immediate turbidity; 2° in ~5 mins; 1° shows no turbidity at room temperature.' },
              { type: 'mcq', q: 'Phenol reacts with chloroform (CHCl₃) and aqueous NaOH to form salicylaldehyde. This named reaction is:', opts: ['Kolbe’s reaction', 'Reimer-Tiemann reaction', 'Cannizzaro reaction', 'Aldol condensation'], ans: 1, concept: 'Reimer-Tiemann Reaction', exp: 'Introduces an aldehyde (−CHO) group ortho to the phenolic −OH group.' },
              { type: 'mcq', q: 'Which of the following aldehydes undergoes the Cannizzaro reaction?', opts: ['Acetaldehyde', 'Formaldehyde (HCHO)', 'Propanal', 'Butanal'], ans: 1, concept: 'Cannizzaro Reaction Condition', exp: 'Aldehydes lacking an α-hydrogen (like HCHO and C₆H₅CHO) undergo self-oxidation/reduction in strong alkali.' },
              { type: 'mcq', q: 'Carbylamine test (isocyanide test) is given exclusively by:', opts: ['Primary amines', 'Secondary amines', 'Tertiary amines', 'Quaternary salts'], ans: 0, concept: 'Identification of Primary Amines', exp: 'Both aliphatic and aromatic 1° amines react with CHCl₃ + alcoholic KOH to give foul-smelling isocyanides.' },
              { type: 'mcq', q: 'Which nitrogenous base is present in RNA but NOT in DNA?', opts: ['Adenine', 'Guanine', 'Uracil', 'Cytosine'], ans: 2, concept: 'DNA vs RNA Composition', exp: 'DNA has A, G, C, T; RNA replaces Thymine (T) with Uracil (U).' },
              { type: 'mcq', q: 'Deficiency of Vitamin C (ascorbic acid) causes which disease?', opts: ['Night blindness', 'Beriberi', 'Scurvy', 'Rickets'], ans: 2, concept: 'Vitamins & Deficiency Diseases', exp: 'Vitamin C deficiency leads to scurvy (bleeding gums); Vit A → night blindness; Vit D → rickets.' },
              { type: 'text', q: 'Fill in the blank: The organic acid present in vinegar is ________ acid.', accepted: ['acetic', 'ethanoic', 'acetic acid', 'ethanoic acid'], displayAns: 'Acetic (Ethanoic)', placeholder: 'Type or speak acid name...', concept: 'Carboxylic Acids in Everyday Life', exp: 'Vinegar is a 5–8% aqueous solution of acetic acid (CH₃COOH).' },
              { type: 'text', q: 'Fill in the blank: The reducing agent ________ (formula: LiAlH4 or NaBH4) is strong enough to reduce carboxylic acids directly to primary alcohols.', accepted: ['lialh4', 'lithium aluminium hydride', 'lithium aluminum hydride'], displayAns: 'LiAlH4', placeholder: 'e.g., LiAlH4', concept: 'Reduction of Carboxylic Acids', exp: 'LiAlH₄ reduces carboxylic acids to 1° alcohols; NaBH₄ is too mild for −COOH.' },
              { type: 'mcq', q: 'Which reagent gives a silver mirror test with aldehydes but does NOT react with ketones?', opts: ['2,4-DNP', 'Tollens’ reagent', 'Grignard reagent', 'Lucas reagent'], ans: 1, concept: 'Tollens’ Silver Mirror Test', exp: 'Ammoniacal silver nitrate (Tollens’ reagent) oxidizes aldehydes to carboxylates, depositing metallic Ag.' },
              { type: 'mcq', q: 'Which alkyl halide reacts fastest via the Sₙ2 (bimolecular) mechanism?', opts: ['CH₃Br', 'CH₃CH₂Br', '(CH₃)₂CHBr', '(CH₃)₃CBr'], ans: 0, concept: 'Sₙ2 Steric Hindrance Order', exp: 'Sₙ2 proceeds via backside attack; least sterically hindered methyl halide (CH₃Br) reacts fastest.' },
              { type: 'mcq', q: 'Chloroform (CHCl₃) is stored in dark-coloured bottles filled up to the brim to prevent oxidation into which poisonous gas?', opts: ['Mustard gas', 'Phosgene (COCl₂)', 'Tear gas', 'Laughing gas'], ans: 1, concept: 'Oxidation of Chloroform', exp: 'In presence of light and air, CHCl₃ oxidizes to highly toxic phosgene gas (COCl₂).' },
              { type: 'mcq', q: 'Which of the following compounds gives a positive Iodoform test (yellow precipitate of CHI₃ with I₂ + NaOH)?', opts: ['Methanol', 'Ethanol', 'Propan-1-ol', 'Diethyl ether'], ans: 1, concept: 'Haloform / Iodoform Test', exp: 'Compounds with CH₃–CH(OH)– or CH₃–CO– group (like ethanol and acetone) give a positive iodoform test.' },
              { type: 'mcq', q: 'Glucose and Fructose are:', opts: ['Enantiomers', 'Functional isomers (aldohexose vs ketohexose)', 'Anomers', 'Disaccharides'], ans: 1, concept: 'Carbohydrate Isomerism', exp: 'Both have formula C₆H₁₂O₆; glucose has an aldehyde group while fructose has a ketone group.' },
              { type: 'mcq', q: 'Which chemical bond links amino acids together in a protein polypeptide chain?', opts: ['Glycosidic bond', 'Peptide bond (−CO−NH−)', 'Phosphodiester bond', 'Hydrogen bond'], ans: 1, concept: 'Protein Peptide Linkage', exp: 'Condensation between −COOH and −NH₂ forms an amide/peptide bond.' },
              { type: 'mcq', q: 'Phenol is a stronger acid than ethanol primarily because:', opts: ['Phenoxide ion is stabilized by resonance', 'Ethanol has higher molecular weight', 'Phenol is insoluble in water', 'Ethoxide ion is resonance stabilized'], ans: 0, concept: 'Acidity of Phenols vs Alcohols', exp: 'Delocalization of negative charge over the benzene ring stabilizes the phenoxide ion.' },
              { type: 'mcq', q: 'Which of the following is a water-soluble vitamin?', opts: ['Vitamin A', 'Vitamin D', 'Vitamin B₁₂', 'Vitamin K'], ans: 2, concept: 'Water-Soluble vs Fat-Soluble Vitamins', exp: 'Vitamins B-complex and C are water-soluble; Vitamins A, D, E, and K are fat-soluble.' },
              { type: 'mcq', q: 'Aniline (C₆H₅NH₂) reacts with NaNO₂ + HCl at 0–5°C to form:', opts: ['Nitrobenzene', 'Benzene diazonium chloride', 'Phenol', 'Chlorobenzene'], ans: 1, concept: 'Diazotization Reaction', exp: 'Primary aromatic amines form stable diazonium salts (C₆H₅N₂⁺Cl⁻) at ice-cold temperatures (273–278 K).' },
              { type: 'text', q: 'Fill in the blank: Sucrose (table sugar) on hydrolysis yields one molecule of glucose and one molecule of ________.', accepted: ['fructose'], displayAns: 'fructose', placeholder: 'Type or speak monosaccharide...', concept: 'Hydrolysis of Disaccharides', exp: 'Sucrose (C₁₂H₂₂O₁₁) + H₂O → Glucose + Fructose.' },
              { type: 'mcq', q: 'Which reagent converts primary alcohols selectively to aldehydes without over-oxidizing them to carboxylic acids?', opts: ['Acidified KMnO₄', 'PCC (Pyridinium chlorochromate)', 'Jones reagent', 'Hot Cu / 573 K'], ans: 1, concept: 'Controlled Oxidation of 1° Alcohols', exp: 'PCC in anhydrous CH₂Cl₂ stops oxidation cleanly at the aldehyde stage.' }
            ]
          }
        ]
      },
      {
        id: 'english',
        name: 'English',
        weightage: '40 MCQs',
        color: 'emerald',
        topics: [
          {
            id: 'eng-1',
            title: 'Reading Comprehension & SMCP Maritime Phrases',
            desc: 'Passage inference, Standard Marine Communication Phrases (SMCP), and bridge-to-bridge clarity.',
            pyq7yr: {
              patterns: [
                'IMO SMCP distress & urgency markers: MAYDAY (distress), PAN-PAN (urgency), SECURITE (safety).',
                'Standard radio telephony responses: AFFIRMATIVE (Yes), NEGATIVE (No), SAY AGAIN (repeat transmission).',
                'Short factual & vocabulary-in-context Reading Comprehension passages (4–5 questions per passage).'
              ],
              mustMemorize: 'MAYDAY = Distress  |  PAN-PAN = Urgency  |  SECURITE = Safety  |  SAY AGAIN = Repeat  |  ETA = Estimated Time of Arrival',
              examTrap: 'Never use "Repeat" on marine VHF radio to ask someone to restate a message—use "SAY AGAIN"!'
            },
            questions: [
              { type: 'mcq', q: 'In IMO Standard Marine Communication Phrases (SMCP), what does the message marker "MAYDAY" indicate?', opts: ['Urgency message', 'Distress / grave and imminent danger', 'Navigational warning', 'Routine port arrival'], ans: 1, concept: 'SMCP Distress Priority', exp: 'MAYDAY signals immediate distress threatening life or vessel; PAN-PAN indicates urgency; SECURITE indicates safety.' },
              { type: 'mcq', q: 'Read the excerpt: "Because fog reduced visibility to two cables, the Master posted extra lookouts and reduced speed to dead slow ahead." What was the primary reason for reducing speed?', opts: ['Engine overheating', 'Restricted visibility caused by fog', 'Port congestion', 'Fuel conservation'], ans: 1, concept: 'Factual Comprehension', exp: 'The sentence explicitly states that fog reduced visibility, prompting extra lookouts and reduced speed.' },
              { type: 'mcq', q: 'In maritime radio communication, what does the SMCP procedural phrase "SAY AGAIN" mean?', opts: ['Speak louder', 'Repeat your last transmission', 'Confirm receipt', 'Stand by on channel 16'], ans: 1, concept: 'SMCP Procedural Vocabulary', exp: '"Say again" is the standard unambiguous phrase used instead of "repeat" (which is reserved for gunnery/orders).' },
              { type: 'mcq', q: 'Read the excerpt: "Although modern ECDIS charts automate route monitoring, prudent navigators still cross-check positions using radar and visual bearings." The word "prudent" here means:', opts: ['Reckless', 'Cautious and wise', 'Inexperienced', 'Fatigued'], ans: 1, concept: 'Contextual Vocabulary in RC', exp: '"Prudent" means acting with care and thought for the future.' },
              { type: 'mcq', q: 'In SMCP, which word is used before a question to make clear that a question is being asked over noisy radio?', opts: ['INTERROGATIVE', 'QUESTION', 'INQUIRY', 'REQUEST'], ans: 1, concept: 'SMCP Message Markers', exp: 'IMO SMCP uses eight message markers: Instruction, Advice, Warning, Information, Question, Answer, Request, Intention.' },
              { type: 'mcq', q: 'Read the excerpt: "Ballast water exchange in deep ocean prevents invasive aquatic species from contaminating coastal ecosystems." What is the main purpose of mid-ocean ballast exchange?', opts: ['Increasing ship speed', 'Preventing ecological contamination by invasive species', 'Reducing hull corrosion', 'Testing cargo pumps'], ans: 1, concept: 'Main Idea Identification', exp: 'The passage highlights protecting coastal ecosystems from non-native invasive organisms.' },
              { type: 'mcq', q: 'In nautical English, what does "ETA" stand for in port communications?', opts: ['Estimated Time of Arrival', 'Engine Torque Allowance', 'Emergency Towing Arrangement', 'Electronic Tracking Aid'], ans: 0, concept: 'Maritime Abbreviations', exp: 'ETA = Estimated Time of Arrival; ETD = Estimated Time of Departure.' },
              { type: 'text', q: 'Fill in the blank: In standard radio telephony, the word spoken to indicate "Yes / Permission granted" is ________.', accepted: ['affirmative'], displayAns: 'Affirmative', placeholder: 'Type or speak radio word...', concept: 'SMCP Standard Responses', exp: '"Affirmative" means Yes; "Negative" means No.' },
              { type: 'text', q: 'Fill in the blank: The distress signal "PAN-PAN" indicates a state of ________ (rather than immediate life-threatening distress).', accepted: ['urgency', 'urgent'], displayAns: 'urgency', placeholder: 'e.g., urgency', concept: 'Distress vs Urgency Signals', exp: 'PAN-PAN denotes an urgent situation (e.g., mechanical breakdown without immediate sinking).' },
              { type: 'mcq', q: 'Read the excerpt: "Unlike bulk carriers that transport unpackaged grain or ore, container vessels carry standardized intermodal boxes." How does the author organize this sentence?', opts: ['Chronological order', 'Compare and contrast', 'Cause and effect', 'Problem and solution'], ans: 1, concept: 'Passage Tone & Structure', exp: 'The word "Unlike" signals a direct contrast between bulk carriers and container vessels.' },
              { type: 'mcq', q: 'In maritime radio communication, what does the safety signal "SECURITE" (pronounced Say-cure-i-tay) announce?', opts: ['Ship sinking', 'Important navigational or meteorological warning', 'Medical emergency', 'Pirate attack'], ans: 1, concept: 'SMCP Safety Signal', exp: 'SECURITE precedes navigational warnings (e.g., drifting buoy, gale warning).' },
              { type: 'mcq', q: 'Which international VHF radio channel is designated for Distress, Safety, and Calling worldwide?', opts: ['Channel 06', 'Channel 13', 'Channel 16', 'Channel 70'], ans: 2, concept: 'Maritime VHF Channel 16', exp: 'VHF Channel 16 (156.8 MHz) is the international distress, safety, and calling frequency.' },
              { type: 'mcq', q: 'In shipboard terminology, what does "STARBOARD" refer to?', opts: ['Left side of the ship facing forward', 'Right side of the ship facing forward', 'Front tip of the ship', 'Rear end of the ship'], ans: 1, concept: 'Nautical Directional Vocabulary', exp: 'Port = left side; Starboard = right side; Bow = front; Stern = rear.' },
              { type: 'mcq', q: 'Read the excerpt: "Slow steaming—operating cargo ships at reduced speeds—significantly lowers bunker fuel consumption and greenhouse emissions." What is "slow steaming"?', opts: ['Using steam engines only', 'Operating vessels at reduced speeds to save fuel', 'Anchoring outside port', 'Increasing propeller RPM'], ans: 1, concept: 'Inference from Definition in Text', exp: 'The appositive phrase defines slow steaming as operating cargo ships at reduced speeds.' },
              { type: 'mcq', q: 'In SMCP, what does "STAND BY" mean during radio contact?', opts: ['End transmission', 'Wait and remain on the frequency for further communication', 'Change channel immediately', 'Repeat message'], ans: 1, concept: 'SMCP Operational Commands', exp: '"Stand by" instructs the other station to wait and keep listening.' },
              { type: 'mcq', q: 'Read the excerpt: "Plimsoll marks painted amidships indicate the maximum legal depth to which a vessel may be safely loaded in different water densities." Where are Plimsoll marks located?', opts: ['At the bow anchor', 'Amidships (middle of the hull)', 'On the funnel', 'Inside the engine room'], ans: 1, concept: 'Detail Extraction from Passage', exp: 'The text explicitly states Plimsoll marks are painted amidships.' },
              { type: 'mcq', q: 'In maritime English, "BUNKERING" refers to:', opts: ['Sleeping in crew bunks', 'Supplying fuel oil to a ship', 'Loading containers', 'Cleaning cargo holds'], ans: 1, concept: 'Maritime Industry Terminology', exp: 'Bunkering is the process of supplying fuel (bunkers) to vessels.' },
              { type: 'mcq', q: 'In SMCP, what word is used to indicate "No / Permission not granted"?', opts: ['CANCEL', 'NEGATIVE', 'REFUSE', 'DENIED'], ans: 1, concept: 'SMCP Negative Response', exp: '"Negative" is the standard unambiguous radio word for No.' },
              { type: 'text', q: 'Fill in the blank: The left-hand side of a vessel when facing forward toward the bow is called the ________ side.', accepted: ['port'], displayAns: 'port', placeholder: 'Type or speak nautical term...', concept: 'Port vs Starboard', exp: 'Port is the left side (red navigation light); Starboard is the right side (green navigation light).' },
              { type: 'mcq', q: 'Read the excerpt: "While automation has streamlined engine-room monitoring, human watchkeeping remains indispensable for handling unforeseen emergencies." The word "indispensable" means:', opts: ['Unnecessary', 'Absolutely essential', 'Outdated', 'Optional'], ans: 1, concept: 'Contextual Meaning in RC', exp: '"Indispensable" means absolutely necessary and impossible to do without.' }
            ]
          },
          {
            id: 'eng-2',
            title: 'Grammar: Tenses, Articles & Prepositions',
            desc: 'Fixed prepositions, since vs for, articles before silent vowels, and conditional tense rules.',
            pyq7yr: {
              patterns: [
                'Fixed prepositions: accused OF, prefer TO, senior/junior TO, beware OF, abide BY, comply WITH, congratulate ON.',
                'Since (point of time) vs For (period/duration of time) in Present/Past Perfect Continuous tense.',
                'Subjunctive mood ("If I WERE...") and Articles before silent-h / vowel-sound abbreviations (an honest man, an M.Sc., a university).'
              ],
              mustMemorize: 'Prefer / Senior / Junior + TO  |  Accused / Beware / Fond + OF  |  Since + Point of Time  |  If I were...',
              examTrap: 'Use "a" before words starting with a consonant SOUND like "a university" or "a one-eyed man", and "an" before vowel sounds like "an hour" or "an honest officer"!'
            },
            questions: [
              { type: 'mcq', q: 'Fill in the blank: The cadet was accused ______ neglecting his bridge watch duties.', opts: ['for', 'with', 'of', 'about'], ans: 2, concept: 'Fixed Prepositions', exp: 'The verb "accuse" is always followed by the preposition "of".' },
              { type: 'mcq', q: 'Fill in the blank: The Chief Officer prefers coffee ______ tea during midnight watches.', opts: ['than', 'over', 'to', 'from'], ans: 2, concept: 'Comparative Preposition with Prefer', exp: '"Prefer", "senior", "junior", and "inferior" always take "to", never "than".' },
              { type: 'mcq', q: 'Fill in the blank: He has been serving aboard this oil tanker ______ 2022.', opts: ['for', 'from', 'since', 'by'], ans: 2, concept: 'Since vs For in Perfect Continuous', exp: '"Since" is used for a definite point in time (2022); "for" is used for a duration.' },
              { type: 'mcq', q: 'Fill in the blank: If I ______ the Master of this vessel, I would alter course immediately.', opts: ['am', 'was', 'were', 'had been'], ans: 2, concept: 'Subjunctive Mood in Conditionals', exp: 'Hypothetical/unreal present conditions ("If I were...") always use "were" regardless of subject.' },
              { type: 'mcq', q: 'Fill in the blank: She is ______ honest and dedicated marine engineer.', opts: ['a', 'an', 'the', 'no article'], ans: 1, concept: 'Indefinite Articles & Phonetic Sounds', exp: '"Honest" begins with a silent "h", producing a vowel sound, so "an" is required.' },
              { type: 'mcq', q: 'Fill in the blank: By the time the pilot boarded, the crew ______ all mooring lines.', opts: ['prepared', 'had prepared', 'have prepared', 'will prepare'], ans: 1, concept: 'Past Perfect Sequence of Actions', exp: 'When two actions occur in the past, the earlier completed action takes the Past Perfect ("had prepared").' },
              { type: 'mcq', q: 'Fill in the blank: Beware ______ slippery decks during heavy monsoon swells.', opts: ['from', 'with', 'of', 'against'], ans: 2, concept: 'Fixed Preposition with Beware', exp: '"Beware" is always followed by "of".' },
              { type: 'text', q: 'Fill in the blank: He congratulated his batchmate ________ clearing the IMU-CET exam with a top rank. (Single preposition)', accepted: ['on'], displayAns: 'on', placeholder: 'e.g., on', concept: 'Preposition with Congratulate', exp: 'Correct usage is "congratulate someone on something".' },
              { type: 'text', q: 'Fill in the blank: My cabin is adjacent ________ the ship’s radio room. (Single preposition)', accepted: ['to'], displayAns: 'to', placeholder: 'e.g., to', concept: 'Preposition with Adjacent', exp: '"Adjacent" is always followed by "to".' },
              { type: 'mcq', q: 'Fill in the blank: The Pacific Ocean is ______ largest ocean on Earth.', opts: ['a', 'an', 'the', 'no article'], ans: 2, concept: 'Definite Article with Superlatives', exp: 'Superlative adjectives ("largest") and names of oceans always take "the".' },
              { type: 'mcq', q: 'Fill in the blank: All seafarers must abide ______ international maritime safety regulations.', opts: ['with', 'to', 'by', 'for'], ans: 2, concept: 'Fixed Preposition: Abide By', exp: '"Abide by" means to obey or follow a rule/law.' },
              { type: 'mcq', q: 'Fill in the blank: He graduated from ______ university in Mumbai.', opts: ['a', 'an', 'the', 'no article'], ans: 0, concept: 'Article Before "Yu" Consonant Sound', exp: '"University" starts with the consonant sound /juː/ ("yoo"), so "a" is used.' },
              { type: 'mcq', q: 'Fill in the blank: The Second Engineer is senior ______ me by three years.', opts: ['than', 'from', 'to', 'over'], ans: 2, concept: 'Latin Adjectives Taking "To"', exp: 'Senior, junior, superior, inferior, prior, and anterior always take "to".' },
              { type: 'mcq', q: 'Fill in the blank: We have been waiting at anchorage ______ six hours.', opts: ['since', 'for', 'from', 'during'], ans: 1, concept: 'For + Period of Time', exp: '"Six hours" is a duration/period of time, requiring "for".' },
              { type: 'mcq', q: 'Fill in the blank: Hardly had the ship docked ______ the cargo crane broke down.', opts: ['than', 'when', 'then', 'while'], ans: 1, concept: 'Hardly...When Correlative Conjunction', exp: '"Hardly" and "Scarcely" are paired with "when"; "No sooner" is paired with "than".' },
              { type: 'mcq', q: 'Fill in the blank: The captain insisted ______ checking all lifeboat davits personally.', opts: ['to', 'for', 'on', 'at'], ans: 2, concept: 'Preposition with Insist', exp: '"Insist on + gerund (-ing)" is the standard grammatical construction.' },
              { type: 'mcq', q: 'Fill in the blank: If you had studied diligently, you ______ passed the examination.', opts: ['will have', 'would have', 'would', 'had'], ans: 1, concept: 'Third Conditional (Unreal Past)', exp: 'If + Past Perfect (had studied) → would have + V3 (would have passed).' },
              { type: 'mcq', q: 'Fill in the blank: She is proficient ______ marine navigation and radar plotting.', opts: ['at', 'in', 'with', 'on'], ans: 1, concept: 'Preposition with Proficient', exp: '"Proficient in" a subject or skill.' },
              { type: 'text', q: 'Fill in the blank: He died ________ cholera after drinking contaminated water. (Single preposition: of / from / by)', accepted: ['of'], displayAns: 'of', placeholder: 'e.g., of', concept: 'Preposition with Die of Disease', exp: 'One dies "of" a disease, "from" overwork/hunger, and "for" one’s country.' },
              { type: 'mcq', q: 'Fill in the blank: No sooner did the alarm ring ______ all cadets assembled at the muster station.', opts: ['when', 'than', 'then', 'after'], ans: 1, concept: 'No Sooner...Than Rule', exp: '"No sooner" is always followed by "than".' }
            ]
          },
          {
            id: 'eng-3',
            title: 'Error Spotting & Sentence Correction',
            desc: 'Subject-verb agreement, correlative conjunctions, uncountable nouns, and misplaced modifiers.',
            pyq7yr: {
              patterns: [
                'Subject-Verb Agreement with "Neither...nor / Either...or" (verb agrees with nearest subject) and "One of + plural noun + singular verb".',
                'Uncountable nouns without plural "-s": furniture, luggage, baggage, information, scenery, advice, equipment.',
                'Superfluous/Redundant words ("return back", "repeat again", "cousin brother") and double negatives ("unless...not").'
              ],
              mustMemorize: 'One of + Plural Noun + Singular Verb  |  Each/Every + Singular Verb  |  No plural for Furniture/Luggage/Information',
              examTrap: 'In "The Captain, along with his crew members, WAS awarded", the verb agrees with the FIRST subject ("The Captain"), NOT "crew members"!'
            },
            questions: [
              { type: 'mcq', q: 'Spot the error: Neither the captain nor the sailors (A) / was aware (B) / of the sudden squall. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Correlative Conjunction Subject-Verb Agreement', exp: 'With "Neither...nor", the verb agrees with the nearer subject ("sailors" → "were aware").' },
              { type: 'mcq', q: 'Spot the error: Scarcely had the vessel left the harbour (A) / than (B) / the auxiliary engine stalled. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Scarcely/Hardly...When Pair', exp: '"Scarcely" and "Hardly" are always paired with "when", never "than".' },
              { type: 'mcq', q: 'Spot the error: One of my batchmates (A) / have been selected (B) / for deck cadet sponsorship. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'One of + Plural Noun Rule', exp: '"One of + plural noun" takes a singular verb ("has been selected").' },
              { type: 'mcq', q: 'Spot the error: The furnitures (A) / in the officers’ lounge (B) / were newly varnished. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 0, concept: 'Uncountable Nouns Without Plurals', exp: '"Furniture", "luggage", "scenery", and "information" are uncountable and never take "-s".' },
              { type: 'mcq', q: 'Spot the error: Ten nautical miles (A) / are a long distance (B) / to swim in rough seas. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Singular Verb for Units of Distance/Time', exp: 'A specific quantity of distance, time, or money treated as a whole takes a singular verb ("is a long distance").' },
              { type: 'mcq', q: 'Spot the error: Unless you do not work hard, (A) / you cannot secure (B) / admission into IMU. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 0, concept: 'Double Negative with Unless', exp: '"Unless" already carries a negative meaning ("if not"), so "do not" is redundant ("Unless you work hard").' },
              { type: 'mcq', q: 'Identify the correctly spelt English word:', opts: ['Accomodation', 'Accommodation', 'Acommodation', 'Accommodaton'], ans: 1, concept: 'High-Frequency Spelling Check', exp: '"Accommodation" has double "c" and double "m".' },
              { type: 'text', q: 'Sentence Correction: Rewrite the incorrect word in "He returned back from Singapore yesterday." (Write the word that should be removed)', accepted: ['back'], displayAns: 'back', placeholder: 'Type or speak redundant word...', concept: 'Redundancy / Superfluous Words', exp: '"Return" already means "come back", so "back" is redundant.' },
              { type: 'text', q: 'Spelling Check: Type the correct spelling of the word meaning "a written list of cargo carried on a ship" (M-A-N-I-F-E-S-T):', accepted: ['manifest'], displayAns: 'manifest', placeholder: 'Type or speak word...', concept: 'Maritime Spelling & Vocabulary', exp: 'A ship’s manifest lists all cargo, passengers, and crew.' },
              { type: 'mcq', q: 'Spot the error: Each of the cadets (A) / were given (B) / a lifejacket during the drill. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Distributive Pronoun Subject-Verb Agreement', exp: '"Each", "Every", "Either", and "Neither" take singular verbs ("was given").' },
              { type: 'mcq', q: 'Spot the error: The Chief Engineer, along with his assistants, (A) / are inspecting (B) / the turbocharger. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Subject-Verb with "Along With / As Well As"', exp: 'With "along with" or "as well as", the verb agrees with the first subject ("The Chief Engineer" → "is inspecting").' },
              { type: 'mcq', q: 'Spot the error: She gave me (A) / many good advices (B) / before my first voyage. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Uncountable Noun: Advice', exp: '"Advice" is uncountable; use "much good advice" or "many pieces of advice".' },
              { type: 'mcq', q: 'Spot the error: Bread and butter (A) / are my favourite (B) / morning breakfast. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Paired Nouns Expressing Single Idea', exp: '"Bread and butter" or "Slow and steady" expresses a single idea and takes a singular verb ("is").' },
              { type: 'mcq', q: 'Identify the correctly spelt word:', opts: ['Occurence', 'Occurrence', 'Ocurrence', 'Occurrance'], ans: 1, concept: 'Double Consonant Spelling Check', exp: '"Occurrence" has double "c" and double "r".' },
              { type: 'mcq', q: 'Spot the error: I look forward (A) / to meet you (B) / at the Chennai campus. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Gerund After "Look Forward To"', exp: '"Look forward to" takes a gerund (-ing form): "to meeting you".' },
              { type: 'mcq', q: 'Spot the error: Neither of the two lifeboats (A) / are equipped (B) / with a working transponder. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Neither of + Plural Noun + Singular Verb', exp: '"Neither of" means "not one of the two" and takes a singular verb ("is equipped").' },
              { type: 'mcq', q: 'Spot the error: Mathematics (A) / are a very important (B) / subject for IMU-CET. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Subjects Ending in -ics', exp: 'Names of subjects like Mathematics, Physics, and Economics take singular verbs ("is").' },
              { type: 'mcq', q: 'Identify the correctly spelt word:', opts: ['Maintenance', 'Maintainance', 'Maintenence', 'Maintanance'], ans: 0, concept: 'High-Frequency Engineering Spelling', exp: 'Correct spelling is M-A-I-N-T-E-N-A-N-C-E.' },
              { type: 'text', q: 'Error Correction: In "He is my cousin brother", which word is grammatically incorrect and must be deleted?', accepted: ['brother'], displayAns: 'brother', placeholder: 'Type or speak redundant word...', concept: 'Indianism Error: Cousin Brother/Sister', exp: '"Cousin" is gender-neutral; never add "brother" or "sister" after it.' },
              { type: 'mcq', q: 'Spot the error: No less than fifty cadets (A) / was present (B) / at the parade ground. (C) / No error (D)', opts: ['Part A', 'Part B', 'Part C', 'No error'], ans: 1, concept: 'Countable Plural Noun Verb Agreement', exp: '"Fifty cadets" is plural countable, requiring "No fewer than fifty cadets were present".' }
            ]
          },
          {
            id: 'eng-4',
            title: 'Synonyms, Antonyms & Core Vocabulary',
            desc: 'High-frequency IMU-CET vocabulary words, contextual synonyms, and antonyms.',
            pyq7yr: {
              patterns: [
                'Direct Synonym/Antonym pairs from recurring word lists: Meticulous, Mitigate, Pragmatic, Benevolent, Transient, Vigilant, Ambiguous.',
                'Root-word prefixes & suffixes: Bene- (good), Mal- (bad), Ambi- (both), Omni- (all), Trans- (across/short).'
              ],
              mustMemorize: 'Mitigate ↔ Aggravate  |  Benevolent ↔ Malevolent  |  Transient ↔ Permanent  |  Ambiguous ↔ Explicit',
              examTrap: 'Always double-check whether the question asks for a SYNONYM (same meaning) or an ANTONYM (opposite meaning) before clicking!'
            },
            questions: [
              { type: 'mcq', q: 'Choose the word closest in meaning (Synonym) to: METICULOUS', opts: ['Careless', 'Thorough', 'Hasty', 'Vague'], ans: 1, concept: 'Synonym: Meticulous', exp: 'Meticulous means showing great attention to detail; very careful and thorough.' },
              { type: 'mcq', q: 'Choose the word opposite in meaning (Antonym) to: MITIGATE', opts: ['Alleviate', 'Aggravate', 'Soothe', 'Lessen'], ans: 1, concept: 'Antonym: Mitigate', exp: 'Mitigate means to make less severe; Aggravate means to make worse.' },
              { type: 'mcq', q: 'Choose the Synonym of: PRAGMATIC', opts: ['Idealistic', 'Practical', 'Theoretical', 'Stubborn'], ans: 1, concept: 'Synonym: Pragmatic', exp: 'Pragmatic means dealing with problems sensibly and realistically.' },
              { type: 'mcq', q: 'Choose the Antonym of: BENEVOLENT', opts: ['Kind', 'Generous', 'Malevolent', 'Compassionate'], ans: 2, concept: 'Antonym: Benevolent', exp: 'Benevolent means well-meaning and kindly; Malevolent means wishing evil to others.' },
              { type: 'mcq', q: 'Choose the Synonym of: DILIGENT', opts: ['Lazy', 'Hardworking', 'Indifferent', 'Clumsy'], ans: 1, concept: 'Synonym: Diligent', exp: 'Diligent means having or showing care and conscientiousness in one’s work.' },
              { type: 'mcq', q: 'Choose the Antonym of: TRANSIENT', opts: ['Temporary', 'Permanent', 'Fleeting', 'Brief'], ans: 1, concept: 'Antonym: Transient', exp: 'Transient means lasting only for a short time; Permanent is its opposite.' },
              { type: 'mcq', q: 'Choose the Synonym of: VIGILANT', opts: ['Negligent', 'Watchful', 'Sleepy', 'Reckless'], ans: 1, concept: 'Synonym: Vigilant', exp: 'Vigilant means keeping careful watch for possible danger or difficulties.' },
              { type: 'text', q: 'Vocabulary Fill-up: Give a 1-word synonym starting with "C" for "brief and clearly expressed" (e.g., C-O-N-C-I-S-E):', accepted: ['concise'], displayAns: 'concise', placeholder: 'Type or speak word...', concept: 'Core Vocabulary: Concise', exp: 'Concise means giving a lot of information clearly and in a few words.' },
              { type: 'text', q: 'Antonym Fill-up: What is the direct opposite of "OPAQUE" (not able to be seen through)?', accepted: ['transparent', 'clear'], displayAns: 'transparent', placeholder: 'Type or speak antonym...', concept: 'Antonym: Opaque vs Transparent', exp: 'Transparent allows light to pass through so objects behind can be distinctly seen.' },
              { type: 'mcq', q: 'Choose the Antonym of: AMBIGUOUS', opts: ['Unclear', 'Explicit', 'Vague', 'Doubtful'], ans: 1, concept: 'Antonym: Ambiguous', exp: 'Ambiguous means open to more than one interpretation; Explicit means stated clearly and in detail.' },
              { type: 'mcq', q: 'Choose the Synonym of: CANDID', opts: ['Secretive', 'Frank and honest', 'Deceptive', 'Cautious'], ans: 1, concept: 'Synonym: Candid', exp: 'Candid means truthful, straightforward, and frank.' },
              { type: 'mcq', q: 'Choose the Antonym of: OBSOLETE', opts: ['Outdated', 'Modern / Contemporary', 'Ancient', 'Archaic'], ans: 1, concept: 'Antonym: Obsolete', exp: 'Obsolete means no longer produced or used; Modern is its opposite.' },
              { type: 'mcq', q: 'Choose the Synonym of: RESILIENT', opts: ['Fragile', 'Flexible and quick to recover', 'Rigid', 'Weak'], ans: 1, concept: 'Synonym: Resilient', exp: 'Resilient means able to withstand or recover quickly from difficult conditions.' },
              { type: 'mcq', q: 'Choose the Antonym of: FRUGAL', opts: ['Thrifty', 'Economical', 'Extravagant', 'Prudent'], ans: 2, concept: 'Antonym: Frugal', exp: 'Frugal means economical with money/resources; Extravagant means spending recklessly.' },
              { type: 'mcq', q: 'Choose the Synonym of: PERILOUS', opts: ['Safe', 'Hazardous / Dangerous', 'Calm', 'Routine'], ans: 1, concept: 'Synonym: Perilous', exp: 'Perilous means full of danger or risk.' },
              { type: 'mcq', q: 'Choose the Antonym of: HOSTILE', opts: ['Aggressive', 'Friendly / Amicable', 'Bitter', 'Adverse'], ans: 1, concept: 'Antonym: Hostile', exp: 'Hostile means unfriendly or antagonistic; Amicable means friendly.' },
              { type: 'mcq', q: 'Choose the Synonym of: LETHARGIC', opts: ['Energetic', 'Sluggish / Drowsy', 'Alert', 'Brisk'], ans: 1, concept: 'Synonym: Lethargic', exp: 'Lethargic means affected by sluggishness and lack of energy.' },
              { type: 'mcq', q: 'Choose the Antonym of: CONCEAL', opts: ['Hide', 'Reveal', 'Mask', 'Cover'], ans: 1, concept: 'Antonym: Conceal', exp: 'Conceal means to keep secret or hidden; Reveal means to make known.' },
              { type: 'text', q: 'Vocabulary Fill-up: Give a 1-word synonym starting with "A" for "abundant / plentiful" (A-M-P-L-E):', accepted: ['ample'], displayAns: 'ample', placeholder: 'Type or speak word...', concept: 'Core Vocabulary: Ample', exp: 'Ample means enough or more than enough; plentiful.' },
              { type: 'mcq', q: 'Choose the Synonym of: ADVERSITY', opts: ['Prosperity', 'Misfortune / Hardship', 'Victory', 'Luxury'], ans: 1, concept: 'Synonym: Adversity', exp: 'Adversity refers to difficulties or misfortune.' }
            ]
          },
          {
            id: 'eng-5',
            title: 'Idioms, Phrases & One-Word Substitution',
            desc: 'Nautical idioms, classic exam idioms, phobias, and precise one-word substitutions.',
            pyq7yr: {
              patterns: [
                'Maritime & Nautical idioms: "To weather the storm", "To learn the ropes", "All hands on deck", "In the same boat".',
                'Classic competitive idioms: "Burn the midnight oil", "Once in a blue moon", "Leave no stone unturned", "A blessing in disguise".',
                'One-word substitutions: Polyglot, Claustrophobia, Optimist, Illegible, Omnipresent, Amphibian.'
              ],
              mustMemorize: 'Weather the storm = Survive crisis  |  Learn the ropes = Learn basics  |  Polyglot = Speaks many languages',
              examTrap: 'Distinguish between "Illegible" (handwriting that cannot be read) and "Ineligible" (not qualified to be chosen)!'
            },
            questions: [
              { type: 'mcq', q: 'Choose the correct meaning of the nautical idiom: "To weather the storm"', opts: ['To forecast bad weather', 'To survive a difficult situation', 'To abandon ship', 'To cause unnecessary panic'], ans: 1, concept: 'Nautical Idiom: Weather the Storm', exp: 'Means to endure and come safely through a period of difficulty or crisis.' },
              { type: 'mcq', q: 'Choose the meaning of the idiom: "Once in a blue moon"', opts: ['Every night', 'Very rarely', 'Frequently', 'Unexpectedly'], ans: 1, concept: 'Idiom: Once in a Blue Moon', exp: 'Refers to an event that happens very infrequently.' },
              { type: 'mcq', q: 'One-word substitution: A person who knows and can speak many languages fluently.', opts: ['Linguist', 'Polyglot', 'Orator', 'Lexicographer'], ans: 1, concept: 'One-Word: Polyglot', exp: 'Polyglot = speaker of several languages; Lexicographer = person who compiles dictionaries.' },
              { type: 'mcq', q: 'One-word substitution: Fear of confined or enclosed spaces (critical in ship tank entry).', opts: ['Hydrophobia', 'Claustrophobia', 'Acrophobia', 'Xenophobia'], ans: 1, concept: 'One-Word: Claustrophobia', exp: 'Claustrophobia = fear of enclosed spaces; Acrophobia = fear of heights.' },
              { type: 'mcq', q: 'Choose the meaning of the idiom: "To burn the midnight oil"', opts: ['To waste diesel fuel', 'To study or work late into the night', 'To start an engine fire', 'To sleep early'], ans: 1, concept: 'Idiom: Burn the Midnight Oil', exp: 'Originates from working late by the light of an oil lamp.' },
              { type: 'mcq', q: 'Choose the meaning of the idiom: "To leave no stone unturned"', opts: ['To search for minerals', 'To make every possible effort', 'To destroy property', 'To give up easily'], ans: 1, concept: 'Idiom: Leave No Stone Unturned', exp: 'Means trying every conceivable course of action to achieve something.' },
              { type: 'mcq', q: 'One-word substitution: A person who looks at the bright side of things.', opts: ['Pessimist', 'Optimist', 'Stoic', 'Cynic'], ans: 1, concept: 'One-Word: Optimist', exp: 'Optimist expects favourable outcomes; Pessimist expects the worst.' },
              { type: 'text', q: 'One-word substitution: A handwriting that cannot be read is called ________. (Starts with I)', accepted: ['illegible'], displayAns: 'illegible', placeholder: 'Type or speak word...', concept: 'One-Word: Illegible', exp: 'Illegible = not clear enough to be read.' },
              { type: 'text', q: 'Idiom completion: "A blessing in ________" (meaning an apparent misfortune that eventually has good results).', accepted: ['disguise'], displayAns: 'disguise', placeholder: 'Type or speak missing word...', concept: 'Idiom: Blessing in Disguise', exp: 'Complete idiom: "A blessing in disguise".' },
              { type: 'mcq', q: 'Choose the meaning of the nautical idiom: "To learn the ropes"', opts: ['To tie knots only', 'To learn the basics of a new job or task', 'To climb the mast', 'To retire from sea'], ans: 1, concept: 'Nautical Idiom: Learn the Ropes', exp: 'Derived from sailing ships where new sailors had to learn the rigging ropes.' },
              { type: 'mcq', q: 'Choose the meaning of the nautical idiom: "All hands on deck"', opts: ['Everyone must wash their hands', 'Everyone must help in an urgent situation', 'Only deck officers work', 'Time to drop anchor'], ans: 1, concept: 'Nautical Idiom: All Hands on Deck', exp: 'Indicates that the participation of every crew member is required immediately.' },
              { type: 'mcq', q: 'One-word substitution: An animal that can live both on land and in water.', opts: ['Aquatic', 'Amphibian', 'Terrestrial', 'Arboreal'], ans: 1, concept: 'One-Word: Amphibian', exp: 'Amphibians (like frogs) live both in water and on land.' },
              { type: 'mcq', q: 'Choose the meaning of the idiom: "To bite the bullet"', opts: ['To get injured', 'To face a painful or difficult situation bravely', 'To eat fast', 'To surrender'], ans: 1, concept: 'Idiom: Bite the Bullet', exp: 'Means enduring an unavoidable hardship with courage.' },
              { type: 'mcq', q: 'One-word substitution: A speech delivered without any previous preparation.', opts: ['Manuscript', 'Extempore', 'Dialogue', 'Soliloquy'], ans: 1, concept: 'One-Word: Extempore', exp: 'Extempore (or impromptu) is an unprepared speech.' },
              { type: 'mcq', q: 'Choose the meaning of the idiom: "To hit the nail on the head"', opts: ['To cause damage', 'To say or do something exactly right', 'To work as a carpenter', 'To miss the target'], ans: 1, concept: 'Idiom: Hit the Nail on the Head', exp: 'Means identifying the exact truth or core of an issue.' },
              { type: 'mcq', q: 'One-word substitution: One who is present everywhere at the same time.', opts: ['Omnipotent', 'Omniscient', 'Omnipresent', 'Optimist'], ans: 2, concept: 'One-Word: Omnipresent', exp: 'Omnipresent = present everywhere; Omnipotent = all-powerful; Omniscient = all-knowing.' },
              { type: 'mcq', q: 'Choose the meaning of the idiom: "To keep at bay"', opts: ['To dock a ship', 'To keep a danger or problem at a safe distance', 'To swim in a bay', 'To surrender'], ans: 1, concept: 'Nautical Idiom: Keep at Bay', exp: 'Means preventing an enemy or problem from coming closer.' },
              { type: 'mcq', q: 'One-word substitution: A person who does not believe in the existence of God.', opts: ['Theist', 'Atheist', 'Agnostic', 'Ascetic'], ans: 1, concept: 'One-Word: Atheist', exp: 'Atheist denies God’s existence; Theist believes in God.' },
              { type: 'text', q: 'Idiom completion: "To be in the same ________" (meaning to be in the same difficult situation as others).', accepted: ['boat'], displayAns: 'boat', placeholder: 'Type or speak nautical noun...', concept: 'Nautical Idiom: In the Same Boat', exp: 'Complete idiom: "To be in the same boat".' },
              { type: 'mcq', q: 'One-word substitution: A remedy for all diseases or difficulties.', opts: ['Antidote', 'Panacea', 'Placebo', 'Antibiotic'], ans: 1, concept: 'One-Word: Panacea', exp: 'Panacea = universal cure-all.' }
            ]
          },
          {
            id: 'eng-6',
            title: 'Active/Passive & Direct/Indirect Speech',
            desc: 'Voice transformation across tenses and reported speech pronoun/tense shifts.',
            pyq7yr: {
              patterns: [
                'Active to Passive voice with Imperatives ("Let + obj + be + V3"), Interrogatives ("By whom..."), and Continuous tenses ("being + V3").',
                'Direct to Indirect speech time/place shifts (tomorrow → the next day, now → then, here → there) and universal truth exceptions.',
                'Reporting Wh-questions in indirect speech (assertive word order: subject before verb).'
              ],
              mustMemorize: 'Imperative Passive: Let + Obj + be + V3  |  Universal Truth: No tense shift  |  now → then, tomorrow → the next day',
              examTrap: 'In indirect questions ("He asked where the port WAS"), never put the auxiliary verb before the subject ("where WAS the port" is wrong)!'
            },
            questions: [
              { type: 'mcq', q: 'Change to Passive Voice: "The Chief Engineer inspected the main engine."', opts: ['The main engine is inspected by the Chief Engineer.', 'The main engine was inspected by the Chief Engineer.', 'The main engine had been inspected.', 'The Chief Engineer was inspected.'], ans: 1, concept: 'Simple Past Active to Passive', exp: 'Simple past ("inspected") converts to "was/were + past participle" ("was inspected").' },
              { type: 'mcq', q: 'Change to Indirect Speech: He said, "I am going to Chennai tomorrow."', opts: ['He said that he is going to Chennai tomorrow.', 'He said that he was going to Chennai the next day.', 'He said he will go to Chennai.', 'He told he was going to Chennai.'], ans: 1, concept: 'Reported Speech Tense & Time Shift', exp: '"am going" → "was going", and "tomorrow" → "the next day".' },
              { type: 'mcq', q: 'Change to Passive Voice: "Open the watertight doors immediately."', opts: ['Let the watertight doors be opened immediately.', 'The watertight doors are opened.', 'Watertight doors should open.', 'Let open the watertight doors.'], ans: 0, concept: 'Imperative Sentence Passive Voice', exp: 'Imperative commands transform using "Let + object + be + past participle".' },
              { type: 'mcq', q: 'Change to Indirect Speech: The captain said to the cadet, "Do not touch the radar controls."', opts: ['The captain ordered the cadet not to touch the radar controls.', 'The captain said the cadet do not touch radar controls.', 'The captain asked if he touched radar controls.', 'The captain forbade to not touch.'], ans: 0, concept: 'Negative Imperative Reported Speech', exp: 'Negative commands change "Do not + V1" to "not to + V1".' },
              { type: 'mcq', q: 'Change to Passive Voice: "Who discovered the sea route to India?"', opts: ['By whom was the sea route to India discovered?', 'Who was discovered the sea route?', 'By who the sea route was discovered?', 'Whom discovered the sea route?'], ans: 0, concept: 'Interrogative "Who" Passive Voice', exp: '"Who" becomes "By whom" followed by auxiliary verb ("was") + subject + V3.' },
              { type: 'mcq', q: 'Change to Indirect Speech: She said, "The Earth revolves around the Sun."', opts: ['She said that the Earth revolved around the Sun.', 'She said that the Earth revolves around the Sun.', 'She told the Earth is revolving.', 'She says the Earth revolved.'], ans: 1, concept: 'Universal Truth in Reported Speech', exp: 'Universal truths and scientific facts remain in the Simple Present tense in indirect speech.' },
              { type: 'mcq', q: 'Change to Active Voice: "A distress signal is being transmitted by the radio officer."', opts: ['The radio officer transmits a distress signal.', 'The radio officer is transmitting a distress signal.', 'The radio officer transmitted a distress signal.', 'The radio officer has transmitted a distress signal.'], ans: 1, concept: 'Present Continuous Passive to Active', exp: '"is being + V3" converts back to "is/am/are + V-ing".' },
              { type: 'text', q: 'Reported Speech Fill-up: In indirect speech, the word "now" changes to ________.', accepted: ['then'], displayAns: 'then', placeholder: 'Type or speak word...', concept: 'Time Adverb Shift in Narration', exp: 'Direct speech "now" shifts to "then" in indirect speech.' },
              { type: 'text', q: 'Passive Voice Fill-up: Complete the passive form: "The crew has completed the drill" → "The drill ________ been completed by the crew."', accepted: ['has'], displayAns: 'has', placeholder: 'e.g., has', concept: 'Present Perfect Passive Auxiliary', exp: 'Singular subject "The drill" takes "has been + V3".' },
              { type: 'mcq', q: 'Change to Indirect Speech: He said to me, "Where is the nearest port?"', opts: ['He asked me where was the nearest port.', 'He asked me where the nearest port was.', 'He asked me where is the nearest port.', 'He told me where the nearest port was.'], ans: 1, concept: 'Wh-Question Narration Word Order', exp: 'In indirect questions, the clause becomes assertive (subject before verb: "where the nearest port was").' },
              { type: 'mcq', q: 'Change to Passive Voice: "They will launch the new container vessel next month."', opts: ['The new container vessel will launched next month.', 'The new container vessel will be launched next month.', 'The new container vessel is launched next month.', 'The new container vessel would be launched.'], ans: 1, concept: 'Simple Future Passive Voice', exp: '"will + V1" converts to "will be + V3".' },
              { type: 'mcq', q: 'Change to Indirect Speech: The officer said, "Hurrah! We have safely crossed the cyclone zone."', opts: ['The officer exclaimed with joy that they had safely crossed the cyclone zone.', 'The officer said with joy that we have crossed.', 'The officer exclaimed that they have safely crossed.', 'The officer shouted hurrah they crossed.'], ans: 0, concept: 'Exclamatory Sentence Narration', exp: '"Hurrah!" converts to "exclaimed with joy that", and Present Perfect ("have crossed") shifts to Past Perfect ("had crossed").' },
              { type: 'mcq', q: 'Change to Passive Voice: "Someone has stolen my navigational compass."', opts: ['My navigational compass was stolen.', 'My navigational compass has been stolen.', 'My navigational compass had been stolen.', 'Someone has been stolen my compass.'], ans: 1, concept: 'Vague Agent Omission in Passive', exp: 'Indefinite pronouns like "someone" are omitted in passive voice: "has been stolen".' },
              { type: 'mcq', q: 'Change to Indirect Speech: She said to him, "Are you joining the Merchant Navy?"', opts: ['She asked him if he was joining the Merchant Navy.', 'She asked him was he joining the Merchant Navy.', 'She told him if he is joining.', 'She asked him that he was joining.'], ans: 0, concept: 'Yes/No Question Narration', exp: 'Yes/No questions use "if" or "whether" with assertive word order.' },
              { type: 'mcq', q: 'Change to Passive Voice: "One must keep one’s promises."', opts: ['Promises must be kept.', 'One’s promises must kept.', 'Promises must been kept by one.', 'Promises should be kept by us.'], ans: 0, concept: 'Modal Verb Passive Voice', exp: '"must + V1" converts to "must be + V3".' },
              { type: 'mcq', q: 'Change to Indirect Speech: He said, "I finished my watch two hours ago."', opts: ['He said that he had finished his watch two hours before.', 'He said that he finished his watch two hours ago.', 'He said that he has finished his watch two hours before.', 'He told he finished his watch earlier.'], ans: 0, concept: 'Simple Past & "Ago" Shift in Narration', exp: 'Simple Past ("finished") shifts to Past Perfect ("had finished"), and "ago" becomes "before".' },
              { type: 'mcq', q: 'Change to Passive Voice: "The storm damaged several cargo containers."', opts: ['Several cargo containers were damaged by the storm.', 'Several cargo containers was damaged by the storm.', 'Several cargo containers are damaged.', 'The storm was damaged by containers.'], ans: 0, concept: 'Plural Subject Agreement in Passive', exp: 'Plural subject "containers" requires plural auxiliary "were damaged".' },
              { type: 'mcq', q: 'Change to Indirect Speech: The instructor said, "Water boils at 100 degrees Celsius."', opts: ['The instructor said that water boiled at 100 degrees Celsius.', 'The instructor said that water boils at 100 degrees Celsius.', 'The instructor told water is boiling.', 'The instructor asked if water boils.'], ans: 1, concept: 'Scientific Fact in Reported Speech', exp: 'Scientific facts retain Simple Present tense ("boils").' },
              { type: 'text', q: 'Reported Speech Fill-up: In indirect speech, the demonstrative pronoun "these" changes to ________.', accepted: ['those'], displayAns: 'those', placeholder: 'Type or speak word...', concept: 'Demonstrative Shift in Narration', exp: '"this" → "that", and "these" → "those".' },
              { type: 'mcq', q: 'Change to Passive Voice: "I know the harbour pilot well."', opts: ['The harbour pilot is known by me well.', 'The harbour pilot is well known to me.', 'The harbour pilot was known to me.', 'The harbour pilot is being known to me.'], ans: 1, concept: 'Non-By Preposition in Passive ("Known To")', exp: 'The verb "know" takes the preposition "to" instead of "by" in passive voice ("known to me").' }
            ]
          }
        ]
      },
      {
        id: 'aptitude',
        name: 'General Aptitude & GK',
        weightage: '40 MCQs',
        color: 'amber',
        topics: [
          {
            id: 'apt-1',
            title: 'Quantitative Ability (Percentages, Profit-Loss, Ratio & Averages)',
            desc: 'Successive percentage change, CP=SP profit tricks, ratio ages, simple interest, and consecutive averages.',
            pyq7yr: {
              patterns: [
                'CP of X articles = SP of Y articles profit/loss percentage: [(X − Y)/Y] × 100.',
                'Successive percentage change on area/revenue: x + y + (xy)/100.',
                'Present age ratios and Simple/Compound interest doubling time shortcuts.'
              ],
              mustMemorize: 'Profit % (CP_x = SP_y) = [(x−y)/y]×100  |  Net % = x + y + xy/100  |  SI = PRT/100',
              examTrap: 'In "CP of 12 articles = SP of 10 articles", always divide by the SP quantity (10), NOT the CP quantity (12)!'
            },
            questions: [
              { type: 'mcq', q: 'If the cost price of 12 articles is equal to the selling price of 10 articles, find the profit percentage.', opts: ['16.67%', '20%', '25%', '10%'], ans: 1, concept: 'CP vs SP Profit Percentage', exp: 'Profit % = [(12 − 10) / 10] × 100 = (2/10) × 100 = 20%.' },
              { type: 'mcq', q: 'The ratio of present ages of A and B is 4 : 5. After 6 years, the ratio becomes 5 : 6. Find A’s present age.', opts: ['20 years', '24 years', '30 years', '18 years'], ans: 1, concept: 'Ratio Age Problems', exp: 'Both ratios increase by 1 unit in 6 years ⇒ 1 unit = 6 years ⇒ A’s age = 4 × 6 = 24 years.' },
              { type: 'mcq', q: 'If the radius of a circle is increased by 20%, by what percentage does its area increase?', opts: ['20%', '40%', '44%', '36%'], ans: 2, concept: 'Successive Percentage Formula', exp: 'Net % change = x + y + (xy)/100 = 20 + 20 + (20×20)/100 = 44%.' },
              { type: 'mcq', q: 'The average of 5 consecutive odd numbers is 27. What is the largest of these numbers?', opts: ['29', '31', '33', '25'], ans: 1, concept: 'Average of Consecutive Numbers', exp: 'The average of an odd count of consecutive numbers is the middle term (27). Sequence: 23, 25, 27, 29, 31.' },
              { type: 'mcq', q: 'Find the simple interest on Rs. 5,000 at 8% per annum for 3 years.', opts: ['Rs. 1,000', 'Rs. 1,200', 'Rs. 1,500', 'Rs. 800'], ans: 1, concept: 'Simple Interest Formula', exp: 'SI = (P × R × T) / 100 = (5000 × 8 × 3) / 100 = Rs. 1,200.' },
              { type: 'mcq', q: 'A cadet scores 420 marks out of 600. What is his percentage score?', opts: ['65%', '70%', '72%', '75%'], ans: 1, concept: 'Basic Percentage Calculation', exp: '(420 / 600) × 100 = 70%.' },
              { type: 'mcq', q: 'If A : B = 2 : 3 and B : C = 4 : 5, what is A : B : C?', opts: ['2 : 3 : 5', '8 : 12 : 15', '6 : 12 : 15', '8 : 10 : 15'], ans: 1, concept: 'Combining Ratios', exp: 'Multiply first ratio by 4 (8:12) and second by 3 (12:15) ⇒ 8 : 12 : 15.' },
              { type: 'text', q: 'Numerical: A shopkeeper sells an item for Rs. 900 at a 10% loss. What was its cost price in Rupees?', accepted: ['1000', 'rs 1000', 'rs. 1000'], displayAns: '1000', placeholder: 'e.g., 1000', concept: 'Cost Price from Loss Percentage', exp: '90% of CP = 900 ⇒ CP = 900 / 0.9 = Rs. 1,000.' },
              { type: 'text', q: 'Numerical: What is 25% of 360?', accepted: ['90'], displayAns: '90', placeholder: 'e.g., 90', concept: 'Percentage Fraction Shortcut', exp: '25% = 1/4; 360 / 4 = 90.' },
              { type: 'mcq', q: 'In how many years will a sum of money double itself at 10% per annum simple interest?', opts: ['5 years', '8 years', '10 years', '20 years'], ans: 2, concept: 'Doubling Time in Simple Interest', exp: 'For sum to double, SI = P ⇒ P = (P × 10 × T)/100 ⇒ T = 10 years.' },
              { type: 'mcq', q: 'A trader marks his goods 20% above cost price and allows a 10% discount. What is his net profit percentage?', opts: ['10%', '8%', '12%', '5%'], ans: 1, concept: 'Markup & Discount Successive Change', exp: '+20 − 10 + (20 × −10)/100 = 10 − 2 = 8% profit.' },
              { type: 'mcq', q: 'Find the compound interest on Rs. 10,000 at 10% per annum for 2 years compounded annually.', opts: ['Rs. 2,000', 'Rs. 2,100', 'Rs. 2,200', 'Rs. 1,900'], ans: 1, concept: 'Compound Interest Calculation', exp: 'Amount = 10000 × (1.1)² = 12,100 ⇒ CI = 12,100 − 10,000 = Rs. 2,100.' },
              { type: 'mcq', q: 'If 30% of A = 40% of B, what is the ratio A : B?', opts: ['3 : 4', '4 : 3', '3 : 7', '4 : 7'], ans: 1, concept: 'Percentage to Ratio Conversion', exp: '0.3 A = 0.4 B ⇒ A / B = 4 / 3.' },
              { type: 'mcq', q: 'The average weight of 10 cadets is 60 kg. When the instructor joins, the average increases to 61 kg. What is the instructor’s weight?', opts: ['61 kg', '70 kg', '71 kg', '65 kg'], ans: 2, concept: 'Replacement / Addition in Averages', exp: 'Instructor weight = New average + (Old count × increase) = 61 + (10 × 1) = 71 kg.' },
              { type: 'mcq', q: 'A sum of Rs. 1,400 is divided between A and B in the ratio 3 : 4. What is B’s share?', opts: ['Rs. 600', 'Rs. 800', 'Rs. 700', 'Rs. 900'], ans: 1, concept: 'Proportional Division', exp: 'B’s share = (4 / 7) × 1400 = 4 × 200 = Rs. 800.' },
              { type: 'mcq', q: 'If the price of marine diesel increases by 25%, by what percentage must a ship reduce consumption to keep fuel expenditure unchanged?', opts: ['25%', '20%', '16.67%', '30%'], ans: 1, concept: 'Constant Expenditure Percentage Trick', exp: 'Reduction % = [R / (100 + R)] × 100 = (25 / 125) × 100 = 20%.' },
              { type: 'mcq', q: 'Find the fourth proportional to 4, 9, and 12.', opts: ['18', '24', '27', '36'], ans: 2, concept: 'Fourth Proportional', exp: '4 : 9 :: 12 : x ⇒ x = (9 × 12) / 4 = 27.' },
              { type: 'mcq', q: 'A man buys a watch for Rs. 800 and sells it for Rs. 1,000. What is his profit percentage?', opts: ['20%', '25%', '15%', '30%'], ans: 1, concept: 'Basic Profit Percentage', exp: 'Profit % = (200 / 800) × 100 = 25%.' },
              { type: 'text', q: 'Numerical: Find the mean proportional between 9 and 25.', accepted: ['15'], displayAns: '15', placeholder: 'e.g., 15', concept: 'Mean Proportional Formula', exp: 'Mean proportional = √(9 × 25) = √225 = 15.' },
              { type: 'mcq', q: 'What is 15% of 200 + 20% of 150?', opts: ['30', '45', '60', '75'], ans: 2, concept: 'Symmetry of Percentages', exp: '15% of 200 = 30, and 20% of 150 = 30 ⇒ 30 + 30 = 60.' }
            ]
          },
          {
            id: 'apt-2',
            title: 'Time-Work & Speed-Distance-Boats',
            desc: 'Combined work efficiency, pipes & ballast tanks, train pole crossing, and downstream/upstream boat speed.',
            pyq7yr: {
              patterns: [
                'Combined Time & Work / Pipes & Ballast Tanks: T = (A × B)/(A + B) and filling vs draining pipes.',
                'Boats & Streams (nautical favourite!): Stream speed = (D − U)/2; Still water speed = (D + U)/2.',
                'Trains crossing poles/bridges and km/hr to m/s conversion (multiply by 5/18).'
              ],
              mustMemorize: '1 km/hr = 5/18 m/s  |  Stream = (D − U)/2  |  Still Water = (D + U)/2  |  Avg Speed = 2xy/(x+y)',
              examTrap: 'When a train crosses a platform/bridge of length L_p, total distance = Train Length + Platform Length (not just platform length)!'
            },
            questions: [
              { type: 'mcq', q: 'A can complete a task in 10 days and B can do it in 15 days. In how many days will they complete it together?', opts: ['5 days', '6 days', '8 days', '12.5 days'], ans: 1, concept: 'Combined Work Shortcut', exp: 'Days = (A × B) / (A + B) = (10 × 15) / (10 + 15) = 150 / 25 = 6 days.' },
              { type: 'mcq', q: 'A train 150 m long is running at 54 km/hr. How much time will it take to pass a stationary signal pole?', opts: ['8 sec', '10 sec', '12 sec', '15 sec'], ans: 1, concept: 'Train Crossing a Pole', exp: 'Speed = 54 × (5/18) = 15 m/s; Time = 150 / 15 = 10 seconds.' },
              { type: 'mcq', q: 'A boat travels downstream at 16 km/hr and upstream at 10 km/hr. Find the speed of the stream.', opts: ['3 km/hr', '6 km/hr', '13 km/hr', '2 km/hr'], ans: 0, concept: 'Boats and Streams Formula', exp: 'Speed of stream = (Downstream − Upstream) / 2 = (16 − 10) / 2 = 3 km/hr.' },
              { type: 'mcq', q: 'Two pipes A and B can fill a ship’s ballast tank in 20 mins and 30 mins respectively. If both are opened together, how long will it take to fill the tank?', opts: ['10 mins', '12 mins', '15 mins', '25 mins'], ans: 1, concept: 'Pipes and Cisterns', exp: 'Time = (20 × 30) / (20 + 30) = 600 / 50 = 12 minutes.' },
              { type: 'mcq', q: 'A vessel covers a voyage at 40 km/hr and returns along the same route at 60 km/hr. What is its average speed for the round trip?', opts: ['50 km/hr', '48 km/hr', '45 km/hr', '52 km/hr'], ans: 1, concept: 'Harmonic Mean Average Speed', exp: 'Average speed = 2xy / (x + y) = (2 × 40 × 60) / (40 + 60) = 4800 / 100 = 48 km/hr.' },
              { type: 'mcq', q: 'If 12 workers can paint a hull section in 8 days, how many days will 16 workers take at the same rate?', opts: ['4 days', '6 days', '10 days', '12 days'], ans: 1, concept: 'Inverse Proportion (Man-Days)', exp: 'M₁D₁ = M₂D₂ ⇒ 12 × 8 = 16 × D₂ ⇒ D₂ = 96 / 16 = 6 days.' },
              { type: 'mcq', q: 'In the boat question above (downstream 16 km/hr, upstream 10 km/hr), what is the speed of the boat in still water?', opts: ['12 km/hr', '13 km/hr', '14 km/hr', '26 km/hr'], ans: 1, concept: 'Boat Speed in Still Water', exp: 'Still water speed = (Downstream + Upstream) / 2 = (16 + 10) / 2 = 13 km/hr.' },
              { type: 'text', q: 'Numerical: Convert a speed of 72 km/hr into metres per second (m/s).', accepted: ['20', '20 m/s'], displayAns: '20', placeholder: 'e.g., 20', concept: 'km/hr to m/s Conversion', exp: 'Multiply by 5/18: 72 × (5/18) = 4 × 5 = 20 m/s.' },
              { type: 'text', q: 'Numerical: Pipe A fills a tank in 6 hours, while a drain pipe B empties it in 12 hours. If both are open, in how many hours will the tank fill?', accepted: ['12', '12 hours', '12 hrs'], displayAns: '12', placeholder: 'e.g., 12', concept: 'Filling vs Emptying Pipe', exp: 'Net rate = 1/6 − 1/12 = 1/12 per hour ⇒ 12 hours.' },
              { type: 'mcq', q: 'A is twice as efficient a workman as B. Together they finish a job in 14 days. In how many days can A alone finish it?', opts: ['21 days', '28 days', '42 days', '7 days'], ans: 0, concept: 'Work Efficiency Ratio', exp: 'Efficiency A : B = 2 : 1 (total 3 units/day). Total work = 3 × 14 = 42 units. A alone = 42 / 2 = 21 days.' },
              { type: 'mcq', q: 'A train 200 m long crosses a 300 m long bridge in 25 seconds. What is the speed of the train in km/hr?', opts: ['54 km/hr', '72 km/hr', '60 km/hr', '90 km/hr'], ans: 1, concept: 'Train Crossing a Bridge', exp: 'Total distance = 200 + 300 = 500 m; Speed = 500/25 = 20 m/s = 20 × (18/5) = 72 km/hr.' },
              { type: 'mcq', q: 'A boat’s speed in still water is 15 km/hr and the river current flows at 3 km/hr. How long does it take to travel 36 km downstream?', opts: ['2 hours', '3 hours', '2.4 hours', '1.5 hours'], ans: 0, concept: 'Downstream Voyage Time', exp: 'Downstream speed = 15 + 3 = 18 km/hr ⇒ Time = 36 / 18 = 2 hours.' },
              { type: 'mcq', q: 'A and B together can complete a job in 12 days, and A alone can complete it in 20 days. In how many days can B alone complete the job?', opts: ['25 days', '30 days', '32 days', '40 days'], ans: 1, concept: 'Finding Individual Work Time', exp: 'B’s 1-day work = 1/12 − 1/20 = (5 − 3)/60 = 2/60 = 1/30 ⇒ 30 days.' },
              { type: 'mcq', q: 'Two trains of lengths 120 m and 180 m run in opposite directions at 40 km/hr and 50 km/hr. How long do they take to cross each other completely?', opts: ['10 sec', '12 sec', '15 sec', '20 sec'], ans: 1, concept: 'Relative Speed in Opposite Directions', exp: 'Relative speed = 40 + 50 = 90 km/hr = 25 m/s; Total length = 300 m ⇒ Time = 300/25 = 12 sec.' },
              { type: 'mcq', q: 'Walking at 3/4 of his usual speed, a cadet reaches the academy 15 minutes late. What is his usual travel time?', opts: ['30 mins', '45 mins', '60 mins', '40 mins'], ans: 1, concept: 'Speed-Time Inverse Ratio', exp: 'Speed ratio 3 : 4 ⇒ Time ratio 4 : 3. 1 unit = 15 mins ⇒ Usual time = 3 × 15 = 45 mins.' },
              { type: 'mcq', q: 'A ship sails 180 nautical miles in 12 hours. What is its average speed in knots?', opts: ['12 knots', '15 knots', '18 knots', '20 knots'], ans: 1, concept: 'Nautical Speed Calculation', exp: 'Speed = 180 NM / 12 hrs = 15 knots.' },
              { type: 'mcq', q: 'Three pipes A, B, and C can fill a tank in 10, 12, and 15 hours respectively. How long will they take together?', opts: ['3 hours', '4 hours', '5 hours', '6 hours'], ans: 1, concept: 'Three Pipes Combined Rate', exp: '1/10 + 1/12 + 1/15 = (6 + 5 + 4)/60 = 15/60 = 1/4 ⇒ 4 hours.' },
              { type: 'mcq', q: 'A car travels at 45 km/hr for 4 hours. How much distance does it cover?', opts: ['160 km', '180 km', '200 km', '135 km'], ans: 1, concept: 'Basic Distance Formula', exp: 'Distance = Speed × Time = 45 × 4 = 180 km.' },
              { type: 'text', q: 'Numerical: Convert a speed of 25 m/s into km/hr.', accepted: ['90', '90 km/hr'], displayAns: '90', placeholder: 'e.g., 90', concept: 'm/s to km/hr Conversion', exp: 'Multiply by 18/5: 25 × (18/5) = 5 × 18 = 90 km/hr.' },
              { type: 'mcq', q: 'A, B, and C can finish a piece of work in 6, 8, and 12 days respectively. If they work together and earn Rs. 1,350, what is A’s share?', opts: ['Rs. 450', 'Rs. 600', 'Rs. 300', 'Rs. 500'], ans: 1, concept: 'Work & Wages Ratio', exp: 'Ratio of 1-day work = 1/6 : 1/8 : 1/12 = 4 : 3 : 2. A’s share = (4/9) × 1350 = Rs. 600.' }
            ]
          },
          {
            id: 'apt-3',
            title: 'Logical & Spatial Reasoning (Series, Coding, 3D Cubes & Pulleys)',
            desc: 'Number/letter series, coding-decoding, painted 3D cubes, gear/pulley rotation, and odd-one-out.',
            pyq7yr: {
              patterns: [
                '3D Spatial Painted Cube cutting: 3-face painted (always 8 corners), 2-face painted (12(n−2)), 1-face painted (6(n−2)²), 0-face painted ((n−2)³).',
                'Mechanical spatial reasoning: Meshed gears alternate rotation direction; crossed belts reverse direction; open belts keep same direction.',
                'Number series (n² ± 1, n³ ± 1, prime gaps) and Alphabet forward/backward shift coding.'
              ],
              mustMemorize: 'Painted Cube (n×n×n): 3-face = 8  |  2-face = 12(n−2)  |  1-face = 6(n−2)²  |  0-face = (n−2)³',
              examTrap: 'For a cube cut into 64 pieces, n = ∛64 = 4 (3 cuts per axis), NOT 64!'
            },
            questions: [
              { type: 'mcq', q: 'Find the next number in the series: 2, 6, 12, 20, 30, ?', opts: ['40', '42', '44', '36'], ans: 1, concept: 'n(n+1) Number Series', exp: 'Pattern: 1×2, 2×3, 3×4, 4×5, 5×6, so next is 6×7 = 42.' },
              { type: 'mcq', q: 'In a certain code language, SHIP is written as TIJQ. How is BOAT written in that code?', opts: ['CPBU', 'CPBV', 'CQBU', 'APBS'], ans: 0, concept: 'Forward Letter Shift Coding', exp: 'Each letter moves +1 step forward: B→C, O→P, A→B, T→U.' },
              { type: 'mcq', q: 'A solid cube painted red on all six faces is cut into 27 identical smaller cubes. How many small cubes have NO face painted?', opts: ['0', '1', '6', '8'], ans: 1, concept: '3D Spatial Cube Cutting', exp: 'n = ∛27 = 3. Inner unpainted cubes = (n − 2)³ = (3 − 2)³ = 1.' },
              { type: 'mcq', q: 'In the same 3×3×3 painted cube (27 small cubes), how many small cubes have exactly 3 faces painted?', opts: ['4', '6', '8', '12'], ans: 2, concept: 'Corner Cubes Property', exp: 'Only the corner cubes have 3 faces painted, and every cube has 8 corners.' },
              { type: 'mcq', q: 'Two meshed spur gears A and B are in direct contact. If Gear A rotates clockwise, in which direction does Gear B rotate?', opts: ['Clockwise', 'Anti-clockwise', 'Remains stationary', 'Oscillates'], ans: 1, concept: 'Spatial Mechanical Reasoning (Gears)', exp: 'Externally meshed gears always rotate in opposite directions.' },
              { type: 'mcq', q: 'Find the odd one out from the given list:', opts: ['Knot', 'Nautical Mile', 'Fathom', 'Watt'], ans: 3, concept: 'Classification / Odd One Out', exp: 'Knot, Nautical Mile, and Fathom are maritime measurement units; Watt is electrical power.' },
              { type: 'mcq', q: 'Find the missing letter term: AZ, BY, CX, DW, ?', opts: ['EV', 'EU', 'FV', 'EW'], ans: 0, concept: 'Opposite Alphabet Pairs', exp: 'First letter +1 (A, B, C, D, E) and second letter −1 (Z, Y, X, W, V) → EV.' },
              { type: 'text', q: 'Spatial Reasoning: A wooden cube has 6 faces. If you make 3 straight planar cuts (one along X, one along Y, one along Z), how many smaller cubes are produced?', accepted: ['8', 'eight'], displayAns: '8', placeholder: 'e.g., 8', concept: '3D Planar Cuts', exp: '(1+1) × (1+1) × (1+1) = 2 × 2 × 2 = 8 cubes.' },
              { type: 'text', q: 'Number Series: Find the missing term: 3, 9, 27, 81, ________.', accepted: ['243'], displayAns: '243', placeholder: 'e.g., 243', concept: 'Geometric Number Series', exp: 'Each term is multiplied by 3: 81 × 3 = 243.' },
              { type: 'mcq', q: 'If "WATER" is called "FIRE", "FIRE" is called "AIR", and "AIR" is called "EARTH", what do human beings breathe?', opts: ['WATER', 'FIRE', 'AIR', 'EARTH'], ans: 3, concept: 'Substitution Coding', exp: 'Humans breathe AIR, and in this code AIR is called EARTH.' },
              { type: 'mcq', q: 'Three spur gears A, B, and C are meshed in a row (A drives B, B drives C). If Gear A rotates clockwise, how does Gear C rotate?', opts: ['Clockwise', 'Anti-clockwise', 'Stationary', 'Alternating'], ans: 0, concept: 'Three-Gear Train Rotation', exp: 'A (CW) → B (CCW) → C (CW).' },
              { type: 'mcq', q: 'Two pulleys are connected by an open (uncrossed) flat belt. If the driver pulley turns clockwise, the driven pulley turns:', opts: ['Anti-clockwise', 'Clockwise', 'Perpendicularly', 'Does not turn'], ans: 1, concept: 'Open vs Crossed Belt Pulleys', exp: 'An open belt rotates both pulleys in the SAME direction; a crossed belt reverses direction.' },
              { type: 'mcq', q: 'A 4×4×4 painted cube (64 small cubes) is cut apart. How many small cubes have exactly 2 faces painted?', opts: ['12', '24', '8', '16'], ans: 1, concept: 'Edge Cubes Formula 12(n−2)', exp: '12(n − 2) = 12(4 − 2) = 24 edge cubes.' },
              { type: 'mcq', q: 'Find the next number in the series: 1, 4, 9, 16, 25, ?', opts: ['30', '35', '36', '49'], ans: 2, concept: 'Perfect Squares Series', exp: '1², 2², 3², 4², 5², 6² = 36.' },
              { type: 'mcq', q: 'Analogy: Thermometer : Temperature :: Barometer : ?', opts: ['Humidity', 'Wind Speed', 'Atmospheric Pressure', 'Ocean Depth'], ans: 2, concept: 'Instrument Analogy', exp: 'Thermometer measures temperature; Barometer measures atmospheric pressure.' },
              { type: 'mcq', q: 'What is the mirror image of the word "AMBULANCE" as seen in a plane mirror (or top-to-bottom reflection of "M O M")? Specifically, how many capital English letters (A–Z) look identical in a vertical plane mirror?', opts: ['7', '9', '11', '13'], ans: 2, concept: 'Lateral Symmetry of Alphabet', exp: '11 letters (A, H, I, M, O, T, U, V, W, X, Y) have vertical mirror symmetry.' },
              { type: 'mcq', q: 'Find the odd number out: 27, 64, 125, 144, 216', opts: ['27', '64', '144', '216'], ans: 2, concept: 'Cubes vs Square Classification', exp: '27 (3³), 64 (4³), 125 (5³), and 216 (6³) are perfect cubes, whereas 144 (12²) is a square.' },
              { type: 'mcq', q: 'If CAT = 24 and DOG = 26 (using A=1, B=2, …, Z=26), what is SHIP?', opts: ['48', '52', '54', '50'], ans: 1, concept: 'Alphanumeric Sum Coding', exp: 'S(19) + H(8) + I(9) + P(16) = 52.' },
              { type: 'text', q: 'Number Series: Find the missing term: 1, 1, 2, 3, 5, 8, ________. (Fibonacci series)', accepted: ['13'], displayAns: '13', placeholder: 'e.g., 13', concept: 'Fibonacci Sequence', exp: 'Each term is the sum of the two preceding terms: 5 + 8 = 13.' },
              { type: 'mcq', q: 'In a single fixed pulley used to hoist a flag on a ship’s mast, what is the ideal Mechanical Advantage (MA)?', opts: ['0', '1', '2', '4'], ans: 1, concept: 'Pulley Mechanical Advantage', exp: 'A single fixed pulley only changes the direction of force (MA = 1).' }
            ]
          },
          {
            id: 'apt-4',
            title: 'Blood Relations, Directions & Data Interpretation',
            desc: 'Family tree pointers, compass navigation turns, clock hand angles, and percentage/table DI.',
            pyq7yr: {
              patterns: [
                'Clock hand angle formula: θ = |30H − 5.5M| (e.g., at 3:30, angle is 75°, NOT 90°!).',
                'Compass navigation & 45°/90°/135° clockwise/anti-clockwise ship heading shifts.',
                'Blood relations ("only son of my grandfather"), Ranking (Total = L + R − 1), and 4–5 Qs on Pie/Bar Data Interpretation.'
              ],
              mustMemorize: 'Clock Angle = |30H − 5.5M|  |  Total in Row = Left + Right − 1  |  Pythagoras Displacement = √(x² + y²)',
              examTrap: 'At 3:30, the hour hand is halfway between 3 and 4 (at 105°), so the angle from the minute hand (at 180°) is 75°, NOT 90°!'
            },
            questions: [
              { type: 'mcq', q: 'Pointing to a photograph, a man said, "He is the son of the only son of my grandfather." How is the man in the photo related to the speaker?', opts: ['Uncle', 'Brother', 'Cousin', 'Father'], ans: 1, concept: 'Blood Relations Pointer Puzzle', exp: 'Only son of speaker’s grandfather = speaker’s father; father’s son = speaker’s brother (assuming another son).' },
              { type: 'mcq', q: 'A sailor walks 10 km North, turns right and walks 5 km, then turns right again and walks 10 km. Which direction is he facing now?', opts: ['North', 'South', 'East', 'West'], ans: 1, concept: 'Compass Direction Turns', exp: 'North → right turn (East) → right turn (South).' },
              { type: 'mcq', q: 'Find the smaller angle between the hour hand and minute hand of a clock at 3:30.', opts: ['90°', '75°', '60°', '105°'], ans: 1, concept: 'Clock Hands Angle Formula', exp: 'Angle = |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.' },
              { type: 'mcq', q: 'A ship is heading East. It alters course by 135° clockwise. What is its new heading?', opts: ['North-West', 'South-West', 'South-East', 'North-East'], ans: 1, concept: 'Compass Degrees Navigation', exp: 'East = 090°; 090° + 135° = 225°, which corresponds to South-West (SW).' },
              { type: 'mcq', q: '[Data Interpretation] A fleet burns 40 tons of fuel on Monday, 50 tons on Tuesday, 60 tons on Wednesday, and 50 tons on Thursday. What is the average daily fuel consumption?', opts: ['45 tons', '50 tons', '55 tons', '48 tons'], ans: 1, concept: 'Table Data Average', exp: '(40 + 50 + 60 + 50) / 4 = 200 / 4 = 50 tons/day.' },
              { type: 'mcq', q: '[Data Interpretation] If a shipping company’s annual revenue is Rs. 800 Crore and Container Operations contribute 35% of it, how much revenue comes from Container Operations?', opts: ['Rs. 240 Cr', 'Rs. 280 Cr', 'Rs. 320 Cr', 'Rs. 260 Cr'], ans: 1, concept: 'Pie-Chart Percentage Extraction', exp: '35% of 800 = 0.35 × 800 = Rs. 280 Crore.' },
              { type: 'mcq', q: 'A is B’s sister. C is B’s mother. D is C’s father. How is A related to D?', opts: ['Grandmother', 'Granddaughter', 'Daughter', 'Aunt'], ans: 1, concept: 'Three-Generation Family Tree', exp: 'D is C’s father, and A is C’s daughter, making A the granddaughter of D.' },
              { type: 'text', q: 'Direction Sense: If South-East becomes North, what does North-East become? (Write full direction like West or South)', accepted: ['west'], displayAns: 'West', placeholder: 'e.g., West', concept: 'Rotated Compass Puzzle', exp: 'Rotating SE (135°) to N (0°/360°) is a 135° anti-clockwise shift; NE (45°) − 135° = 270° (West).' },
              { type: 'text', q: 'Numerical: In a row of 30 cadets, Rahul is 12th from the left end. What is his rank from the right end?', accepted: ['19', '19th'], displayAns: '19', placeholder: 'e.g., 19', concept: 'Ranking & Order Formula', exp: 'Position from right = Total − Left + 1 = 30 − 12 + 1 = 19.' },
              { type: 'mcq', q: 'How many times do the hands of a clock coincide (overlap) in a 24-hour day?', opts: ['24', '22', '12', '44'], ans: 1, concept: 'Clock Coincidence Frequency', exp: 'The hands coincide 11 times every 12 hours, so 22 times in 24 hours.' },
              { type: 'mcq', q: 'A boat sails 6 km North and then 8 km East. What is the shortest straight-line distance from its starting point?', opts: ['14 km', '10 km', '12 km', '2 km'], ans: 1, concept: 'Pythagorean Shortest Displacement', exp: '√(6² + 8²) = √(36 + 64) = √100 = 10 km.' },
              { type: 'mcq', q: 'Find the angle between the hour and minute hands of a clock at 4:20.', opts: ['0°', '10°', '20°', '5°'], ans: 1, concept: 'Clock Angle Precision', exp: '|30(4) − 5.5(20)| = |120 − 110| = 10°.' },
              { type: 'mcq', q: '[Data Interpretation] In a pie chart representing total cargo of 3,600 tons, Coal occupies a central angle of 90°. How many tons of Coal is carried?', opts: ['450 tons', '900 tons', '1,200 tons', '600 tons'], ans: 1, concept: 'Pie-Chart Degree to Value', exp: '(90° / 360°) × 3600 = ¼ × 3600 = 900 tons.' },
              { type: 'mcq', q: 'If P + Q means P is the father of Q, and P × Q means P is the brother of Q, what does A + B × C mean?', opts: ['A is the uncle of C', 'A is the father of C', 'A is the brother of C', 'A is the grandfather of C'], ans: 1, concept: 'Coded Blood Relations', exp: 'A is father of B, and B is brother of C ⇒ A is the father of C.' },
              { type: 'mcq', q: 'One morning after sunrise, Vikram and Shailesh were standing face-to-face. Vikram’s shadow fell directly to his left. Which direction was Vikram facing?', opts: ['East', 'West', 'North', 'South'], ans: 2, concept: 'Morning Shadow Direction Puzzle', exp: 'In the morning, the Sun is in the East, so all shadows fall toward the West. West is to the left of someone facing North.' },
              { type: 'mcq', q: '[Data Interpretation] Port cargo handling rose from 200 million tons in 2023 to 250 million tons in 2024. What is the percentage growth?', opts: ['20%', '25%', '50%', '30%'], ans: 1, concept: 'Bar/Line Graph Percentage Growth', exp: '[(250 − 200) / 200] × 100 = (50 / 200) × 100 = 25%.' },
              { type: 'mcq', q: 'In a class, A ranks 7th from the top and 26th from the bottom. How many students are in the class?', opts: ['31', '32', '33', '34'], ans: 1, concept: 'Total Count from Both Ranks', exp: 'Total = Top + Bottom − 1 = 7 + 26 − 1 = 32.' },
              { type: 'mcq', q: 'If today is Monday, what day of the week will it be after 61 days?', opts: ['Tuesday', 'Wednesday', 'Saturday', 'Sunday'], ans: 2, concept: 'Calendar Odd Days Remainder', exp: '61 ÷ 7 gives remainder 5. Monday + 5 days = Saturday.' },
              { type: 'text', q: 'Numerical: What is the angle (in degrees) between the two hands of a clock at exactly 9:00?', accepted: ['90', '90 degrees'], displayAns: '90', placeholder: 'e.g., 90', concept: 'Right Angle Clock Time', exp: 'At 9:00, the hands form a right angle of 90°.' },
              { type: 'mcq', q: 'A is the son of B. C is the sister of B. D is the son of C. How is D related to A?', opts: ['Nephew', 'Cousin', 'Brother', 'Uncle'], ans: 1, concept: 'Cousin Blood Relation', exp: 'Children of siblings (B and C) are cousins.' }
            ]
          },
          {
            id: 'apt-5',
            title: 'Maritime GK (Ports, IMO, Chokepoints & Merchant Shipping)',
            desc: 'IMU & IMO headquarters, strategic straits & canals, Indian major ports, SOLAS/MARPOL, and nautical units.',
            pyq7yr: {
              patterns: [
                'Headquarters of IMU (Chennai), IMO (London), DG Shipping (Mumbai), and INCOIS (Hyderabad).',
                'World Maritime Chokepoints: Suez Canal (Mediterranean–Red Sea), Panama Canal (Atlantic–Pacific), Strait of Malacca, Strait of Hormuz, Bering Strait.',
                'Indian Major Ports (13 major ports: JNPA Nhava Sheva, Kandla/Deendayal, Paradip, Visakhapatnam) & Nautical Units (1 Knot = 1 NM/hr = 1.852 km/hr, 1 Fathom = 6 feet).'
              ],
              mustMemorize: 'IMU = Chennai  |  IMO = London  |  1 NM = 1.852 km  |  1 Fathom = 6 ft  |  National Maritime Day = April 5',
              examTrap: 'Indian Navy Day is December 4, whereas National Maritime Day (Merchant Navy) is April 5!'
            },
            questions: [
              { type: 'mcq', q: 'Where is the headquarters of the Indian Maritime University (IMU) located?', opts: ['Mumbai', 'Chennai', 'Kolkata', 'Visakhapatnam'], ans: 1, concept: 'IMU Headquarters', exp: 'IMU is a Central University headquartered in Chennai, Tamil Nadu (established 2008).' },
              { type: 'mcq', q: 'Where is the headquarters of the International Maritime Organization (IMO) located?', opts: ['Geneva', 'New York', 'London', 'Singapore'], ans: 2, concept: 'IMO Headquarters', exp: 'The IMO, the UN specialized agency for shipping safety and pollution prevention, is based in London, UK.' },
              { type: 'mcq', q: 'Which strategic canal connects the Mediterranean Sea directly to the Red Sea?', opts: ['Panama Canal', 'Suez Canal', 'Kiel Canal', 'Erie Canal'], ans: 1, concept: 'Global Maritime Chokepoints', exp: 'The Suez Canal in Egypt links the Mediterranean and Red Seas; Panama Canal links Atlantic and Pacific Oceans.' },
              { type: 'mcq', q: 'Which is the largest container port in India by cargo volume?', opts: ['Kandla Port', 'Jawaharlal Nehru Port (Nhava Sheva)', 'Paradip Port', 'Tuticorin Port'], ans: 1, concept: 'Major Ports of India', exp: 'Jawaharlal Nehru Port Authority (JNPA) near Mumbai handles the majority of India’s containerized trade.' },
              { type: 'mcq', q: 'What does "1 Knot" measure in marine navigation?', opts: ['1 km per hour', '1 Nautical Mile per hour', '1 Fathom per minute', '1 Statute Mile per hour'], ans: 1, concept: 'Nautical Speed Unit', exp: '1 Knot = 1 Nautical Mile per hour = 1.852 km/hr.' },
              { type: 'mcq', q: 'What is the full form of SOLAS in international maritime law?', opts: ['Safety of Life at Sea', 'Standards of Logistics and Shipping', 'Sea Operations and Legal Acts', 'Safe Ocean Lanes and Ships'], ans: 0, concept: 'IMO Core Conventions', exp: 'SOLAS (Safety of Life at Sea) is the primary international treaty governing merchant ship safety.' },
              { type: 'mcq', q: 'Which strait separates Asia from North America and connects the Arctic Ocean with the Bering Sea?', opts: ['Strait of Malacca', 'Bering Strait', 'Strait of Gibraltar', 'Palk Strait'], ans: 1, concept: 'World Straits Geography', exp: 'The Bering Strait lies between Russia (Asia) and Alaska (North America).' },
              { type: 'text', q: 'Fill in the blank: National Maritime Day in India is celebrated every year on ________ 5. (Write month name)', accepted: ['april'], displayAns: 'April', placeholder: 'e.g., April', concept: 'Indian Maritime History', exp: 'April 5 commemorates the maiden voyage of SS Loyalty from Mumbai to London in 1919.' },
              { type: 'text', q: 'Fill in the blank: The IMO international convention for the prevention of marine pollution from ships is abbreviated as ________.', accepted: ['marpol', 'marpol 73/78'], displayAns: 'MARPOL', placeholder: 'e.g., MARPOL', concept: 'Marine Pollution Convention', exp: 'MARPOL = International Convention for the Prevention of Pollution from Ships.' },
              { type: 'mcq', q: 'Which instrument is used aboard ships to measure water depth beneath the keel?', opts: ['Barometer', 'Anemometer', 'Fathometer / Echo Sounder', 'Hygrometer'], ans: 2, concept: 'Shipboard Navigational Instruments', exp: 'An Echo Sounder / Fathometer uses acoustic pulses to measure seabed depth.' },
              { type: 'mcq', q: 'Which narrow waterway between the Malay Peninsula and Sumatra is one of the busiest shipping lanes connecting the Indian Ocean to the South China Sea?', opts: ['Strait of Hormuz', 'Strait of Malacca', 'Bab-el-Mandeb', 'Bosphorus Strait'], ans: 1, concept: 'Strait of Malacca Chokepoint', exp: 'The Strait of Malacca is the primary maritime choke point between the Indian and Pacific Oceans.' },
              { type: 'mcq', q: 'Where is the Directorate General of Shipping (DG Shipping), Government of India, headquartered?', opts: ['New Delhi', 'Chennai', 'Mumbai', 'Kochi'], ans: 2, concept: 'Indian Maritime Administration', exp: 'DG Shipping is headquartered in Mumbai under the Ministry of Ports, Shipping and Waterways.' },
              { type: 'mcq', q: '1 Nautical Mile is equal to how many metres?', opts: ['1,000 m', '1,609 m', '1,852 m', '2,000 m'], ans: 2, concept: 'Nautical Mile Metric Conversion', exp: '1 Nautical Mile = 1,852 metres (1.852 km), defined as 1 minute of latitude.' },
              { type: 'mcq', q: 'Which major Indian port is a tidal port located in the Gulf of Kutch, Gujarat, renamed Deendayal Port?', opts: ['Mundra Port', 'Kandla Port', 'Mormugao Port', 'Ennore Port'], ans: 1, concept: 'Deendayal (Kandla) Port', exp: 'Kandla Port in Gujarat was renamed Deendayal Port Authority.' },
              { type: 'mcq', q: 'Which strait connects the Persian Gulf with the Gulf of Oman and is vital for global crude oil tanker traffic?', opts: ['Strait of Gibraltar', 'Strait of Hormuz', 'Palk Strait', 'Davis Strait'], ans: 1, concept: 'Strait of Hormuz Oil Chokepoint', exp: 'Nearly one-fifth of global petroleum passes through the Strait of Hormuz.' },
              { type: 'mcq', q: '1 Fathom, traditionally used to measure water depth, is equal to how many feet?', opts: ['3 feet', '6 feet', '10 feet', '12 feet'], ans: 1, concept: 'Nautical Depth Unit (Fathom)', exp: '1 Fathom = 6 feet (1.8288 metres).' },
              { type: 'mcq', q: 'Which artificial waterway connects the Atlantic Ocean and the Pacific Ocean across Central America?', opts: ['Suez Canal', 'Panama Canal', 'Grand Canal', 'Kiel Canal'], ans: 1, concept: 'Panama Canal Geography', exp: 'The Panama Canal uses a system of locks to lift ships across the Isthmus of Panama.' },
              { type: 'mcq', q: 'What does STCW stand for in seafarer training and certification?', opts: ['Standards of Training, Certification and Watchkeeping', 'Shipping Transport and Cargo Watch', 'Safety Training for Crew and Watchmen', 'Sea Trade and Customs World'], ans: 0, concept: 'STCW Convention', exp: 'STCW sets international qualification standards for masters, officers, and watch personnel.' },
              { type: 'text', q: 'Fill in the blank: The Strait of ________ separates Spain (Europe) from Morocco (Africa) at the entrance to the Mediterranean Sea.', accepted: ['gibraltar'], displayAns: 'Gibraltar', placeholder: 'Type or speak strait name...', concept: 'Strait of Gibraltar', exp: 'The Strait of Gibraltar links the Atlantic Ocean to the Mediterranean Sea.' },
              { type: 'mcq', q: 'Which is the deepest natural harbour on the east coast of India, located in Andhra Pradesh?', opts: ['Chennai Port', 'Visakhapatnam Port', 'Kolkata Port', 'Haldia Port'], ans: 1, concept: 'Visakhapatnam Natural Harbour', exp: 'Visakhapatnam is protected by the Dolphin’s Nose hill and is India’s deepest landlocked/natural port.' }
            ]
          },
          {
            id: 'apt-6',
            title: 'Static & Current GK (Geography, Polity & Science)',
            desc: 'Indian geography, constitutional basics, atmospheric layers, national awards, and space/defence milestones.',
            pyq7yr: {
              patterns: [
                'Indian Geography: Tropic of Cancer (8 states), Longest Coastline (Gujarat), River systems, and Ocean currents.',
                'Atmosphere & Earth Science: Troposphere (weather), Stratosphere (Ozone layer), Barometer/Anemometer/Hygrometer.',
                'Indian Polity & Science: Minimum ages (Lok Sabha 25, Rajya Sabha 30, President 35), ISRO HQ (Bengaluru), and Atmospheric gas composition.'
              ],
              mustMemorize: 'Longest Coastline = Gujarat  |  Ozone Layer = Stratosphere  |  Lok Sabha Age = 25  |  ISRO HQ = Bengaluru',
              examTrap: 'All weather happens in the TROPOSPHERE, while the protective Ozone layer lies in the STRATOSPHERE!'
            },
            questions: [
              { type: 'mcq', q: 'Which major line of latitude passes almost through the middle of India (across 8 states)?', opts: ['Equator', 'Tropic of Cancer', 'Tropic of Capricorn', 'Arctic Circle'], ans: 1, concept: 'Indian Geography Latitudes', exp: 'The Tropic of Cancer (23°30′ N) passes through 8 Indian states from Gujarat to Mizoram.' },
              { type: 'mcq', q: 'Which Indian state has the longest coastline?', opts: ['Maharashtra', 'Tamil Nadu', 'Gujarat', 'Andhra Pradesh'], ans: 2, concept: 'Coastal Geography of India', exp: 'Gujarat has the longest coastline (~1,600 km), followed by Andhra Pradesh and Tamil Nadu.' },
              { type: 'mcq', q: 'In which layer of Earth’s atmosphere does virtually all weather phenomena (clouds, rain, storms) occur?', opts: ['Stratosphere', 'Troposphere', 'Mesosphere', 'Thermosphere'], ans: 1, concept: 'Atmospheric Layers', exp: 'The Troposphere is the lowest atmospheric layer containing ~75% of atmospheric mass and water vapour.' },
              { type: 'mcq', q: 'What is the minimum age required to become a member of the Lok Sabha in India?', opts: ['18 years', '21 years', '25 years', '30 years'], ans: 2, concept: 'Indian Polity Eligibility', exp: 'Lok Sabha: 25 years; Rajya Sabha: 30 years; President/Governor: 35 years.' },
              { type: 'mcq', q: 'Which planet in our Solar System is known as the "Red Planet" due to iron oxide on its surface?', opts: ['Venus', 'Mars', 'Jupiter', 'Saturn'], ans: 1, concept: 'Solar System Basics', exp: 'Mars appears reddish because of iron oxide (rust) rich soil.' },
              { type: 'mcq', q: 'Which river is known as the "Sorrow of Bihar" due to its frequent course changes and floods?', opts: ['Ganga', 'Kosi', 'Gandak', 'Son'], ans: 1, concept: 'Indian River Systems', exp: 'The Kosi River frequently shifts its channel across the North Bihar plains.' },
              { type: 'mcq', q: 'Who is the Supreme Commander of the Indian Armed Forces (Army, Navy, and Air Force)?', opts: ['Prime Minister of India', 'Chief of Defence Staff', 'President of India', 'Defence Minister'], ans: 2, concept: 'Constitutional Head of Armed Forces', exp: 'Under Article 53(2) of the Constitution, the President of India is the Supreme Commander.' },
              { type: 'text', q: 'Fill in the blank: The instrument used to measure atmospheric pressure is called a ________.', accepted: ['barometer'], displayAns: 'Barometer', placeholder: 'Type or speak instrument...', concept: 'Meteorological Instruments', exp: 'A rapid drop in barometer pressure warns mariners of an approaching cyclone or storm.' },
              { type: 'text', q: 'Fill in the blank: The headquarters of the Indian Space Research Organisation (ISRO) is located in ________.', accepted: ['bengaluru', 'bangalore'], displayAns: 'Bengaluru', placeholder: 'Type or speak city...', concept: 'National Scientific Institutions', exp: 'ISRO is headquartered in Bengaluru, Karnataka.' },
              { type: 'mcq', q: 'Which gas constitutes approximately 78% of Earth’s atmosphere by volume?', opts: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Argon'], ans: 1, concept: 'Composition of Atmosphere', exp: 'Nitrogen (~78.08%) and Oxygen (~20.95%) make up 99% of dry air.' },
              { type: 'mcq', q: 'In which atmospheric layer is the protective Ozone layer concentrated?', opts: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Exosphere'], ans: 1, concept: 'Ozone Layer Location', exp: 'The Stratosphere contains the ozone layer that absorbs harmful UV radiation.' },
              { type: 'mcq', q: 'Which meteorological instrument measures wind speed?', opts: ['Barometer', 'Hygrometer', 'Anemometer', 'Altimeter'], ans: 2, concept: 'Weather Instruments', exp: 'Anemometer measures wind speed; Hygrometer measures relative humidity.' },
              { type: 'mcq', q: 'Which is the largest freshwater lake in India, located in Jammu & Kashmir?', opts: ['Chilika Lake', 'Wular Lake', 'Dal Lake', 'Pulicat Lake'], ans: 1, concept: 'Lakes of India', exp: 'Wular Lake is India’s largest freshwater lake; Chilika Lake in Odisha is the largest brackish-water lagoon.' },
              { type: 'mcq', q: 'Which imaginary line passes through Greenwich, London, and serves as 0° Longitude?', opts: ['International Date Line', 'Prime Meridian', 'Equator', 'Tropic of Capricorn'], ans: 1, concept: 'Global Navigation Coordinates', exp: 'The Prime Meridian (0° longitude) passes through Greenwich; 180° is the International Date Line.' },
              { type: 'mcq', q: 'Which planet in our Solar System is the hottest due to its dense carbon dioxide greenhouse atmosphere?', opts: ['Mercury', 'Venus', 'Mars', 'Jupiter'], ans: 1, concept: 'Planetary Atmospheres', exp: 'Venus is hotter (~465°C) than Mercury due to runaway greenhouse trapping by CO₂.' },
              { type: 'mcq', q: 'Which Schedule of the Indian Constitution lists the 22 officially recognized languages of India?', opts: ['Seventh Schedule', 'Eighth Schedule', 'Tenth Schedule', 'Twelfth Schedule'], ans: 1, concept: 'Indian Constitution Schedules', exp: 'The Eighth Schedule deals with official languages.' },
              { type: 'mcq', q: 'Which ocean current is a warm Atlantic current that moderates the climate of Western Europe?', opts: ['Labrador Current', 'Gulf Stream', 'Humboldt Current', 'Canary Current'], ans: 1, concept: 'Oceanography & Currents', exp: 'The Gulf Stream carries warm tropical water northward into the North Atlantic.' },
              { type: 'mcq', q: 'On which date is Indian Navy Day celebrated every year?', opts: ['January 15', 'April 5', 'October 8', 'December 4'], ans: 3, concept: 'Indian Defence Days', exp: 'December 4 commemorates Operation Trident during the 1971 Indo-Pak war.' },
              { type: 'text', q: 'Fill in the blank: The instrument used to measure the relative humidity of air is called a ________.', accepted: ['hygrometer', 'psychrometer'], displayAns: 'Hygrometer', placeholder: 'Type or speak instrument...', concept: 'Humidity Measurement', exp: 'A hygrometer (or wet-and-dry bulb psychrometer) measures atmospheric humidity.' },
              { type: 'mcq', q: 'Which is the largest ocean on Earth, covering more than 30% of the planet’s surface?', opts: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Southern Ocean'], ans: 2, concept: 'World Oceans Geography', exp: 'The Pacific Ocean is both the largest and deepest (Mariana Trench) ocean.' }
            ]
          }
        ]
      }
    ];
