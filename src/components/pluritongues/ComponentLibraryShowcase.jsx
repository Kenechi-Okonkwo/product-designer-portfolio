import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMagnifyingGlassPlus, HiXMark } from 'react-icons/hi2'
import {
  componentCategories,
  ptComponentImg,
  totalComponentCount,
} from '../../data/pluritonguesComponents'

const EASE_OUT = [0.23, 1, 0.32, 1]

function ComponentLightbox({ item, onClose }) {
  useEffect(() => {
    // Capture-phase listener closes the lightbox before CaseStudyModal's Escape handler fires
    const handleEsc = e => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopImmediatePropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', handleEsc, true)
    return () => window.removeEventListener('keydown', handleEsc, true)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
      exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} component specimen`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.22, ease: EASE_OUT } }}
        exit={{ opacity: 0, scale: 0.97, y: 6, transition: { duration: 0.16, ease: EASE_OUT } }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-[1100px] max-h-[90dvh] bg-white rounded-[20px] border border-[#EAEAEA] shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#EAEAEA] shrink-0">
          <div className="min-w-0">
            <h4 className="text-[15.5px] font-semibold text-[#111111] truncate">{item.title}</h4>
            <p className="text-[13px] text-[#555555] truncate">{item.note}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close component preview"
            className="pressable w-9 h-9 rounded-full border border-[#EAEAEA] hover:border-[#111111] text-[#555555] hover:text-[#111111] flex items-center justify-center shrink-0"
          >
            <HiXMark size={18} aria-hidden="true" />
          </button>
        </div>

        <div
          className="overflow-auto overscroll-contain flex-1 p-6 sm:p-10 flex items-center justify-center"
          style={{
            backgroundColor: '#F8FAFC',
            backgroundImage: 'radial-gradient(#D5DEE8 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        >
          <img
            src={ptComponentImg(item.file)}
            alt={item.title}
            width={item.w}
            height={item.h}
            className="max-w-full max-h-[70dvh] w-auto h-auto object-contain block rounded-[10px]"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

function ComponentLibraryShowcase() {
  const [activeCatId, setActiveCatId] = useState(componentCategories[0].id)
  const [inspected, setInspected] = useState(null)

  const activeCategory =
    componentCategories.find(c => c.id === activeCatId) || componentCategories[0]

  const handleTabKeyDown = e => {
    const idx = componentCategories.findIndex(c => c.id === activeCatId)
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveCatId(componentCategories[(idx + 1) % componentCategories.length].id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveCatId(
        componentCategories[(idx - 1 + componentCategories.length) % componentCategories.length].id
      )
    }
  }

  return (
    <div className="pt-6 border-t border-[#EAEAEA] space-y-6">
      {/* Header + category tab bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-[540px]">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E6BA8]">
              Figma Component Library
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#EEF7FE] text-[#0E6BA8] text-[11px] font-semibold tabular-nums">
              {totalComponentCount} sets
            </span>
          </div>
          <h4 className="text-[18px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[#111111]">
            Production-ready variants built for multi-language reuse
          </h4>
          <p className="text-[13.5px] leading-relaxed text-[#555555] mt-1">
            {activeCategory.summary} Click any component set to inspect its states at full resolution.
          </p>
        </div>

        {/* Category segmented pill tabs */}
        <div
          role="tablist"
          aria-label="Pluritongues component categories"
          onKeyDown={handleTabKeyDown}
          className="flex items-center gap-1 p-1 rounded-full bg-[#F5F7F9] border border-[#EAEAEA] overflow-x-auto no-scrollbar self-start lg:self-auto max-w-full"
        >
          {componentCategories.map(cat => {
            const isActive = cat.id === activeCatId
            return (
              <button
                key={cat.id}
                id={`pt-comp-tab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`pt-comp-panel-${cat.id}`}
                onClick={() => setActiveCatId(cat.id)}
                className={`pressable relative whitespace-nowrap px-3.5 py-1.5 rounded-full text-[12.5px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8] ${
                  isActive ? 'text-[#111111]' : 'text-[#555555] hover:text-[#111111]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="pt-comp-active-pill"
                    transition={{ type: 'spring', duration: 0.32, bounce: 0.1 }}
                    className="absolute inset-0 bg-white rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.06)] border border-black/[0.05]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{cat.shortLabel}</span>
                  <span className="text-[11px] text-[#666666] tabular-nums">{cat.items.length}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Animated Specimen Grid (blur-masked crisp crossfade) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory.id}
          id={`pt-comp-panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`pt-comp-tab-${activeCategory.id}`}
          initial={{ opacity: 0, filter: 'blur(3px)', y: 6 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          exit={{ opacity: 0, filter: 'blur(3px)', y: -4 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {activeCategory.items.map(item => {
            const spanClass =
              item.span === 'full'
                ? 'sm:col-span-2 lg:col-span-3'
                : item.span === 'wide'
                  ? 'sm:col-span-2'
                  : ''

            const stageHeightClass =
              item.span === 'full'
                ? 'min-h-[190px] sm:min-h-[240px] max-h-[340px]'
                : item.tall
                  ? 'h-[260px] sm:h-[290px]'
                  : 'h-[200px] sm:h-[220px]'

            return (
              <button
                key={item.file}
                type="button"
                onClick={() => setInspected(item)}
                aria-label={`Inspect ${item.title} component`}
                className={`pressable group text-left rounded-[16px] border border-[#EAEAEA] hover:border-[#0E6BA8]/60 bg-white overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6BA8] ${spanClass}`}
              >
                {/* Figma-style dotted inspection canvas */}
                <div
                  className={`relative w-full ${stageHeightClass} p-4 sm:p-5 flex items-center justify-center overflow-hidden border-b border-[#F0F2F5]`}
                  style={{
                    backgroundColor: '#F8FAFC',
                    backgroundImage: 'radial-gradient(#D5DEE8 1px, transparent 1px)',
                    backgroundSize: '14px 14px',
                  }}
                >
                  <img
                    src={ptComponentImg(item.file)}
                    alt={item.title}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    className="max-w-full max-h-full w-auto h-auto object-contain block transition-transform duration-200 ease-ui-out group-hover:scale-[1.02]"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 border border-[#E2E8F0] text-[#555555] group-hover:text-[#0E6BA8] group-hover:border-[#0E6BA8]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-[opacity,color,border-color] duration-150"
                  >
                    <HiMagnifyingGlassPlus size={14} />
                  </span>
                </div>

                {/* Crisp specimen caption */}
                <div className="p-4 bg-white flex-1 flex flex-col justify-between">
                  <div>
                    <h5 className="text-[14px] font-semibold text-[#111111] leading-snug">
                      {item.title}
                    </h5>
                    <p className="text-[12.5px] leading-relaxed text-[#555555] mt-1">
                      {item.note}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </motion.div>
      </AnimatePresence>

      {/* Full-resolution Lightbox */}
      <AnimatePresence>
        {inspected && (
          <ComponentLightbox item={inspected} onClose={() => setInspected(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default ComponentLibraryShowcase
