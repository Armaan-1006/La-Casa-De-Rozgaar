import React from 'react'

interface GatewayLogoProps {
  size?: 'sm' | 'md' | 'lg'
  tone?: 'dual' | 'dark'
  showTagline?: boolean
  className?: string
}

/**
 * Central Brand Identity using the existing folded origami-paper emblem
 * (/images/la-casa-de-rozgaar-logo.png) so both visual worlds share one
 * unmistakable mark without replacing it with generic iconography.
 */
export const GatewayLogo: React.FC<GatewayLogoProps> = ({
  size = 'md',
  tone = 'dual',
  showTagline = true,
  className = '',
}) => {
  const iconDimensions =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11'

  const titleClasses =
    size === 'sm'
      ? 'text-xs sm:text-sm'
      : size === 'lg'
      ? 'text-base sm:text-lg'
      : 'text-sm sm:text-base'

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`${iconDimensions} relative rounded-xl overflow-hidden shrink-0 border shadow-lg transition-transform duration-300`}
        style={{
          background:
            tone === 'dark'
              ? 'linear-gradient(135deg, #111014 0%, #240a10 100%)'
              : 'linear-gradient(135deg, #120d11 0%, #1d2638 100%)',
          borderColor:
            tone === 'dark'
              ? 'rgba(179, 19, 43, 0.45)'
              : 'rgba(226, 232, 240, 0.35)',
          boxShadow:
            '0 10px 26px -6px rgba(0, 0, 0, 0.55), 0 0 18px rgba(179, 19, 43, 0.2)',
        }}
      >
        <img
          src="/images/la-casa-de-rozgaar-logo.png"
          alt="La Casa De Rozgaar folded origami emblem"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="text-left leading-none">
        <div
          className={`lcdr-gateway-display font-bold tracking-[0.14em] uppercase ${titleClasses} text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]`}
        >
          LA CASA DE <span className="text-[#e12d48]">ROZGAAR</span>
        </div>
        {showTagline && (
          <div className="lcdr-gateway-mono text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-slate-200/85 mt-1 drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
            THE HOUSE OF EMPLOYMENT
          </div>
        )}
      </div>
    </div>
  )
}
