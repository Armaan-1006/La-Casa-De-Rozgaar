import React from 'react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import type { ActiveWorld } from './ColourFusionBackground'

interface HeistWorldProps {
  activeWorld: ActiveWorld
  onHoverWorld: (world: ActiveWorld) => void
  onEnterHeist: () => void
}

const HEIST_OPERATIONS = [
  { code: 'OP-01', name: 'MARKET INTELLIGENCE' },
  { code: 'OP-02', name: 'SKILL HEIST' },
  { code: 'OP-03', name: 'SECURE ASSESSMENT' },
  { code: 'OP-04', name: 'SIMULATION VAULT' },
  { code: 'OP-05', name: 'CAREER INTELLIGENCE' },
]

/**
 * Left Environment — HEIST MODE.
 * Atmospheric classified intelligence operation with fine tactical lines,
 * warm ivory & crimson typography, and entry into the existing 3D briefcase experience.
 */
export const HeistWorld: React.FC<HeistWorldProps> = ({
  activeWorld,
  onHoverWorld,
  onEnterHeist,
}) => {
  const isFocused = activeWorld === 'heist'

  return (
    <section
      aria-label="Heist Mode Entry"
      data-active={isFocused ? 'true' : 'false'}
      onMouseEnter={() => onHoverWorld('heist')}
      onMouseLeave={() => onHoverWorld('neutral')}
      onTouchStart={() => onHoverWorld('heist')}
      className="lcdr-gateway-world-heist relative flex flex-col justify-between px-6 sm:px-10 lg:px-14 xl:px-16 py-10 sm:py-12 lg:py-16 transition-opacity duration-500"
      style={{
        opacity: activeWorld === 'professional' ? 0.86 : 1,
      }}
    >
      {/* Subtle tactical framing lines */}
      <div
        className="pointer-events-none hidden lg:block absolute top-8 left-8 w-16 h-16 border-l border-t transition-colors duration-500"
        style={{
          borderColor: isFocused
            ? 'rgba(225, 45, 72, 0.55)'
            : 'rgba(179, 19, 43, 0.28)',
        }}
      />

      <div className="relative z-10 max-w-xl">
        {/* Tactical operational classification */}
        <div
          data-gw-bridge-tag
          className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border mb-6 transition-all duration-500"
          style={{
            backgroundColor: isFocused
              ? 'rgba(179, 19, 43, 0.22)'
              : 'rgba(58, 13, 19, 0.45)',
            borderColor: isFocused
              ? 'rgba(244, 63, 94, 0.5)'
              : 'rgba(179, 19, 43, 0.35)',
          }}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-[#e12d48]" aria-hidden="true" />
          <span className="lcdr-gateway-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#f2e9dc]/90">
            HEIST MODE // CLASSIFIED BRIEFING
          </span>
        </div>

        {/* Main Heading */}
        <h1
          data-gw-heading="heist"
          className="lcdr-gateway-display text-[34px] sm:text-5xl lg:text-6xl xl:text-[68px] font-bold uppercase tracking-tight leading-[0.95]"
        >
          <span className="block lcdr-gateway-heist-heading">
            THE HEIST
          </span>
          <span className="block lcdr-gateway-heist-heading-accent mt-1">
            BEGINS HERE.
          </span>
        </h1>

        {/* Primary Description (Stage 4) */}
        <p
          data-gw-desc
          className="mt-5 text-base sm:text-lg font-medium text-[#f2e9dc]/95 leading-relaxed max-w-lg"
        >
          Your career is a mission. Your skills are your strategy. Intelligence is your advantage.
        </p>

        {/* Supporting Copy (Stage 4 staggered) */}
        <p
          data-gw-support
          className="mt-3 text-sm sm:text-[15px] text-[#f2e9dc]/75 leading-relaxed max-w-lg"
        >
          Explore market intelligence, uncover hidden skill gaps, simulate your professional growth and plan your next move with La Casa De Rozgaar.
        </p>

        {/* Classified Operational Capabilities */}
        <div className="mt-7 pt-5 border-t border-[#b3132b]/25">
          <div className="lcdr-gateway-mono text-[10px] tracking-[0.22em] uppercase text-[#b89b5e] mb-3">
            ACTIVE DOSSIER MODULES
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
            {HEIST_OPERATIONS.map((op) => (
              <li
                key={op.code}
                data-gw-cap-item
                className="flex items-center gap-2 text-xs lcdr-gateway-mono transition-colors duration-300"
                style={{
                  color: isFocused
                    ? 'rgba(248, 240, 230, 0.94)'
                    : 'rgba(242, 233, 220, 0.76)',
                }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-300"
                  style={{
                    backgroundColor: '#e12d48',
                    transform: isFocused ? 'scale(1.25)' : 'scale(1)',
                  }}
                />
                <span className="text-[#e12d48] font-semibold">{op.code}</span>
                <span className="text-[#f2e9dc]/45">//</span>
                <span className="truncate">{op.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stage 5 — CTA */}
      <div className="relative z-10 mt-8 sm:mt-10 pt-2">
        <div data-gw-cta className="inline-flex flex-col items-start gap-2.5">
          <button
            type="button"
            onClick={onEnterHeist}
            onFocus={() => onHoverWorld('heist')}
            className="lcdr-cta-heist group inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-xs sm:text-sm lcdr-gateway-mono font-bold tracking-[0.16em] uppercase cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
          >
            <span>ENTER THE HEIST</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
          <span
            data-gw-micro
            className="lcdr-gateway-mono text-[11px] tracking-[0.14em] text-[#f2e9dc]/65 pl-1"
          >
            Step inside the operation.
          </span>
        </div>
      </div>
    </section>
  )
}
