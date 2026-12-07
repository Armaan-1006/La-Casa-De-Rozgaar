import React, { useState } from 'react'
import {
  Activity,
  ArrowRight,
  Compass,
  Lock,
  Radar,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'

interface FeatureShowcaseProps {
  onEnterHeist: () => void
  onEnterProfessional: () => void
}

const CANDIDATE_FEATURES = [
  {
    name: 'Market Intelligence',
    code: 'CANDIDATE // 01',
    detail: 'Track live role velocity, hiring demand shifts, and city-level technology adoption curves.',
    icon: Radar,
  },
  {
    name: 'Skill Heist',
    code: 'CANDIDATE // 02',
    detail: 'Turn skill-gap diagnostics into structured sprint roadmaps ordered by market leverage.',
    icon: Target,
  },
  {
    name: 'Secure Skill Assessment',
    code: 'CANDIDATE // 03',
    detail: 'Proctored evaluations with integrity controls to establish verified competency credentials.',
    icon: Lock,
  },
  {
    name: 'Skill Gap Analysis',
    code: 'CANDIDATE // 04',
    detail: 'Pinpoint missing skills against target role blueprints before applying.',
    icon: Activity,
  },
  {
    name: 'Simulation Vault',
    code: 'CANDIDATE // 05',
    detail: 'Model what-if skill acquisitions to preview role readiness and compensation lift.',
    icon: SlidersHorizontal,
  },
  {
    name: 'Career Intelligence',
    code: 'CANDIDATE // 06',
    detail: 'Explore promotion vectors, adjacent career transitions, and milestone paths.',
    icon: Compass,
  },
  {
    name: 'Personalized Learning',
    code: 'CANDIDATE // 07',
    detail: 'Focused learning sequences and interview prep aligned directly with diagnosed skill gaps.',
    icon: TrendingUp,
  },
]

const EMPLOYER_FEATURES = [
  {
    name: 'Talent Discovery',
    code: 'EMPLOYER // 01',
    detail: 'Search the Talent Vault for candidates with verified skills and transparent readiness signals.',
    icon: Users,
  },
  {
    name: 'Candidate Matching',
    code: 'EMPLOYER // 02',
    detail: 'Compare candidate capability profiles against role blueprints with explainable alignment.',
    icon: Target,
  },
  {
    name: 'Skill Demand Analytics',
    code: 'EMPLOYER // 03',
    detail: 'Monitor rising and declining skill clusters across markets to guide requisition planning.',
    icon: Radar,
  },
  {
    name: 'Compensation Intelligence',
    code: 'EMPLOYER // 04',
    detail: 'Benchmark salary bands across locations and seniority tiers before extending offers.',
    icon: TrendingUp,
  },
  {
    name: 'Workforce Gap Analysis',
    code: 'EMPLOYER // 05',
    detail: 'Audit organizational capability gaps across teams, functions, and critical initiatives.',
    icon: Activity,
  },
  {
    name: 'Workforce Planning',
    code: 'EMPLOYER // 06',
    detail: 'Compare external hiring versus internal upskilling strategies inside the Workforce Simulator.',
    icon: SlidersHorizontal,
  },
]

/**
 * Section C — Feature Showcase (actual Candidate & Employer capabilities)
 * + Section D — Final Dual-World CTA ("YOUR NEXT MOVE STARTS HERE.").
 */
export const FeatureShowcase: React.FC<FeatureShowcaseProps> = ({
  onEnterHeist,
  onEnterProfessional,
}) => {
  const [selectedLens, setSelectedLens] = useState<'all' | 'candidate' | 'employer'>('all')

  const showCandidate = selectedLens === 'all' || selectedLens === 'candidate'
  const showEmployer = selectedLens === 'all' || selectedLens === 'employer'

  return (
    <>
      {/* SECTION C — FEATURE SHOWCASE */}
      <section
        id="gw-capabilities"
        aria-labelledby="gw-capabilities-heading"
        className="relative py-20 sm:py-24 px-6 sm:px-10 lg:px-14 bg-[#f4f7fb] text-slate-900"
      >
        <div className="max-w-[1360px] mx-auto">
          <div
            data-gw-reveal
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200"
          >
            <div className="max-w-2xl">
              <span className="lcdr-gateway-mono text-[11px] tracking-[0.2em] uppercase text-[#1e3a8a] font-semibold">
                PLATFORM CAPABILITIES
              </span>
              <h2
                id="gw-capabilities-heading"
                className="lcdr-gateway-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-slate-950 mt-2 leading-[1.02]"
              >
                BUILT FOR BOTH SIDES OF{' '}
                <span className="text-[#b3132b]">EVERY MOVE.</span>
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Every module already operates inside La Casa De Rozgaar — choose your visual lens at the gateway and step straight into the tools you need.
              </p>
            </div>

            {/* Interactive Suite Filter */}
            <div
              role="group"
              aria-label="Filter capability suite"
              className="inline-flex p-1 rounded-xl bg-white border border-slate-200 shadow-sm self-start lg:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All Capabilities' },
                  { id: 'candidate', label: 'Candidate Suite' },
                  { id: 'employer', label: 'Employer Suite' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedLens(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedLens === tab.id
                      ? 'bg-slate-950 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 space-y-12">
            {/* Candidate Suite */}
            {showCandidate && (
              <div data-gw-reveal>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#b3132b]" />
                    <h3 className="lcdr-gateway-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-slate-950">
                      CANDIDATE INTELLIGENCE SUITE
                    </h3>
                  </div>
                  <span className="lcdr-gateway-mono text-[11px] uppercase tracking-widest text-slate-500">
                    7 MODULES
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {CANDIDATE_FEATURES.map((feat) => {
                    const Icon = feat.icon
                    return (
                      <div
                        key={feat.name}
                        className="group rounded-2xl p-5 bg-white border border-slate-200/90 hover:border-[#b3132b]/45 shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="lcdr-gateway-mono text-[10px] tracking-widest text-[#b3132b] font-semibold">
                            {feat.code}
                          </span>
                          <Icon
                            className="w-4 h-4 text-slate-400 group-hover:text-[#b3132b] transition-colors"
                            aria-hidden="true"
                          />
                        </div>
                        <h4 className="text-base font-bold text-slate-950">
                          {feat.name}
                        </h4>
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {feat.detail}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Employer Suite */}
            {showEmployer && (
              <div data-gw-reveal>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a]" />
                    <h3 className="lcdr-gateway-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-slate-950">
                      EMPLOYER & WORKFORCE SUITE
                    </h3>
                  </div>
                  <span className="lcdr-gateway-mono text-[11px] uppercase tracking-widest text-slate-500">
                    6 MODULES
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {EMPLOYER_FEATURES.map((feat) => {
                    const Icon = feat.icon
                    return (
                      <div
                        key={feat.name}
                        className="group rounded-2xl p-5 bg-white border border-slate-200/90 hover:border-[#1e3a8a]/45 shadow-sm hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="lcdr-gateway-mono text-[10px] tracking-widest text-[#1e3a8a] font-semibold">
                            {feat.code}
                          </span>
                          <Icon
                            className="w-4 h-4 text-slate-400 group-hover:text-[#1e3a8a] transition-colors"
                            aria-hidden="true"
                          />
                        </div>
                        <h4 className="text-base font-bold text-slate-950">
                          {feat.name}
                        </h4>
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {feat.detail}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION D — FINAL DUAL-WORLD CTA */}
      <section
        aria-labelledby="gw-final-cta-heading"
        className="relative pt-32 sm:pt-40 pb-20 sm:pb-24 px-6 sm:px-10 lg:px-14 overflow-hidden text-white"
        style={{
          background:
            'linear-gradient(125deg, #09080b 0%, #3a0d13 32%, #422c40 52%, #1e3a8a 78%, #0f172a 100%)',
        }}
      >
        {/* Seamless atmospheric descent from #f4f7fb into the crimson-to-blue CTA canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 sm:h-40"
          style={{
            background:
              'linear-gradient(180deg, #f4f7fb 0%, rgba(226, 232, 240, 0.88) 28%, rgba(148, 163, 184, 0.48) 58%, rgba(66, 44, 64, 0.16) 82%, rgba(9, 8, 11, 0) 100%)',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            background:
              'radial-gradient(45% 75% at 18% 58%, rgba(179, 19, 43, 0.36), transparent 72%), radial-gradient(45% 75% at 82% 58%, rgba(59, 130, 246, 0.3), transparent 72%)',
          }}
        />

        <div
          data-gw-reveal
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          <span className="lcdr-gateway-mono text-[11px] tracking-[0.24em] uppercase text-slate-200/80">
            CHOOSE YOUR ENTRY EXPERIENCE
          </span>
          <h2
            id="gw-final-cta-heading"
            className="lcdr-gateway-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight mt-3 text-white"
          >
            YOUR NEXT MOVE STARTS HERE.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-200/85 max-w-2xl mx-auto leading-relaxed">
            Step into the 3D classified briefing room in Heist Mode, or enter directly through the Professional Mode sign-in gateway. Both doors open the same intelligence platform.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onEnterHeist}
              className="lcdr-cta-heist w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl text-xs sm:text-sm lcdr-gateway-mono font-bold tracking-[0.16em] uppercase cursor-pointer"
            >
              <span>ENTER THE HEIST</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onEnterProfessional}
              className="lcdr-cta-pro w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl text-xs sm:text-sm font-semibold tracking-wide uppercase cursor-pointer"
            >
              <span>EXPLORE PROFESSIONAL MODE</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
