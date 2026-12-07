import React from 'react'

export type ActiveWorld = 'neutral' | 'heist' | 'professional'

interface ColourFusionBackgroundProps {
  activeWorld: ActiveWorld
  awakened: boolean
}

/**
 * Signature Blurred Colour Fusion Canvas.
 * Renders one continuous dual-atmosphere gradient where deep black/burgundy/crimson
 * on the left (or top on mobile) gradually diffuses into muted slate/steel-blue/off-white
 * on the right (or bottom on mobile) without any sharp vertical border or hard split.
 */
export const ColourFusionBackground: React.FC<ColourFusionBackgroundProps> = ({
  activeWorld,
  awakened,
}) => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Base continuous colour-fusion gradient */}
      <div
        className="lcdr-gateway-fusion-base"
        data-gw-awakening
        style={{
          opacity: awakened ? 1 : 0.42,
        }}
      />

      {/* Left Heist atmosphere: deep crimson + burgundy diffusion */}
      <div
        className="lcdr-gateway-orb lcdr-gateway-orb--crimson"
        data-gw-orb-left
        style={{ opacity: awakened ? 0.92 : 0.35 }}
      />
      <div
        className="lcdr-gateway-orb lcdr-gateway-orb--burgundy lcdr-gateway-ambient-drift"
        data-gw-orb-left
        style={{ opacity: awakened ? 0.88 : 0.28 }}
      />

      {/* Central Blurred Fusion Cloud: muted lavender/slate optical bridge */}
      <div
        className="lcdr-gateway-orb lcdr-gateway-orb--fusion"
        data-gw-orb-center
        style={{ opacity: awakened ? 0.94 : 0.22 }}
      />

      {/* Right Professional atmosphere: cool off-white + steel-blue/navy diffusion */}
      <div
        className="lcdr-gateway-orb lcdr-gateway-orb--steel"
        data-gw-orb-right
        style={{ opacity: awakened ? 0.95 : 0.4 }}
      />
      <div
        className="lcdr-gateway-orb lcdr-gateway-orb--navy lcdr-gateway-ambient-drift"
        data-gw-orb-right
        style={{ opacity: awakened ? 0.88 : 0.3 }}
      />

      {/* Subtle atmospheric textures scoped strictly to their native halves */}
      <div
        className="absolute inset-y-0 left-0 w-full lg:w-[56%] h-[52%] lg:h-full lcdr-gateway-heist-grid transition-opacity duration-700"
        style={{
          opacity: activeWorld === 'heist' ? 0.55 : awakened ? 0.32 : 0.12,
        }}
      />
      <div
        className="absolute inset-y-0 right-0 bottom-0 top-auto lg:top-0 w-full lg:w-[56%] h-[52%] lg:h-full lcdr-gateway-pro-grid transition-opacity duration-700"
        style={{
          opacity: activeWorld === 'professional' ? 0.68 : awakened ? 0.42 : 0.16,
        }}
      />

      {/* Fine film / paper grain concentrated gently over the dark world */}
      <div
        className="absolute inset-y-0 left-0 w-full lg:w-[60%] h-[55%] lg:h-full lcdr-gateway-grain"
        style={{
          maskImage:
            'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 65%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 65%, transparent 100%)',
        }}
      />

      {/* Seamless lower atmospheric descent into EcosystemSection (#0b0b10) */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-40 lg:h-44"
        style={{
          background:
            'linear-gradient(180deg, rgba(11, 11, 16, 0) 0%, rgba(16, 15, 24, 0.36) 44%, rgba(11, 11, 16, 0.82) 78%, #0b0b10 100%)',
        }}
      />
    </div>
  )
}
