import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'
import { tmDeckFlows } from '../../data/tripMatchCaseStudy'
import RealisticIPhone from './RealisticIPhone'

const EASE_OUT = [0.23, 1, 0.32, 1]

function TripMatchDeck() {
  const [flowId, setFlowId] = useState(tmDeckFlows[0].id)
  const [focusIdx, setFocusIdx] = useState(1)
  const reduceMotion = useReducedMotion()

  const activeFlow = tmDeckFlows.find(f => f.id === flowId) || tmDeckFlows[0]

  const switchFlow = id => {
    setFlowId(id)
    setFocusIdx(1)
  }

  const handleStep = dir => {
    setFocusIdx(prev => (prev + dir + activeFlow.screens.length) % activeFlow.screens.length)
  }

  const handleKeyDown = e => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleStep(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handleStep(-1)
    }
  }

  return (
    <section
      aria-labelledby="tm-deck-heading"
      className="rounded-[26px] bg-[#F2F6FF] border border-[#DCE6FA] px-5 sm:px-10 lg:px-12 py-10 sm:py-14 overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-[54ch] space-y-2">
          <h2
            id="tm-deck-heading"
            className="text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.15] text-[#09183D]"
          >
            Interactive angled deck
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#354B7A]">
            Switch flows or tap a flanking iPhone to swing it front and center.
          </p>
        </div>

        {/* Flow tabs with shared sliding indicator */}
        <div
          role="tablist"
          aria-label="TripMatch flow categories"
          className="inline-flex self-start lg:self-auto items-center p-1 rounded-full bg-white border border-[#D7E2FA] shadow-sm"
        >
          {tmDeckFlows.map(flow => {
            const isActive = flow.id === flowId
            return (
              <button
                key={flow.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => switchFlow(flow.id)}
                className={`relative px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2364EA] ${
                  isActive ? 'text-white' : 'text-[#354B7A] hover:text-[#09183D]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="tm-deck-pill"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 450, damping: 36 }
                    }
                    className="absolute inset-0 rounded-full bg-[#2364EA]"
                  />
                )}
                <span className="relative z-10">{flow.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 3D Perspective Fan Stage */}
      <div
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-label={`${activeFlow.label} angled phone showcase (use left and right arrow keys)`}
        className="relative flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2364EA] rounded-[20px]"
      >
        <div
          className="relative w-full h-[470px] sm:h-[540px] flex items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          <AnimatePresence mode="sync">
            {activeFlow.screens.map((screen, idx) => {
              // Relative slot: -1 (left), 0 (center), 1 (right)
              let offset = idx - focusIdx
              if (offset === 2) offset = -1
              if (offset === -2) offset = 1

              const isCenter = offset === 0
              const targetX = offset * 175
              const targetRotateY = offset * -18
              const targetRotateZ = offset * 7
              const targetScale = isCenter ? 1 : 0.82
              const targetOpacity = isCenter ? 1 : 0.72
              const targetZIndex = isCenter ? 20 : 10

              return (
                <motion.button
                  key={`${activeFlow.id}-${screen.title}`}
                  type="button"
                  onClick={() => setFocusIdx(idx)}
                  aria-label={`Focus ${screen.title} screen`}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.9, x: targetX * 1.15, rotateZ: targetRotateZ }
                  }
                  animate={
                    reduceMotion
                      ? {
                          opacity: targetOpacity,
                          x: offset * 155,
                          scale: targetScale,
                        }
                      : {
                          opacity: targetOpacity,
                          x: targetX,
                          scale: targetScale,
                          rotateY: targetRotateY,
                          rotateZ: targetRotateZ,
                          y: isCenter ? -6 : 16,
                        }
                  }
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={
                    reduceMotion
                      ? { duration: 0.15 }
                      : { type: 'spring', stiffness: 260, damping: 26, mass: 0.9 }
                  }
                  style={{ zIndex: targetZIndex, transformStyle: 'preserve-3d' }}
                  className="absolute w-[198px] sm:w-[238px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2364EA] rounded-[34px]"
                >
                  <RealisticIPhone
                    src={screen.src}
                    alt={screen.alt}
                    darkShadow={false}
                  />
                </motion.button>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Caption + Arrow Controls */}
        <div className="w-full max-w-[680px] flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#D8E3FA]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFlow.id}-${focusIdx}`}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="space-y-1"
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#2364EA]">
                {activeFlow.label} · {activeFlow.screens[focusIdx].title}
              </p>
              <p className="text-[15.5px] font-semibold text-[#09183D]">
                {activeFlow.headline}
              </p>
              <p className="text-[13.5px] leading-[1.55] text-[#42588A]">
                {activeFlow.caption}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous screen"
              className="pressable w-10 h-10 rounded-full bg-white border border-[#D4DFF7] hover:border-[#2364EA] text-[#09183D] flex items-center justify-center"
            >
              <HiChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next screen"
              className="pressable w-10 h-10 rounded-full bg-[#2364EA] hover:bg-[#1B51C4] text-white flex items-center justify-center"
            >
              <HiChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TripMatchDeck
