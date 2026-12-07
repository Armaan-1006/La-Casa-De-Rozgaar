import React from 'react'
import { ArrowRight, BarChart3 } from 'lucide-react'
import type { ActiveWorld } from './ColourFusionBackground'

interface ProfessionalWorldProps {
  activeWorld: ActiveWorld
  onHoverWorld: (world: ActiveWorld) => void
  onEnterProfessional: () => void
}

const PROFESSIONAL_CAPABILITIES = [
  'Market Intelligence',
  'Skill Demand Analytics',
  'Candidate Intelligence',
  'Talent Discovery',
  'Compensation Intelligence',
  'Workforce Planning',
]

/**
 * Right Environment — PROFESSIONAL MODE.
 * Clean enterprise intelligence canvas with steel-blue/navy editorial typography,
 * thin-line SVG telemetry previews (clearly marked illustrative), and direct
 * navigation to the existing login experience.
 */
export const ProfessionalWorld: React.FC<ProfessionalWorldProps> = ({
  activeWorld,
  onHoverWorld,
  onEnterProfessional,
}) => {
  const isFocused = activeWorld === 'professional'

  return (
    <section
      aria-label="Professional Mode Entry"
      data-active={isFocused ? 'true' : 'false'}
      onMouseEnter={() => onHoverWorld('professional')}
      onMouseLeave={() => onHoverWorld('neutral')}
      onTouchStart={() => onHoverWorld('professional')}
      className="lcdr-gateway-world-pro relative flex flex-col justify-between px-6 sm:px-10 lg:px-14 xl:px-16 py-10 sm:py-12 lg:py-16 transition-opacity duration-500"
      style={{
        opacity: activeWorld === 'heist' ? 0.88 : 1,
      }}
    >
      {/* Subtle geometric framing accent */}
      <div
        className="pointer-events-none hidden lg:block absolute top-8 right-8 w-16 h-16 border-r border-t transition-colors duration-500"
        style={{
          borderColor: isFocused
            ? 'rgba(30, 58, 138, 0.45)'
            : 'rgba(71, 85, 105, 0.22)',
        }}
      />

      <div className="relative z-10 max-w-xl lg:ml-auto">
        {/* Enterprise Badge */}
        <div
          data-gw-bridge-tag
          className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border mb-6 transition-all duration-500"
          style={{
            backgroundColor: isFocused
              ? 'rgba(255, 255, 255, 0.92)'
              : 'rgba(255, 255, 255, 0.72)',
            borderColor: isFocused
              ? 'rgba(37, 99, 235, 0.4)'
              : 'rgba(148, 163, 184, 0.45)',
          }}
        >
          <BarChart3 className="w-3.5 h-3.5 text-[#1e3a8a]" aria-hidden="true" />
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1e3a8a]">
            PROFESSIONAL MODE // ENTERPRISE INTELLIGENCE
          </span>
        </div>

        {/* Main Heading */}
        <h2
          data-gw-heading="professional"
          className="lcdr-gateway-display text-[32px] sm:text-5xl lg:text-6xl xl:text-[68px] font-bold uppercase tracking-tight leading-[0.95]"
        >
          <span className="block lcdr-gateway-pro-heading">
            YOUR FUTURE.
          </span>
          <span className="block lcdr-gateway-pro-heading-accent mt-1">
            YOUR ADVANTAGE.
          </span>
        </h2>

        {/* Primary Description (Stage 4) */}
        <p
          data-gw-desc
          className="mt-5 text-base sm:text-lg font-medium text-[#0f172a]/92 leading-relaxed max-w-lg"
        >
          Make smarter career and workforce decisions with intelligence built around real market data.
        </p>

        {/* Supporting Copy (Stage 4 staggered) */}
        <p
          data-gw-support
          className="mt-3 text-sm sm:text-[15px] text-[#334155] leading-relaxed max-w-lg"
        >
          Discover opportunities, understand industry requirements, identify skill gaps and turn data into informed decisions.
        </p>

        {/* Polished miniature thin-line SVG visualization + capability index */}
        <div
          data-gw-cap-item
          className="mt-6 rounded-2xl p-4 sm:p-5 border transition-all duration-500"
          style={{
            backgroundColor: isFocused
              ? 'rgba(255, 255, 255, 0.9)'
              : 'rgba(255, 255, 255, 0.72)',
            borderColor: isFocused
              ? 'rgba(30, 58, 138, 0.28)'
              : 'rgba(148, 163, 184, 0.35)',
            boxShadow: isFocused
              ? '0 20px 44px -18px rgba(30, 58, 138, 0.22)'
              : '0 12px 30px -18px rgba(15, 23, 42, 0.12)',
          }}
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#1e3a8a]">
              CAPABILITY INTELLIGENCE MATRIX
            </span>
            <span className="lcdr-gateway-mono text-[9px] tracking-wider uppercase text-slate-500">
              ILLUSTRATIVE PREVIEW
            </span>
          </div>

          {/* Thin-line SVG trajectory preview */}
          <svg
            viewBox="0 0 360 66"
            className="w-full h-14 overflow-visible"
            aria-label="Illustrative skill demand trajectory"
          >
            <defs>
              <linearGradient id="lcdrProCurveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="16" x2="360" y2="16" stroke="#cbd5e1" strokeWidth="0.75" strokeDasharray="3 4" />
            <line x1="0" y1="36" x2="360" y2="36" stroke="#cbd5e1" strokeWidth="0.75" strokeDasharray="3 4" />
            <line x1="0" y1="56" x2="360" y2="56" stroke="#cbd5e1" strokeWidth="0.75" />

            <path
              d="M 8 52 C 58 49, 88 38, 132 34 C 176 30, 212 18, 258 19 C 296 20, 326 11, 352 8 L 352 56 L 8 56 Z"
              fill="url(#lcdrProCurveFill)"
            />
            <path
              d="M 8 52 C 58 49, 88 38, 132 34 C 176 30, 212 18, 258 19 C 296 20, 326 11, 352 8"
              fill="none"
              stroke={isFocused ? '#1d4ed8' : '#1e3a8a'}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 8 46 C 64 44, 108 42, 162 38 C 214 35, 266 29, 352 24"
              fill="none"
              stroke="#64748b"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <circle cx="132" cy="34" r="3.2" fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
            <circle cx="258" cy="19" r="3.2" fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
            <circle
              cx="352"
              cy="8"
              r="4"
              fill="#1d4ed8"
              className="lcdr-gateway-pulse-dot"
            />
          </svg>

          {/* Enterprise capability tags */}
          <div className="mt-3 pt-3 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {PROFESSIONAL_CAPABILITIES.map((cap) => (
              <div
                key={cap}
                className="flex items-center gap-1.5 text-[11px] font-medium text-slate-700"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a8a]/75 shrink-0" />
                <span className="truncate">{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stage 5 — CTA */}
      <div className="relative z-10 mt-8 sm:mt-10 pt-2 lg:ml-auto lg:w-full lg:max-w-xl">
        <div data-gw-cta className="inline-flex flex-col items-start gap-2.5">
          <button
            type="button"
            onClick={onEnterProfessional}
            onFocus={() => onHoverWorld('professional')}
            className="lcdr-cta-pro group inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm font-semibold tracking-wide uppercase cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
          >
            <span>EXPLORE PROFESSIONAL MODE</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
          <span
            data-gw-micro
            className="text-xs font-medium text-slate-600 pl-1"
          >
            Enter the professional experience.
          </span>
        </div>
      </div>
    </section>
  )
}
