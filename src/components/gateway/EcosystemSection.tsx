import React from 'react'
import { Building2, Compass, Cpu, UserCheck } from 'lucide-react'

const CANDIDATE_JOURNEY = [
  'Assess their skills',
  'Build a skill profile',
  'Understand current market demand',
  'Identify skill gaps',
  'Discover suitable roles',
  'Explore compensation benchmarks',
  'Simulate professional development',
  'Access personalized learning recommendations',
  'Prepare for interviews',
]

const EMPLOYER_JOURNEY = [
  'Discover relevant talent',
  'Understand hiring trends',
  'Analyse required skills',
  'Identify workforce capability gaps',
  'Benchmark compensation',
  'Compare hiring and upskilling needs',
  'Plan internal workforce development',
  'Understand future workforce requirements',
]

/**
 * Section A — Product Explanation: One Ecosystem. Two Sides of the Workforce.
 * Uses animated SVG conduits linking Candidate and Employer journeys into one
 * shared Intelligence Core rather than repetitive plain cards.
 */
export const EcosystemSection: React.FC = () => {
  return (
    <section
      id="gw-ecosystem"
      aria-labelledby="gw-ecosystem-heading"
      className="relative py-20 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-14 bg-[#0b0b10] text-[#f2e9dc] overflow-hidden"
    >
      {/* Subtle dual-hue atmospheric background glow (starts cleanly below top seam) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(48% 52% at 15% 52%, rgba(179, 19, 43, 0.14), transparent 72%), radial-gradient(48% 52% at 85% 52%, rgba(30, 58, 138, 0.18), transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto">
        {/* Section Heading */}
        <div data-gw-reveal className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/5 mb-5">
            <Compass className="w-3.5 h-3.5 text-[#b89b5e]" aria-hidden="true" />
            <span className="lcdr-gateway-mono text-[10px] tracking-[0.22em] uppercase text-slate-300">
              UNIFIED WORKFORCE ARCHITECTURE
            </span>
          </div>

          <h2
            id="gw-ecosystem-heading"
            className="lcdr-gateway-display text-3xl sm:text-5xl lg:text-[54px] font-bold uppercase tracking-tight leading-[1.02] text-white"
          >
            ONE ECOSYSTEM.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e12d48] via-[#d8b4fe] to-[#60a5fa]">
              TWO SIDES OF THE WORKFORCE.
            </span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-slate-300/90 leading-relaxed">
            Connecting industry demand, human capability and organizational intelligence through one unified ecosystem.
          </p>
        </div>

        {/* Interconnected Dual Journey Diagram */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-stretch">
          {/* Candidate Journey Track */}
          <div
            data-gw-reveal
            className="lg:col-span-5 rounded-2xl p-6 sm:p-8 border border-[#b3132b]/35 bg-gradient-to-br from-[#190b0f]/95 via-[#121015]/95 to-[#0d0d12]/95 relative overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#b3132b]/25">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#b3132b]/20 border border-[#b3132b]/45 flex items-center justify-center text-[#f43f5e]">
                  <UserCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="lcdr-gateway-mono text-[10px] tracking-[0.2em] uppercase text-[#e12d48]">
                    CANDIDATE JOURNEY
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    Human Capability & Career Mastery
                  </h3>
                </div>
              </div>
              <span className="lcdr-gateway-mono text-[10px] text-[#f2e9dc]/50">
                09 VECTORS
              </span>
            </div>

            <ol className="mt-6 space-y-3">
              {CANDIDATE_JOURNEY.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-[#f2e9dc]/90 group"
                >
                  <span className="lcdr-gateway-mono text-[11px] font-semibold text-[#e12d48] bg-[#b3132b]/15 border border-[#b3132b]/30 rounded px-1.5 py-0.5 shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="leading-snug group-hover:text-white transition-colors">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Central Animated SVG Ecosystem Bridge */}
          <div
            data-gw-reveal
            className="lg:col-span-2 flex flex-col items-center justify-center py-4 lg:py-0 relative"
          >
            {/* Desktop Horizontal Conduits */}
            <svg
              viewBox="0 0 180 280"
              className="hidden lg:block w-full h-72 overflow-visible"
              aria-hidden="true"
            >
              <path
                d="M 0 56 C 55 56, 55 140, 90 140"
                fill="none"
                stroke="#e12d48"
                strokeOpacity="0.55"
                strokeWidth="2"
                className="lcdr-gateway-flow-line"
              />
              <path
                d="M 0 140 L 90 140"
                fill="none"
                stroke="#b89b5e"
                strokeOpacity="0.55"
                strokeWidth="1.75"
                className="lcdr-gateway-flow-line"
              />
              <path
                d="M 0 224 C 55 224, 55 140, 90 140"
                fill="none"
                stroke="#e12d48"
                strokeOpacity="0.55"
                strokeWidth="2"
                className="lcdr-gateway-flow-line"
              />

              <path
                d="M 90 140 C 125 140, 125 56, 180 56"
                fill="none"
                stroke="#3b82f6"
                strokeOpacity="0.6"
                strokeWidth="2"
                className="lcdr-gateway-flow-line"
              />
              <path
                d="M 90 140 L 180 140"
                fill="none"
                stroke="#94a3b8"
                strokeOpacity="0.55"
                strokeWidth="1.75"
                className="lcdr-gateway-flow-line"
              />
              <path
                d="M 90 140 C 125 140, 125 224, 180 224"
                fill="none"
                stroke="#3b82f6"
                strokeOpacity="0.6"
                strokeWidth="2"
                className="lcdr-gateway-flow-line"
              />
            </svg>

            {/* Shared Core Node */}
            <div className="lg:absolute lg:inset-0 flex items-center justify-center">
              <div className="w-36 h-36 rounded-full border border-white/20 bg-gradient-to-b from-slate-900/95 via-[#181422]/95 to-slate-950/95 shadow-[0_0_50px_-10px_rgba(96,165,250,0.35)] flex flex-col items-center justify-center text-center p-4">
                <Cpu className="w-6 h-6 text-slate-100 mb-1.5" aria-hidden="true" />
                <span className="lcdr-gateway-mono text-[9px] tracking-[0.2em] uppercase text-[#b89b5e]">
                  SHARED CORE
                </span>
                <span className="text-xs font-semibold text-white mt-0.5 leading-tight">
                  Intelligence Graph
                </span>
              </div>
            </div>
          </div>

          {/* Employer Journey Track */}
          <div
            data-gw-reveal
            className="lg:col-span-5 rounded-2xl p-6 sm:p-8 border border-[#3b82f6]/35 bg-gradient-to-br from-[#0e1729]/95 via-[#0f172a]/95 to-[#0b1120]/95 relative overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-blue-500/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/35 flex items-center justify-center text-blue-400">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="lcdr-gateway-mono text-[10px] tracking-[0.2em] uppercase text-blue-400">
                    EMPLOYER JOURNEY
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    Organizational & Workforce Strategy
                  </h3>
                </div>
              </div>
              <span className="lcdr-gateway-mono text-[10px] text-slate-400">
                08 VECTORS
              </span>
            </div>

            <ol className="mt-6 space-y-3">
              {EMPLOYER_JOURNEY.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-slate-200/90 group"
                >
                  <span className="lcdr-gateway-mono text-[11px] font-semibold text-blue-300 bg-blue-500/15 border border-blue-400/30 rounded px-1.5 py-0.5 shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="leading-snug group-hover:text-white transition-colors">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
