interface SyllabusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SyllabusModal({ isOpen, onClose }: SyllabusModalProps) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
      >
        <div className="bg-[#0b1f3a] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold">
              IMU-CET 2026 Complete Syllabus &amp; Weightage Blueprint
            </h3>
            <p className="text-xs text-cyan-300">
              3 Hours (180 Mins) • 200 MCQs • +1 Correct / -0.25 Wrong • Tie-Breaker: Maths &gt;
              Physics
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            aria-label="Close Syllabus Guide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <div className="p-3.5 rounded-xl bg-cyan-50 border border-cyan-200">
              <div className="text-xs font-bold text-cyan-700 uppercase">Mathematics</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">50 Qs</div>
              <div className="text-xs text-slate-600 mt-1">
                10 Topics • Highest Tie-Break Priority
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200">
              <div className="text-xs font-bold text-blue-700 uppercase">Physics</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">50 Qs</div>
              <div className="text-xs text-slate-600 mt-1">10 Topics • 60% 1-Step Numericals</div>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <div className="text-xs font-bold text-emerald-700 uppercase">English</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">40 Qs</div>
              <div className="text-xs text-slate-600 mt-1">6 Topics • Grammar, Vocab &amp; SMCP</div>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
              <div className="text-xs font-bold text-amber-700 uppercase">Aptitude &amp; GK</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">40 Qs</div>
              <div className="text-xs text-slate-600 mt-1">
                6 Topics • Quant, Spatial &amp; Maritime
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200">
              <div className="text-xs font-bold text-purple-700 uppercase">Chemistry</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">20 Qs</div>
              <div className="text-xs text-slate-600 mt-1">8 Topics • Direct NCERT Concepts</div>
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                  <th className="p-3 font-bold">Subject</th>
                  <th className="p-3 font-bold">High-Yield Chapters Covered in Portal</th>
                  <th className="p-3 font-bold">Target Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-3 font-bold text-cyan-800">Physics (50)</td>
                  <td className="p-3 text-slate-600">
                    Units &amp; Measurements, Kinematics &amp; Laws, Work/Energy/Rotation,
                    Gravitation &amp; Fluid Mechanics, Thermodynamics, Electrostatics, Current
                    Electricity, Magnetism &amp; EMI/AC, Optics, Modern Physics
                  </td>
                  <td className="p-3 font-semibold text-emerald-700">38+ / 50</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-blue-800">Mathematics (50)</td>
                  <td className="p-3 text-slate-600">
                    Sets &amp; Complex Numbers, Quadratics &amp; Sequences, P&amp;C &amp; Binomial,
                    Matrices &amp; Determinants, Trigonometry, Coordinate Geometry, Differential
                    Calculus, Integral Calculus &amp; DE, Vectors &amp; 3D, Probability
                  </td>
                  <td className="p-3 font-semibold text-emerald-700">38+ / 50</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-purple-800">Chemistry (20)</td>
                  <td className="p-3 text-slate-600">
                    Atomic Structure &amp; Periodicity, Bonding &amp; States, Thermo &amp;
                    Equilibrium, Electrochemistry &amp; Kinetics, Solutions &amp; Surface, s/p/d/f
                    &amp; Coordination, Organic &amp; Hydrocarbons, Haloalkanes/Carbonyls/Biomolecules
                  </td>
                  <td className="p-3 font-semibold text-emerald-700">16+ / 20</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-emerald-800">English (40)</td>
                  <td className="p-3 text-slate-600">
                    RC &amp; SMCP Phrases, Grammar (Tenses/Prepositions), Error Spotting, Synonyms
                    &amp; Antonyms, Idioms &amp; One-Word Substitution, Active/Passive &amp;
                    Direct/Indirect Speech
                  </td>
                  <td className="p-3 font-semibold text-emerald-700">34+ / 40</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-amber-800">Aptitude &amp; GK (40)</td>
                  <td className="p-3 text-slate-600">
                    Percentages/Profit-Loss/Ratio, Time-Work &amp; Boats/Streams, Logical &amp;
                    Spatial Reasoning (3D Cubes/Pulleys), Blood Relations &amp; DI, Maritime GK
                    (Ports, IMO, Chokepoints), Static &amp; Current GK
                  </td>
                  <td className="p-3 font-semibold text-emerald-700">32+ / 40</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0b1f3a] text-white font-bold text-sm hover:bg-slate-800 cursor-pointer"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
