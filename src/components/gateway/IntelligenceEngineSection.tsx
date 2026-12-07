import React, { useState } from 'react'
import { ArrowDown, ArrowRight, Database, Layers, LineChart, Sparkles } from 'lucide-react'

interface PipelineStage {
  id: string
  step: string
  label: string
  summary: string
  tag: string
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'market-data',
    step: '01',
    label: 'PERMITTED MARKET DATA',
    summary:
      'Ingests authorized labor market feeds, role listings, compensation distributions, and domain taxonomies.',
    tag: 'SOURCE LAYER',
  },
  {
    id: 'ingestion',
    step: '02',
    label: 'DATA INGESTION',
    summary:
      'Structures multi-format occupational signals and candidate competency telemetry into consistent pipelines.',
    tag: 'COLLECTION',
  },
  {
    id: 'cleaning',
    step: '03',
    label: 'DATA CLEANING',
    summary:
      'Removes duplicate noise, resolves regional anomalies, and validates completeness before modeling.',
    tag: 'HYGIENE',
  },
  {
    id: 'normalization',
    step: '04',
    label: 'SKILL NORMALIZATION',
    summary:
      'Applies Natural Language Processing and Canonical Skill Normalization to unify synonyms and map skill co-occurrence.',
    tag: 'NLP & GRAPH',
  },
  {
    id: 'market-intel',
    step: '05',
    label: 'MARKET INTELLIGENCE',
    summary:
      'Synthesizes Role Intelligence, Compensation Analysis, and skill demand velocity across industries.',
    tag: 'BENCHMARKS',
  },
  {
    id: 'predictive',
    step: '06',
    label: 'PREDICTIVE ANALYTICS',
    summary:
      'Runs Predictive Modelling and What-If Simulation to project skill trajectories and hiring vs. upskilling scenarios.',
    tag: 'FORECASTING',
  },
  {
    id: 'decisions',
    step: '07',
    label: 'ACTIONABLE INSIGHTS',
    summary:
      'Delivers explainable Career Intelligence, Skill Gap diagnostics, and Workforce Decision Support.',
    tag: 'EXECUTION',
  },
]

const ENGINE_CAPABILITIES = [
  {
    title: 'Natural Language Processing',
    detail: 'Extracts structured competencies and role intent from unstructured market descriptions.',
  },
  {
    title: 'Canonical Skill Normalization',
    detail: 'Maps fragmented skill labels into a unified canonical skill taxonomy.',
  },
  {
    title: 'Skill Co-occurrence',
    detail: 'Identifies adjacent technical clusters that commonly travel together in high-demand roles.',
  },
  {
    title: 'Compensation Analysis',
    detail: 'Evaluates salary percentiles and regional multipliers against verified capability profiles.',
  },
  {
    title: 'Role Intelligence',
    detail: 'Defines competency blueprints, seniority bands, and realistic transition pathways.',
  },
  {
    title: 'Predictive Modelling',
    detail: 'Projects emerging capability demand and potential skill obsolescence horizons.',
  },
  {
    title: 'What-If Simulation',
    detail: 'Models career progression outcomes and employer hire-versus-upskill trade-offs.',
  },
  {
    title: 'Workforce Decision Support',
    detail: 'Translates analytical signals into concrete hiring, assessment, and learning priorities.',
  },
]

/**
 * Section B — Intelligence Engine: From Raw Data to Real Decisions.
 * Presents the 7-stage analytical pipeline with scroll-triggered storytelling
 * and interactive stage inspection.
 */
