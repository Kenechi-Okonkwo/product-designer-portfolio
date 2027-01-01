import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMagnifyingGlassPlus, HiXMark } from 'react-icons/hi2'
import {
  vantaBrandSwatches,
  vantaComponentCategories,
  vantaComponentImg,
  totalVantaComponentCount,
} from '../../data/vantaComponents'

const EASE_OUT = [0.23, 1, 0.32, 1]

function VantaComponentLightbox({ item, onClose }) {
  useEffect(() => {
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
            backgroundColor: '#F7F8F6',
            backgroundImage: 'radial-gradient(#D5DDD2 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        >
          <img
            src={vantaComponentImg(item.file)}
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

function VantaComponentShowcase() {
  const [activeCatId, setActiveCatId] = useState(vantaComponentCategories[0].id)
  const [inspected, setInspected] = useState(null)

  const activeCategory =
    vantaComponentCategories.find(c => c.id === activeCatId) || vantaComponentCategories[0]

  const handleTabKeyDown = e => {
    const idx = vantaComponentCategories.findIndex(c => c.id === activeCatId)
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveCatId(vantaComponentCategories[(idx + 1) % vantaComponentCategories.length].id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveCatId(
        vantaComponentCategories[(idx - 1 + vantaComponentCategories.length) % vantaComponentCategories.length].id
      )
    }
  }

  return (
    <section
      aria-labelledby="vanta-components-heading"
      className="rounded-[24px] bg-white border border-[#EAEAEA] p-6 sm:p-8 space-y-6"
    >
      {/* Visual System Intro + Brand Swatches */}
      <div className="max-w-[62ch]">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#3E5236]">
            Visual &amp; Component System
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#EFF3EC] text-[#2E4228] text-[11px] font-semibold tabular-nums">
            {totalVantaComponentCount} sets
          </span>
        </div>
        <h2
          id="vanta-components-heading"
          className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111] mb-2"
        >
          Modular fintech primitives built for fast counter work
        </h2>
        <p className="text-[14.5px] leading-[1.65] text-[#555555]">
          Anchored in obsidian ink, calm olive green, and coral alert cues so high-stakes numbers, payment methods, and stock warnings stay legible even during rush hour.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {vantaBrandSwatches.map(swatch => (
          <div
            key={swatch.hex}
            className="rounded-[16px] border border-[#EAEAEA] overflow-hidden"
          >
            <div
              style={{ backgroundColor: swatch.hex }}
              className={`h-20 p-3 flex items-end ${swatch.darkText ? 'text-[#111111]' : 'text-white'}`}
            >
              <span className="text-[12px] font-semibold tracking-wide tabular-nums">{swatch.hex}</span>
            </div>
            <div className="p-3 bg-white">
              <div className="text-[13px] font-semibold text-[#111111]">{swatch.name}</div>
              <div className="text-[11.5px] text-[#555555] mt-0.5 leading-snug">{swatch.role}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Category Filter Bar */}
      <div className="pt-6 border-t border-[#EAEAEA] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-[520px]">
            <h3 className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] text-[#111111]">
              Figma Component Library
            </h3>
            <p className="text-[13.5px] leading-relaxed text-[#555555] mt-1">
              {activeCategory.summary} Click any component set to inspect its states at full resolution.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Vanta Business component categories"
            onKeyDown={handleTabKeyDown}
            className="flex items-center gap-1 p-1 rounded-full bg-[#F5F6F4] border border-[#EAEAEA] overflow-x-auto no-scrollbar self-start lg:self-auto max-w-full"
          >
            {vantaComponentCategories.map(cat => {
              const isActive = cat.id === activeCatId
              return (
                <button
                  key={cat.id}
                  id={`vanta-comp-tab-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`vanta-comp-panel-${cat.id}`}
                  onClick={() => setActiveCatId(cat.id)}
                  className={`pressable relative whitespace-nowrap px-3.5 py-1.5 rounded-full text-[12.5px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E5236] ${
                    isActive ? 'text-[#111111]' : 'text-[#555555] hover:text-[#111111]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="vanta-comp-active-pill"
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

        {/* Animated Specimen Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            id={`vanta-comp-panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`vanta-comp-tab-${activeCategory.id}`}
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
                  className={`pressable group text-left rounded-[16px] border border-[#EAEAEA] hover:border-[#3E5236]/60 bg-white overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E5236] ${spanClass}`}
                >
                  <div
                    className={`relative w-full ${stageHeightClass} p-4 sm:p-5 flex items-center justify-center overflow-hidden border-b border-[#EFEFED]`}
                    style={{
                      backgroundColor: '#F7F8F6',
                      backgroundImage: 'radial-gradient(#D5DDD2 1px, transparent 1px)',
                      backgroundSize: '14px 14px',
                    }}
                  >
                    <img
                      src={vantaComponentImg(item.file)}
                      alt={item.title}
                      width={item.w}
                      height={item.h}
                      loading="lazy"
                      className="max-w-full max-h-full w-auto h-auto object-contain block transition-transform duration-200 ease-ui-out group-hover:scale-[1.02]"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 border border-[#DCE2D9] text-[#555555] group-hover:text-[#3E5236] group-hover:border-[#3E5236]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-[opacity,color,border-color] duration-150"
                    >
                      <HiMagnifyingGlassPlus size={14} />
                    </span>
                  </div>

                  <div className="p-4 bg-white flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-[14px] font-semibold text-[#111111] leading-snug">
                        {item.title}
                      </h4>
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
      </div>

      {/* Full-resolution Lightbox */}
      <AnimatePresence>
        {inspected && (
          <VantaComponentLightbox item={inspected} onClose={() => setInspected(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}

export default VantaComponentShowcase
