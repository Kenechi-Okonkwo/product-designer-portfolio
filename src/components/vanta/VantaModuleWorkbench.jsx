import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { vantaModules, paymentMixSample } from '../../data/vantaCaseStudy'
import VantaPhoneFrame from './VantaPhoneFrame'

const EASE_OUT = [0.23, 1, 0.32, 1]

function PaymentMixBar() {
  return (
    <div className="rounded-[14px] border border-[#E5E8E3] bg-white p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-[13.5px] font-semibold text-[#111111]">
          Sample daily payment channel mix
        </p>
        <span className="text-[12px] text-[#666666]">
          ₦300,000 illustrative total
        </span>
      </div>

      <div
        className="w-full h-3 rounded-full overflow-hidden flex gap-[2px] bg-[#EFEFEF]"
        role="img"
        aria-label="Illustrative payment breakdown: Bank Transfer 35%, Card 35%, Trade Credit 20%, Cash 10%"
      >
        {paymentMixSample.map(segment => (
          <span
            key={segment.label}
            style={{ width: `${segment.percent}%`, backgroundColor: segment.color }}
            className="h-full block first:rounded-l-full last:rounded-r-full"
          />
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        {paymentMixSample.map(segment => (
          <div key={segment.label} className="flex items-start gap-2">
            <span
              aria-hidden="true"
              style={{ backgroundColor: segment.color }}
              className="w-2.5 h-2.5 rounded-full mt-1 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[12.5px] font-medium text-[#111111] leading-tight">
                {segment.label}
              </p>
              <p className="text-[12px] text-[#666666] tabular-nums mt-0.5">
                {segment.percent}% · {segment.amount}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function VantaModuleWorkbench() {
  const [activeId, setActiveId] = useState(vantaModules[0].id)
  const reduceMotion = useReducedMotion()
  const activeModule = vantaModules.find(m => m.id === activeId) || vantaModules[0]

  const handleKeyDown = e => {
    const idx = vantaModules.findIndex(m => m.id === activeId)
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveId(vantaModules[(idx + 1) % vantaModules.length].id)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveId(vantaModules[(idx - 1 + vantaModules.length) % vantaModules.length].id)
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActiveId(vantaModules[0].id)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActiveId(vantaModules[vantaModules.length - 1].id)
    }
  }

  return (
    <section aria-labelledby="vanta-workbench-heading" className="space-y-6">
      <div className="max-w-[64ch]">
        <h2
          id="vanta-workbench-heading"
          className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111] mb-2"
        >
          Core features in action
        </h2>
        <p className="text-[15px] leading-[1.6] text-[#555555]">
          Explore how Vanta turns messy daily shop tasks into calm, repeatable mobile flows. Select an area to inspect the screens and key design choices.
        </p>
      </div>

      {/* Asymmetric Master-Detail Layout (distinct from Pulito's centered top tabs) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
        {/* Left vertical module rail (horizontal scroll on mobile) */}
        <div
          role="tablist"
          aria-label="Vanta Business modules"
          onKeyDown={handleKeyDown}
          className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 no-scrollbar"
        >
          {vantaModules.map(mod => {
            const isActive = mod.id === activeId
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                id={`vanta-tab-${mod.id}`}
                aria-selected={isActive}
                aria-controls={`vanta-panel-${mod.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(mod.id)}
                className={`pressable relative shrink-0 lg:shrink w-[220px] sm:w-[240px] lg:w-full text-left rounded-[16px] p-4 sm:p-5 border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  isActive
                    ? 'border-[#151922] text-white'
                    : 'border-[#EAEAEA] bg-white text-[#111111] hover:border-[#CFCFCF]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="vanta-module-indicator"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 460, damping: 38 }
                    }
                    className="absolute inset-0 rounded-[15px] bg-[#151922]"
                  />
                )}
                <div className="relative z-10 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold leading-tight">
                      {mod.title}
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        isActive ? 'text-[#B5C6AE]' : 'text-[#666666]'
                      }`}
                    >
                      {mod.tag}
                    </span>
                  </div>
                  <p
                    className={`text-[13px] leading-[1.45] ${
                      isActive ? 'text-white/80' : 'text-[#555555]'
                    }`}
                  >
                    {mod.shortDesc}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Right detail stage */}
        <div
          id={`vanta-panel-${activeModule.id}`}
          role="tabpanel"
          aria-labelledby={`vanta-tab-${activeModule.id}`}
          className="lg:col-span-8 rounded-[20px] bg-[#F3F5F1] border border-[#E3E8DF] p-5 sm:p-7 lg:p-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="space-y-6"
            >
              <div className="space-y-1.5 max-w-[65ch]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#111111]">
                    {activeModule.title}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#DCE3D7] text-[11.5px] font-medium text-[#3E5236]">
                    {activeModule.tag}
                  </span>
                </div>
                <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#444444]">
                  {activeModule.takeaway}
                </p>
              </div>

              {activeModule.showPaymentMix && <PaymentMixBar />}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-8 justify-items-center pt-1">
                {activeModule.screens.map(screen => (
                  <figure
                    key={screen.label}
                    className="w-full max-w-[262px] flex flex-col items-center text-center"
                  >
                    <VantaPhoneFrame
                      src={screen.src}
                      alt={screen.label}
                      mode={screen.mode}
                      backdropSrc={screen.backdropSrc}
                      className="w-full mb-3.5"
                    />
                    <figcaption className="space-y-1">
                      <p className="text-[13.5px] font-semibold text-[#111111]">
                        {screen.label}
                      </p>
                      <p className="text-[12.5px] leading-[1.5] text-[#555555]">
                        {screen.caption}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default VantaModuleWorkbench