export const IntelligenceEngineSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(3)
  const activeStage = PIPELINE_STAGES[selectedIndex]

  return (
    <section
      id="gw-engine"
      aria-labelledby="gw-engine-heading"
      className="relative py-20 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-14 bg-gradient-to-b from-[#0b0b10] via-[#101320] to-[#f4f7fb] text-white overflow-hidden"
    >
      <div className="relative z-10 max-w-[1360px] mx-auto">
        {/* Heading */}
        <div data-gw-reveal className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-400/30 bg-blue-500/10 mb-5">
            <Database className="w-3.5 h-3.5 text-blue-300" aria-hidden="true" />
            <span className="lcdr-gateway-mono text-[10px] tracking-[0.22em] uppercase text-blue-200">
              ANALYTICAL PIPELINE
            </span>
          </div>

          <h2
            id="gw-engine-heading"
            className="lcdr-gateway-display text-3xl sm:text-5xl lg:text-[54px] font-bold uppercase tracking-tight leading-[1.02]"
          >
            FROM RAW DATA TO{' '}
            <span className="text-[#60a5fa]">REAL DECISIONS.</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Every recommendation across La Casa De Rozgaar is powered by a structured seven-stage intelligence pipeline built for both career planning and workforce strategy.
          </p>
        </div>

        {/* 7-Stage Pipeline + Active Inspector */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vertical Flowing Pipeline */}
          <div className="lg:col-span-6 space-y-2.5">
            {PIPELINE_STAGES.map((stage, idx) => {
              const isSelected = idx === selectedIndex
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    data-gw-pipeline-step
                    onClick={() => setSelectedIndex(idx)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full text-left rounded-xl px-4 sm:px-5 py-3.5 border transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900/95 border-blue-400/70 shadow-[0_14px_34px_-14px_rgba(59,130,246,0.55)] translate-x-1'
                        : 'bg-slate-950/65 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`lcdr-gateway-mono text-xs font-bold px-2 py-1 rounded ${
                          isSelected
                            ? 'bg-blue-500 text-white'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="lcdr-gateway-mono text-xs sm:text-sm font-semibold tracking-wider text-white truncate">
                        {stage.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="hidden sm:inline lcdr-gateway-mono text-[10px] tracking-widest uppercase text-slate-400">
                        {stage.tag}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected ? 'text-blue-400 translate-x-0.5' : 'text-slate-500'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {idx < PIPELINE_STAGES.length - 1 && (
                    <div className="flex justify-start pl-7 py-0.5" aria-hidden="true">
                      <ArrowDown className="w-3.5 h-3.5 text-blue-400/55" />
                    </div>
                  )}
                </React.Fragment>
              )
            })}
          </div>

          {/* Right Panel: Selected Stage Detail + 8 Platform Capabilities */}
          <div className="lg:col-span-6 space-y-6">
            {/* Stage Detail Card */}
            <div
              data-gw-reveal
              className="rounded-2xl p-6 sm:p-7 border border-blue-400/30 bg-slate-950/85 backdrop-blur-md shadow-xl"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="lcdr-gateway-mono text-[11px] tracking-[0.2em] uppercase text-blue-300">
                  STAGE {activeStage.step} // {activeStage.tag}
                </span>
                <Sparkles className="w-4 h-4 text-blue-400" aria-hidden="true" />
              </div>
              <h3 className="lcdr-gateway-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                {activeStage.label}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeStage.summary}
              </p>

              {/* Progress bar across 7 stages */}
              <div className="mt-5 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-[10px] lcdr-gateway-mono uppercase text-slate-400 mb-2">
                  <span>PIPELINE PROGRESSION</span>
                  <span>
                    {selectedIndex + 1} / {PIPELINE_STAGES.length}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#e12d48] via-[#8b5cf6] to-[#3b82f6] transition-all duration-300"
                    style={{
                      width: `${((selectedIndex + 1) / PIPELINE_STAGES.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Platform Intelligence Capabilities Grid */}
            <div
              data-gw-reveal
              className="rounded-2xl p-6 sm:p-7 border border-slate-200/80 bg-white/95 text-slate-900 shadow-xl"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#1e3a8a]" aria-hidden="true" />
                  <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#1e3a8a]">
                    PLATFORM INTELLIGENCE CAPABILITIES
                  </span>
                </div>
                <LineChart className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ENGINE_CAPABILITIES.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-xl p-3.5 border border-slate-200 bg-slate-50/80 hover:border-blue-300 hover:bg-white transition-colors"
                  >
                    <h4 className="text-xs sm:text-sm font-semibold text-slate-900">
                      {cap.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {cap.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
