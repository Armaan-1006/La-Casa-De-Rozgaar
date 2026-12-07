import React, { useEffect, useRef, useState } from 'react'
import './gateway.css'
import { DualWorldHero } from './DualWorldHero'
import { EcosystemSection } from './EcosystemSection'
import { IntelligenceEngineSection } from './IntelligenceEngineSection'
import { FeatureShowcase } from './FeatureShowcase'
import { GatewayFooter } from './GatewayFooter'

export interface GatewayLandingPageProps {
  onEnterHeist: () => void
  onEnterProfessional: () => void
}

/**
 * La Casa De Rozgaar — Dual-World Gateway Landing Page.
 * Isolated public entry module presenting Heist Mode and Professional Mode
 * on one continuous blurred colour-fusion canvas, followed by unified
 * product storytelling and direct routing into existing destinations.
 */
export const GatewayLandingPage: React.FC<GatewayLandingPageProps> = ({
  onEnterHeist,
  onEnterProfessional,
}) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const [awakened, setAwakened] = useState(false)
  const [exitingTo, setExitingTo] = useState<'heist' | 'professional' | null>(null)
  const exitTimerRef = useRef<number | null>(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    let cancelled = false
    let cleanup = () => {}

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setAwakened(true)
      return
    }

    ;(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (cancelled || !rootRef.current) return
      gsap.registerPlugin(ScrollTrigger)

      const ctx = gsap.context(() => {
        // Stage 1 & 2: Initial atmosphere -> Colour awakening
        const introTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
        })

        introTl
          .fromTo(
            '[data-gw-header]',
            { opacity: 0, y: -14 },
            { opacity: 1, y: 0, duration: 0.55 },
            0.05
          )
          .add(() => {
            setAwakened(true)
          }, 0.2)
          .fromTo(
            '[data-gw-bridge-tag]',
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
            0.35
          )
          // Stage 3: Main headings glow reveal
          .fromTo(
            '[data-gw-heading]',
            { opacity: 0, y: 22, scale: 0.985 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.72,
              stagger: 0.14,
              ease: 'power2.out',
            },
            0.55
          )
          // Stage 4: Supporting descriptions & capability indicators
          .fromTo(
            '[data-gw-desc]',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.52, stagger: 0.12 },
            0.98
          )
          .fromTo(
            '[data-gw-support]',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 },
            1.14
          )
          .fromTo(
            '[data-gw-cap-item]',
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.42, stagger: 0.05 },
            1.28
          )
          // Stage 5: Primary CTAs & microcopy
          .fromTo(
            '[data-gw-cta]',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.52, stagger: 0.12 },
            1.48
          )
          .fromTo(
            '[data-gw-micro]',
            { opacity: 0 },
            { opacity: 1, duration: 0.4, stagger: 0.1 },
            1.66
          )

        // Scroll-triggered product storytelling sections (native browser scroll)
        gsap.utils.toArray<HTMLElement>('[data-gw-reveal]').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          )
        })

        const pipelineSteps = gsap.utils.toArray<HTMLElement>('[data-gw-pipeline-step]')
        if (pipelineSteps.length > 0) {
          gsap.fromTo(
            pipelineSteps,
            { opacity: 0, x: -18 },
            {
              opacity: 1,
              x: 0,
              duration: 0.45,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: pipelineSteps[0],
                start: 'top 86%',
                once: true,
              },
            }
          )
        }

        requestAnimationFrame(() => {
          ScrollTrigger.refresh()
        })
      }, rootRef)

      cleanup = () => {
        ctx.revert()
      }
    })()

    return () => {
      cancelled = true
      cleanup()
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current)
      }
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const triggerPortalExit = (target: 'heist' | 'professional') => {
    if (exitingTo) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const navigateNow = () => {
      if (target === 'heist') {
        onEnterHeist()
      } else {
        onEnterProfessional()
      }
    }

    if (prefersReduced) {
      navigateNow()
      return
    }

    setExitingTo(target)
    exitTimerRef.current = window.setTimeout(navigateNow, 260)
  }

  return (
    <div ref={rootRef} className="lcdr-gateway">
      <DualWorldHero
        awakened={awakened}
        onEnterHeist={() => triggerPortalExit('heist')}
        onEnterProfessional={() => triggerPortalExit('professional')}
        onSelectSection={scrollToSection}
      />

      <EcosystemSection />

      <IntelligenceEngineSection />

      <FeatureShowcase
        onEnterHeist={() => triggerPortalExit('heist')}
        onEnterProfessional={() => triggerPortalExit('professional')}
      />

      <GatewayFooter
        onEnterHeist={() => triggerPortalExit('heist')}
        onEnterProfessional={() => triggerPortalExit('professional')}
      />

      {/* Scoped portal transition veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
        style={{
          opacity: exitingTo ? 1 : 0,
          background:
            exitingTo === 'heist'
              ? 'radial-gradient(circle at 50% 50%, #2a090e 0%, #09080a 75%)'
              : 'radial-gradient(circle at 50% 50%, #172554 0%, #0b0d14 75%)',
        }}
      />
    </div>
  )
}

export default GatewayLandingPage
