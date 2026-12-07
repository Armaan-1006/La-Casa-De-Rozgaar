import React from 'react'
import { GatewayLogo } from './GatewayLogo'
import type { ActiveWorld } from './ColourFusionBackground'

interface GatewayHeaderProps {
  activeWorld: ActiveWorld
  onSelectSection: (sectionId: string) => void
  onEnterHeist: () => void
  onEnterProfessional: () => void
}

/**
 * Shared Central Brand Header connecting both worlds without obstructing either heading
 * and without duplicating the internal application's sidebar or authentication bars.
 */
export const GatewayHeader: React.FC<GatewayHeaderProps> = ({
  activeWorld,
  onSelectSection,
  onEnterHeist,
  onEnterProfessional,
}) => {
  return (
    <header
      data-gw-header
      className="relative z-30 w-full px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6 pb-3"
    >
      <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4 rounded-2xl px-4 sm:px-6 py-3 border border-white/15 bg-slate-950/55 backdrop-blur-md shadow-[0_12px_40px_-12px_rgba(0,0,0,0.55)]">
        {/* Left operational status */}
        <div className="hidden md:flex items-center gap-2.5 text-[11px] lcdr-gateway-mono tracking-[0.18em] uppercase text-slate-300/85">
          <span
            className="inline-block w-2 h-2 rounded-full transition-colors duration-500"
            style={{
              backgroundColor:
                activeWorld === 'professional'
                  ? '#3b82f6'
                  : '#e12d48',
              boxShadow:
                activeWorld === 'professional'
                  ? '0 0 10px rgba(59,130,246,0.75)'
                  : '0 0 10px rgba(225,45,72,0.75)',
            }}
          />
          <span>GATEWAY // DUAL-MODE ENTRY</span>
        </div>

        {/* Central Folded Origami Brand Identity */}
        <div className="flex items-center justify-center">
          <GatewayLogo size="md" showTagline />
        </div>

        {/* Right section anchors + quick portal triggers */}
        <nav
          aria-label="Gateway navigation"
          className="flex items-center gap-2 sm:gap-4"
        >
          <div className="hidden xl:flex items-center gap-5 text-xs font-medium text-slate-200/80 mr-2">
            <button
              type="button"
              onClick={() => onSelectSection('gw-ecosystem')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Ecosystem
            </button>
            <button
              type="button"
              onClick={() => onSelectSection('gw-engine')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Intelligence Engine
            </button>
            <button
              type="button"
              onClick={() => onSelectSection('gw-capabilities')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Capabilities
            </button>
          </div>

          <button
            type="button"
            onClick={onEnterHeist}
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg text-[11px] lcdr-gateway-mono tracking-wider uppercase font-semibold text-[#f8ece0] bg-[#b3132b]/25 border border-[#b3132b]/55 hover:bg-[#b3132b]/45 transition-colors cursor-pointer"
          >
            Heist
          </button>
          <button
            type="button"
            onClick={onEnterProfessional}
            className="inline-flex items-center px-3 py-1.5 rounded-lg text-[11px] font-semibold tracking-wide text-slate-900 bg-white/95 hover:bg-white border border-slate-200 shadow-sm transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </nav>
      </div>
    </header>
  )
}
