import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import PulitoPhoneFrame from './PulitoPhoneFrame'
import {
  consumerGroups,
  vendorGroups,
  pairedComparisons,
} from '../../data/pulitoCaseStudy'

const EASE_OUT = [0.23, 1, 0.32, 1]

const perspectives = [
  { id: 'customer', label: 'Customer App' },
  { id: 'vendor', label: 'Vendor App' },
  { id: 'compare', label: 'Side-by-Side' },
]

function ScreenGroup({ group, accentClass }) {
  return (
    <div className="space-y-6">
      <div className="max-w-[65ch]">
        <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.015em] text-[#111111] mb-1.5">
          {group.title}
        </h3>
        <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#555555]">
          {group.summary}
        </p>
      </div>

      <div className="rounded-[20px] bg-[#F4F5F3] border border-[#E8EBE7] px-5 sm:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-9 justify-items-center">
          {group.screens.map(screen => (
            <figure
              key={screen.label}
              className="w-full max-w-[265px] flex flex-col items-center text-center"
            >
              <PulitoPhoneFrame
                src={screen.src}
                alt={screen.label}
                mode={screen.mode}
                backdropSrc={screen.backdropSrc}
                className="w-full mb-4"
              />
              <figcaption className="space-y-1">
                <p className={`text-[14px] font-semibold ${accentClass}`}>
                  {screen.label}
                </p>
                <p className="text-[13px] leading-[1.5] text-[#555555]">
                  {screen.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}

function SideBySideComparison() {
  return (
    <div className="space-y-8">
      {pairedComparisons.map(pair => (
        <div
          key={pair.id}
          className="rounded-[20px] border border-[#EAEAEA] bg-[#F8F8F7] p-6 sm:p-8 lg:p-10"
        >
          <div className="max-w-[66ch] mb-8">
            <h3 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.015em] text-[#111111] mb-1.5">
              {pair.title}
            </h3>
            <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#555555]">
              {pair.insight}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 justify-items-center max-w-[740px] mx-auto">
            <figure className="w-full max-w-[265px] flex flex-col items-center">
              <span className="mb-3 px-3 py-1 rounded-full bg-[#2E4632] text-white text-[11.5px] font-medium whitespace-nowrap">
                {pair.customer.label}
              </span>
              <PulitoPhoneFrame
                src={pair.customer.src}
                alt={pair.customer.label}
                mode={pair.customer.mode}
                className="w-full"
              />
            </figure>

            <figure className="w-full max-w-[265px] flex flex-col items-center">
              <span className="mb-3 px-3 py-1 rounded-full bg-[#FFF3BF] text-[#5E4604] border border-[#EBD682] text-[11.5px] font-medium whitespace-nowrap">
                {pair.vendor.label}
              </span>
              <PulitoPhoneFrame
                src={pair.vendor.src}
                alt={pair.vendor.label}
                mode={pair.vendor.mode}
                className="w-full"
              />
            </figure>
          </div>
        </div>
      ))}
    </div>
  )
}

function PulitoAppShowcase() {
  const [active, setActive] = useState('customer')
  const reduceMotion = useReducedMotion()

  const handleKeyDown = e => {
    const idx = perspectives.findIndex(p => p.id === active)
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActive(perspectives[(idx + 1) % perspectives.length].id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActive(perspectives[(idx - 1 + perspectives.length) % perspectives.length].id)
    }
  }

  return (
    <section aria-labelledby="pulito-showcase-heading" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="max-w-[58ch]">
          <h2
            id="pulito-showcase-heading"
            className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111] mb-2"
          >
            Explore both sides of the product
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#555555]">
            Switch between the consumer booking flow, the vendor operations app, or compare mirrored screens side by side.
          </p>
        </div>

        {/* Sliding segmented perspective switcher */}
        <div
          role="tablist"
          aria-label="Choose app perspective"
          onKeyDown={handleKeyDown}
          className="inline-flex self-start md:self-auto items-center p-1 rounded-full bg-[#EFEFEF] border border-[#E6E6E6]"
        >
          {perspectives.map(tab => {
            const isActive = active === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`pulito-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`pulito-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActive(tab.id)}
                className={`relative px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  isActive ? 'text-[#111111]' : 'text-[#555555] hover:text-[#111111]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="pulito-perspective-pill"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 460, damping: 36 }
                    }
                    className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          id={`pulito-panel-${active}`}
          role="tabpanel"
          aria-labelledby={`pulito-tab-${active}`}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="space-y-12"
        >
          {active === 'customer' &&
            consumerGroups.map(group => (
              <ScreenGroup
                key={group.id}
                group={group}
                accentClass="text-[#2E4632]"
              />
            ))}

          {active === 'vendor' &&
            vendorGroups.map(group => (
              <ScreenGroup
                key={group.id}
                group={group}
                accentClass="text-[#111111]"
              />
            ))}

          {active === 'compare' && <SideBySideComparison />}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}

export default PulitoAppShowcase
