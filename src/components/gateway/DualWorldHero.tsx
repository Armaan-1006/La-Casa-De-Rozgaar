import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import {
  ColourFusionBackground,
  type ActiveWorld,
} from './ColourFusionBackground'
import { GatewayHeader } from './GatewayHeader'
import { HeistWorld } from './HeistWorld'
import { ProfessionalWorld } from './ProfessionalWorld'

interface DualWorldHeroProps {
  awakened: boolean
  onEnterHeist: () => void
  onEnterProfessional: () => void
  onSelectSection: (sectionId: string) => void
}

/**
 * Dual-World Continuous Hero.
 * Desktop: side-by-side worlds coexisting on one continuous blurred colour-fusion canvas.
 * Mobile/Tablet (<1024px): stacked vertically with a soft horizontal blurred fusion zone.
 */
export const DualWorldHero: React.FC<DualWorldHeroProps> = ({
  awakened,
  onEnterHeist,
  onEnterProfessional,
  onSelectSection,
}) => {
  const [activeWorld, setActiveWorld] = useState<ActiveWorld>('neutral')

  return (
    <div
      className="lcdr-gateway-fusion-canvas relative min-h-screen flex flex-col justify-between overflow-hidden"
      data-active-world={activeWorld}
    >
      <ColourFusionBackground activeWorld={activeWorld} awakened={awakened} />

      {/* Shared Header with Folded Origami Brand Identity */}
      <GatewayHeader
        activeWorld={activeWorld}
        onSelectSection={onSelectSection}
        onEnterHeist={onEnterHeist}
        onEnterProfessional={onEnterProfessional}
      />

      {/* Core Concept Banner — Two Worlds. Two Identities. One Intelligence Ecosystem. */}
      <div
        data-gw-bridge-tag
        className="relative z-20 px-4 sm:px-8 pt-2 pb-1 text-center"
      >
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-950/55 border border-white/15 backdrop-blur-md shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#e12d48]" />
          <span className="lcdr-gateway-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-slate-100/90">
            TWO WORLDS. TWO IDENTITIES. ONE INTELLIGENCE ECOSYSTEM.
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
        </div>
      </div>

      {/* Continuous Dual-World Canvas */}
      <main className="relative z-20 flex-1 w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
        <HeistWorld
          activeWorld={activeWorld}
          onHoverWorld={setActiveWorld}
          onEnterHeist={onEnterHeist}
        />

        {/* Mobile/Tablet soft horizontal fusion bridge indicator */}
        <div
          aria-hidden="true"
          className="lg:hidden relative h-12 flex items-center justify-center pointer-events-none"
        >
          <div className="px-3.5 py-1 rounded-full bg-slate-900/65 border border-white/20 backdrop-blur-md text-[10px] lcdr-gateway-mono tracking-[0.22em] uppercase text-white/90">
            SAME INTELLIGENCE · CHOOSE YOUR LENS
          </div>
        </div>

        <ProfessionalWorld
          activeWorld={activeWorld}
          onHoverWorld={setActiveWorld}
          onEnterProfessional={onEnterProfessional}
        />
      </main>

      {/* Scroll cue into product explanation */}
      <div className="relative z-20 pb-10 sm:pb-12 pt-3 flex justify-center">
        <button
          type="button"
          onClick={() => onSelectSection('gw-ecosystem')}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/60 border border-white/15 backdrop-blur-md text-[11px] lcdr-gateway-mono tracking-[0.16em] uppercase text-slate-100/90 hover:text-white hover:border-white/35 transition-all cursor-pointer"
        >
          <span>EXPLORE THE PLATFORM</span>
          <ChevronDown
            className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  )
}
