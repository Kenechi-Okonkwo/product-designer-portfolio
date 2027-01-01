import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { HiXMark } from 'react-icons/hi2'
import { useModalFocusTrap } from '../hooks/useModalFocusTrap'
import PluritonguesCaseStudy from './PluritonguesCaseStudy'
import PulitoCaseStudy from './PulitoCaseStudy'
import VantaCaseStudy from './VantaCaseStudy'
import TripMatchCaseStudy from './TripMatchCaseStudy'
import EngagementBar from './EngagementBar'
import { useCaseStudyMetrics } from '../utils/caseStudyMeta'

const EASE_OUT = [0.23, 1, 0.32, 1]

function CaseStudyModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const scrollRef = useRef(null)
  const titleId = `case-study-title-${project.id}`
  const { readMinutes, views, likes, liked, toggleLike } = useCaseStudyMetrics(project)

  useModalFocusTrap(dialogRef, onClose)

  const isPluritongues = project.slug === 'pluritongues'
  const isPulito = project.slug === 'pulito'
  const isVanta = project.slug === 'vanta-business'
  const isTripMatch = project.slug === 'tripmatch'

  return (
    <motion.div
      key="case-study-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.22, ease: EASE_OUT } }}
      exit={{ opacity: 0, transition: { duration: 0.16, ease: EASE_OUT } }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-2 lg:p-3"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
        exit={{ opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.18, ease: EASE_OUT } }}
        onClick={e => e.stopPropagation()}
        className="relative w-full sm:w-[96vw] max-w-[1520px] h-[100dvh] sm:h-[96dvh] bg-white sm:rounded-[20px] overflow-hidden flex flex-col shadow-2xl border border-[#EAEAEA] focus:outline-none"
      >
        {/* Sticky top header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 pb-4 pt-[max(1rem,env(safe-area-inset-top))] bg-white border-b border-[#EAEAEA] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {project.logo ? (
              <img
                src={import.meta.env.BASE_URL + project.logo}
                alt={`${project.name} logo`}
                width={42}
                height={42}
                className="w-[42px] h-[42px] rounded-[12px] object-cover shrink-0 ring-1 ring-black/[0.08]"
              />
            ) : (
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: project.cardBg }}
              />
            )}
            <div className="min-w-0">
              <h2 id={titleId} className="text-[16px] font-semibold leading-[1.3] text-[#111111] truncate">{project.name}</h2>
              <p className="text-[13px] leading-[1.35] text-[#666666] truncate">{project.tagline}</p>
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
              className="pressable w-9 h-9 rounded-full border border-[#EAEAEA] hover:border-[#111111] text-[#555555] hover:text-[#111111] flex items-center justify-center shrink-0"
            >
              <HiXMark size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div
          ref={scrollRef}
          className={`overflow-y-auto overscroll-contain flex-1 px-5 sm:px-8 lg:px-12 xl:px-16 pb-[max(2.5rem,env(safe-area-inset-bottom))] ${isPluritongues ? '' : 'pt-6 sm:pt-9'}`}
        >
          {/* Mobile engagement bar */}
          <EngagementBar
            readMinutes={readMinutes}
            likes={likes}
            views={views}
            liked={liked}
            onToggleLike={toggleLike}
            className={`flex md:hidden ${isPluritongues ? 'pt-4 pb-1' : 'mb-5'}`}
          />

          {isPluritongues ? (
            <PluritonguesCaseStudy scrollContainerRef={scrollRef} />
          ) : isPulito ? (
            <PulitoCaseStudy />
          ) : isVanta ? (
            <VantaCaseStudy />
          ) : isTripMatch ? (
            <TripMatchCaseStudy />
          ) : (
            <>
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
                <p className="text-[15px] sm:text-[16.5px] text-white/[0.88] max-w-3xl leading-relaxed mb-6">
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
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default CaseStudyModal
