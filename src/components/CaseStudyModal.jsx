import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiXMark } from 'react-icons/hi2'
import EngagementBar from './EngagementBar'
import { useCaseStudyMetrics } from '../utils/caseStudyMeta'

function CaseStudyModal({ project, onClose }) {
  const { readMinutes, views, likes, liked, toggleLike } = useCaseStudyMetrics(project)
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const handleKey = e => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <motion.div
      key="case-study-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-2 lg:p-3"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} case study`}
        initial={{ opacity: 0, y: 28, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.985 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        className="relative w-full sm:w-[96vw] max-w-[1520px] h-full sm:h-[96vh] bg-white sm:rounded-[20px] overflow-hidden flex flex-col shadow-2xl border border-[#EAEAEA]"
      >
        {/* Sticky top header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-white/95 backdrop-blur-md border-b border-[#EAEAEA] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {project.logo ? (
              <img
                src={import.meta.env.BASE_URL + project.logo}
                alt={`${project.name} logo`}
                className="w-[42px] h-[42px] rounded-[12px] object-cover shrink-0 ring-1 ring-black/[0.08]"
              />
            ) : (
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: project.cardBg }}
              />
            )}
            <div className="min-w-0">
              <h2 className="text-[16px] font-semibold leading-[1.3] text-[#111111] truncate">{project.name}</h2>
              <p className="text-[13px] leading-[1.35] text-[#6E6E6E] truncate">{project.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <EngagementBar
              readMinutes={readMinutes}
              likes={likes}
              views={views}
              liked={liked}
              onToggleLike={toggleLike}
              className="hidden md:flex"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="w-9 h-9 rounded-full border border-[#EAEAEA] hover:border-[#111111] text-[#666666] hover:text-[#111111] flex items-center justify-center transition-colors shrink-0"
            >
              <HiXMark size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 px-5 sm:px-8 lg:px-12 xl:px-16 py-6 sm:py-9">
          {/* Mobile engagement bar */}
          <EngagementBar
            readMinutes={readMinutes}
            likes={likes}
            views={views}
            liked={liked}
            onToggleLike={toggleLike}
            className="flex md:hidden mb-5"
          />

          {/* Editorial Hero Banner matching the Bento card color */}
          <div
            style={{ backgroundColor: project.cardBg }}
            className="rounded-[20px] p-7 sm:p-10 lg:p-12 text-white mb-10"
          >
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-[6px] bg-white/15 text-[11px] font-semibold tracking-[0.06em] uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 mb-4">
              {project.logo && (
                <img
                  src={import.meta.env.BASE_URL + project.logo}
                  alt={`${project.name} logo`}
                  className="w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] lg:w-[70px] lg:h-[70px] rounded-[12px] object-cover shrink-0 shadow-sm ring-1 ring-white/20"
                />
              )}
              <div className="min-w-0">
                <h1 className="text-[26px] sm:text-[34px] lg:text-[38px] font-semibold leading-[1.15] tracking-[-0.025em] max-w-3xl mb-1 lg:mb-1.5">
                  {project.name}
                </h1>
                <p className="text-[14px] sm:text-[15.5px] font-medium leading-[1.35] text-white/90 max-w-3xl">
                  {project.tagline}
                </p>
              </div>
            </div>
            <p className="text-[15px] sm:text-[16.5px] text-white/80 max-w-3xl leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map(item => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full bg-black/20 text-white/90 text-[12.5px] font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Long-form narrative case study (Pluritongues) */}
          {project.headline && (
            <article className="space-y-12 max-w-[1200px] mx-auto">
              <div className="max-w-[820px] mx-auto text-center">
                <h2 className="text-[26px] sm:text-[36px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#111111] whitespace-pre-line mb-6">
                  {project.headline}
                </h2>
                {project.subtext && (
                  <p className="text-[15.5px] sm:text-[16.5px] leading-[1.75] text-[#555555]">
                    {project.subtext}
                  </p>
                )}
              </div>

              {project.headlineImages && project.headlineImages.length > 0 && (
                <div className="flex flex-wrap justify-center gap-6">
                  {project.headlineImages.map((src, i) => (
                    <img
                      key={i}
                      src={import.meta.env.BASE_URL + src}
                      alt={`${project.name} visual ${i + 1}`}
                      className="w-[240px] h-[240px] sm:w-[340px] sm:h-[340px] object-cover rounded-[18px] border border-[#EAEAEA]"
                      loading="lazy"
                    />
                  ))}
                </div>
              )}

              {project.overviewTitle && (
                <section className="max-w-[820px] mx-auto">
                  <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#111111] mb-4">
                    {project.overviewTitle}
                  </h3>
                  <p className="text-[15.5px] leading-[1.78] text-[#555555] whitespace-pre-line">
                    {project.overviewText}
                  </p>
                </section>
              )}

              {project.goalsTitle && (
                <section className="max-w-[820px] mx-auto">
                  <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#111111] mb-4">
                    {project.goalsTitle}
                  </h3>
                  <p className="text-[15.5px] leading-[1.78] text-[#555555] whitespace-pre-line">
                    {project.goalsText}
                  </p>
                </section>
              )}

              {project.appOverviewTitle && (
                <section className="space-y-8">
                  <div className="max-w-[820px] mx-auto">
                    <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#111111] mb-4">
                      {project.appOverviewTitle}
                    </h3>
                    <p className="text-[15.5px] leading-[1.78] text-[#555555] whitespace-pre-line">
                      {project.appOverviewText}
                    </p>
                  </div>

                  {/* Pluritongues 3-screen mobile UI showcase */}
                  <div
                    className="w-full rounded-[20px] flex flex-col md:flex-row items-center justify-center gap-8 md:gap-8 px-6 py-10 sm:py-16 md:h-[600px] lg:h-[786px]"
                    style={{ backgroundColor: '#127FBE' }}
                  >
                    {['Home Screen One.png', 'Home Screen Two.png', 'Home Screen Three.png'].map((name, i) => (
                      <img
                        key={i}
                        src={import.meta.env.BASE_URL + `assets/img/PT/${name}`}
                        alt={`Pluritongues ${name.replace('.png', '')}`}
                        className="object-contain w-4/5 max-w-[280px] md:w-[28%] md:max-h-full h-auto drop-shadow-[0_18px_34px_rgba(0,0,0,0.28)]"
                        loading="lazy"
                      />
                    ))}
                  </div>
                </section>
              )}

              {project.competitorsTitle && (
                <section className="space-y-8 pb-4">
                  <div className="max-w-[820px] mx-auto">
                    <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#111111] mb-4">
                      {project.competitorsTitle}
                    </h3>
                    <p className="text-[15.5px] leading-[1.78] text-[#555555] whitespace-pre-line">
                      {project.competitorsText}
                    </p>
                  </div>

                  {/* Second matching Pluritongues blue showcase frame — Teacher's Profile screens */}
                  <div
                    className="w-full rounded-[20px] flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4 lg:gap-6 px-6 py-10 sm:py-16 md:h-[600px] lg:h-[786px]"
                    style={{ backgroundColor: '#127FBE' }}
                  >
                    {[
                      "Teacher's Profile One.png",
                      "Teacher's Profile Two.png",
                      "Teacher's Profile Three.png",
                      "Teacher's Profile Four.png",
                    ].map((name, i) => (
                      <img
                        key={i}
                        src={import.meta.env.BASE_URL + `assets/img/PT/${name}`}
                        alt={`Pluritongues ${name.replace('.png', '')}`}
                        className="object-contain w-4/5 max-w-[260px] md:w-[22.5%] md:max-h-full h-auto drop-shadow-[0_18px_34px_rgba(0,0,0,0.28)]"
                        loading="lazy"
                      />
                    ))}
                  </div>
                </section>
              )}
            </article>
          )}

          {/* Visual gallery slides (Pulito, Vanta Business, Evently, TripMatch, UI Showcase) */}
          {project.images && project.images.length > 0 && (
            <div className="space-y-6">
              {project.images.map((src, i) => (
                <figure
                  key={i}
                  className={
                    project.galleryStyle === 'phone'
                      ? 'rounded-[18px] overflow-hidden border border-[#EAEAEA] bg-[#F7F7F7] flex items-center justify-center py-10 sm:py-14 px-6'
                      : 'rounded-[18px] overflow-hidden border border-[#EAEAEA] bg-[#F7F7F7]'
                  }
                >
                  <img
                    src={import.meta.env.BASE_URL + src}
                    alt={`${project.name} screen ${i + 1}`}
                    className={
                      project.galleryStyle === 'phone'
                        ? 'max-h-[76vh] w-auto block object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.18)]'
                        : 'w-full h-auto block object-contain'
                    }
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default CaseStudyModal
