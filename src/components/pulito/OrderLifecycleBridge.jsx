import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { HiUser, HiTruck, HiBuildingStorefront } from 'react-icons/hi2'
import { orderLifecycle } from '../../data/pulitoCaseStudy'

const EASE_OUT = [0.23, 1, 0.32, 1]

const ownerMeta = {
  Customer: {
    icon: HiUser,
    className: 'bg-[#F3F5F2] text-[#2E4632] border-[#D7E0D5]',
  },
  Rider: {
    icon: HiTruck,
    className: 'bg-[#FFF8DE] text-[#7A5B06] border-[#F0DE96]',
  },
  Vendor: {
    icon: HiBuildingStorefront,
    className: 'bg-[#F2F2F2] text-[#111111] border-[#E0E0E0]',
  },
}

function OrderLifecycleBridge() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const activeStage = orderLifecycle[activeIndex]
  const OwnerIcon = ownerMeta[activeStage.owner].icon

  const handleKeyDown = e => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveIndex(prev => (prev + 1) % orderLifecycle.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveIndex(prev => (prev - 1 + orderLifecycle.length) % orderLifecycle.length)
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActiveIndex(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActiveIndex(orderLifecycle.length - 1)
    }
  }

  return (
    <section
      aria-labelledby="pulito-lifecycle-heading"
      className="rounded-[20px] border border-[#EAEAEA] bg-[#FAFAFA] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-[60ch]">
          <h2
            id="pulito-lifecycle-heading"
            className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.22] text-[#111111] mb-2"
          >
            One shared order state machine
          </h2>
          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#555555]">
            Select any stage to see how a single laundry ticket translates across the Customer timeline, delivery handoff, and Vendor operations queue.
          </p>
        </div>

        <span
          className={`self-start md:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12.5px] font-medium whitespace-nowrap ${ownerMeta[activeStage.owner].className}`}
        >
          <OwnerIcon size={14} aria-hidden="true" />
          <span>Owned by {activeStage.owner}</span>
        </span>
      </div>

      {/* Horizontal scrollable 8-stage stepper */}
      <div
        role="tablist"
        aria-label="Order lifecycle stages"
        onKeyDown={handleKeyDown}
        className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
      >
        {orderLifecycle.map((stage, idx) => {
          const isActive = idx === activeIndex
          const isPast = idx < activeIndex
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="pulito-lifecycle-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              className={`pressable relative shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-1 ${
                isActive
                  ? 'bg-[#2E4632] text-white border-[#2E4632]'
                  : isPast
                  ? 'bg-[#F3F5F2] text-[#2E4632] border-[#D7E0D5] hover:bg-[#E7ECE5]'
                  : 'bg-white text-[#555555] border-[#E5E5E5] hover:border-[#BDBDBD] hover:text-[#111111]'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full text-[11px] font-semibold inline-flex items-center justify-center tabular-nums ${
                  isActive
                    ? 'bg-[#F2C400] text-[#111111]'
                    : isPast
                    ? 'bg-[#2E4632]/15 text-[#2E4632]'
                    : 'bg-[#F0F0F0] text-[#666666]'
                }`}
              >
                {idx + 1}
              </span>
              <span>{stage.label}</span>
            </button>
          )
        })}
      </div>

      {/* Synchronized Customer ↔ Vendor detail panel */}
      <div
        id="pulito-lifecycle-panel"
        role="tabpanel"
        aria-live="polite"
        className="rounded-[16px] bg-white border border-[#EAEAEA] overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#EAEAEA]"
          >
            <div className="p-5 sm:p-6">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#2E4632] mb-2">
                <HiUser size={14} aria-hidden="true" />
                <span>Customer App</span>
              </div>
              <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#333333]">
                {activeStage.customerSees}
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#8F6B0A] mb-2">
                <HiBuildingStorefront size={14} aria-hidden="true" />
                <span>Vendor App</span>
              </div>
              <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#333333]">
                {activeStage.vendorSees}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default OrderLifecycleBridge
