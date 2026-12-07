import React from 'react'
import { GatewayLogo } from './GatewayLogo'

interface GatewayFooterProps {
  onEnterHeist: () => void
  onEnterProfessional: () => void
}

export const GatewayFooter: React.FC<GatewayFooterProps> = ({
  onEnterHeist,
  onEnterProfessional,
}) => {
  return (
    <footer className="bg-[#08080b] text-slate-300 border-t border-white/10 px-6 sm:px-10 lg:px-14 py-10">
      <div className="max-w-[1360px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <GatewayLogo size="sm" tone="dark" showTagline />
          <p className="text-xs text-slate-400 max-w-md">
            Two visual identities, one workforce & talent intelligence platform.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <button
            type="button"
            onClick={onEnterHeist}
            className="lcdr-gateway-mono uppercase tracking-wider text-[#f2e9dc]/80 hover:text-[#f43f5e] transition-colors cursor-pointer"
          >
            Enter the Heist
          </button>
          <span className="text-slate-600" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={onEnterProfessional}
            className="font-medium text-slate-200 hover:text-blue-400 transition-colors cursor-pointer"
          >
            Explore Professional Mode
          </button>
        </div>
      </div>
    </footer>
  )
}
