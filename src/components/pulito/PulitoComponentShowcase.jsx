import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMagnifyingGlassPlus, HiXMark } from 'react-icons/hi2'
import {
  pulitoBrandSwatches,
  pulitoComponentApps,
  pulitoComponentCounts,
  pulitoComponentImg,
  totalPulitoComponentCount,
} from '../../data/pulitoComponents'

const EASE_OUT = [0.23, 1, 0.32, 1]

function PulitoComponentLightbox({ item, folder, canvasDot, onClose }) {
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
            backgroundColor: '#F7F8F5',
            backgroundImage: `radial-gradient(${canvasDot} 1px, transparent 1px)`,
            backgroundSize: '16px 16px',
          }}
        >
          <img
            src={pulitoComponentImg(folder, item.file)}
            alt={item.title}
            width={item.w}
            height={item.h}
            className="max-w-full max-h-[72dvh] w-auto h-auto object-contain block rounded-[10px]"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

function PulitoComponentShowcase() {
  const [activeAppId, setActiveAppId] = useState(pulitoComponentApps[0].id)
  const [activeCatByApp, setActiveCatByApp] = useState({
    customer: pulitoComponentApps[0].categories[0].id,
    vendor: pulitoComponentApps[1].categories[0].id,
  })
  const [inspected, setInspected] = useState(null)

  const activeApp =
    pulitoComponentApps.find(a => a.id === activeAppId) || pulitoComponentApps[0]
  const activeCatId = activeCatByApp[activeApp.id] || activeApp.categories[0].id
  const activeCategory =
    activeApp.categories.find(c => c.id === activeCatId) || activeApp.categories[0]

  const setActiveCategory = catId => {
    setActiveCatByApp(prev => ({ ...prev, [activeApp.id]: catId }))
  }

  const handleCatKeyDown = e => {
    const idx = activeApp.categories.findIndex(c => c.id === activeCatId)
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveCategory(activeApp.categories[(idx + 1) % activeApp.categories.length].id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveCategory(
        activeApp.categories[(idx - 1 + activeApp.categories.length) % activeApp.categories.length].id
      )
    }
  }

  return (
    <div className="rounded-[24px] bg-white border border-[#EAEAEA] p-6 sm:p-8 space-y-6">
      {/* Shared Brand Palette Swatches */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {pulitoBrandSwatches.map(swatch => (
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

      {/* Dual-App Component Library Controls */}
      <div className="pt-6 border-t border-[#EAEAEA] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-[540px]">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                style={{ color: activeApp.accent }}
                className="text-[11px] font-semibold uppercase tracking-[0.08em]"
              >
                Dual-App Figma Component Library
              </span>
              <span
                style={{ backgroundColor: activeApp.accentSoftBg, color: activeApp.accentSoftText }}
                className="px-2 py-0.5 rounded-full text-[11px] font-semibold tabular-nums"
              >
                {totalPulitoComponentCount} sets
              </span>
            </div>
            <h3 className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-[#111111]">
              Shared tokens split across Customer and Vendor libraries
            </h3>
            <p className="text-[13.5px] leading-relaxed text-[#555555] mt-1">
              {activeApp.summary} Click any component set to inspect its states at full resolution.
            </p>
          </div>

          {/* Primary App Switcher (Customer vs. Vendor) */}
          <div
            role="tablist"
            aria-label="Select Pulito app component library"
            className="inline-flex items-center p-1 rounded-full bg-[#F4F5F2] border border-[#E5E8E2] self-start lg:self-auto"
          >
            {pulitoComponentApps.map(app => {
              const isSelected = app.id === activeAppId
              return (
                <button
                  key={app.id}
                  id={`pulito-comp-app-${app.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveAppId(app.id)}
                  className={`pressable relative whitespace-nowrap px-4 py-2 rounded-full text-[13px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4632] ${
                    isSelected ? 'text-white' : 'text-[#444444] hover:text-[#111111]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="pulito-comp-app-pill"
                      transition={{ type: 'spring', duration: 0.32, bounce: 0.1 }}
                      style={{ backgroundColor: app.accent }}
                      className="absolute inset-0 rounded-full shadow-xs"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{app.label}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isSelected ? 'text-white/85' : 'text-[#666666]'
                      }`}
                    >
                      {pulitoComponentCounts[app.id]}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Sub-category filter bar + active category summary */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
          <div
            role="tablist"
            aria-label={`${activeApp.label} component categories`}
            onKeyDown={handleCatKeyDown}
            className="flex items-center gap-1 p-1 rounded-full bg-[#F7F8F5] border border-[#EAEAEA] overflow-x-auto no-scrollbar self-start max-w-full"
          >
            {activeApp.categories.map(cat => {
              const isActive = cat.id === activeCatId
              return (
                <button
                  key={cat.id}
                  id={`pulito-comp-tab-${activeApp.id}-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`pulito-comp-panel-${activeApp.id}-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`pressable relative whitespace-nowrap px-3.5 py-1.5 rounded-full text-[12.5px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4632] ${
                    isActive ? 'text-[#111111]' : 'text-[#555555] hover:text-[#111111]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`pulito-comp-cat-pill-${activeApp.id}`}
                      transition={{ type: 'spring', duration: 0.3, bounce: 0.1 }}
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

          <p className="text-[13px] text-[#555555] md:text-right max-w-[48ch]">
            {activeCategory.summary}
          </p>
        </div>

        {/* Animated Specimen Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeApp.id}-${activeCategory.id}`}
            id={`pulito-comp-panel-${activeApp.id}-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`pulito-comp-tab-${activeApp.id}-${activeCategory.id}`}
            initial={{ opacity: 0, filter: 'blur(3px)', y: 6 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            exit={{ opacity: 0, filter: 'blur(3px)', y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {activeCategory.items.map(item => {
              const stageHeightClass = item.tall
                ? 'h-[260px] sm:h-[290px]'
                : 'h-[195px] sm:h-[215px]'

              return (
                <button
                  key={`${activeApp.id}-${item.file}`}
                  type="button"
                  onClick={() => setInspected({ item, folder: activeApp.folder, canvasDot: activeApp.canvasDot })}
                  aria-label={`Inspect ${item.title} component`}
                  className="pressable group text-left rounded-[16px] border border-[#EAEAEA] hover:border-[#2E4632]/55 bg-white overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4632]"
                >
                  <div
                    className={`relative w-full ${stageHeightClass} p-4 sm:p-5 flex items-center justify-center overflow-hidden border-b border-[#EFEFED]`}
                    style={{
                      backgroundColor: '#F7F8F5',
                      backgroundImage: `radial-gradient(${activeApp.canvasDot} 1px, transparent 1px)`,
                      backgroundSize: '14px 14px',
                    }}
                  >
                    <img
                      src={pulitoComponentImg(activeApp.folder, item.file)}
                      alt={item.title}
                      width={item.w}
                      height={item.h}
                      loading="lazy"
                      className="max-w-full max-h-full w-auto h-auto object-contain block transition-transform duration-200 ease-ui-out group-hover:scale-[1.02]"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 border border-[#DCE2D9] text-[#555555] group-hover:text-[#2E4632] group-hover:border-[#2E4632]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-[opacity,color,border-color] duration-150"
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
          <PulitoComponentLightbox
            item={inspected.item}
            folder={inspected.folder}
            canvasDot={inspected.canvasDot}
            onClose={() => setInspected(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default PulitoComponentShowcase
