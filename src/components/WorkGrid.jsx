import React from 'react'
import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi2'
import { projects, profile } from '../data/projects'

const EASE_OUT = [0.23, 1, 0.32, 1]
const STAGGER_DELAYS = [0, 0.045, 0.085, 0.12, 0.15, 0.175, 0.2]

function ProjectBentoCard({ project, index, onSelect }) {
  const imgSrc = import.meta.env.BASE_URL + project.cardImage
  const delay = STAGGER_DELAYS[index] ?? 0.2

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay, ease: EASE_OUT }}
      style={{ backgroundColor: project.cardBg }}
      className="group relative w-full text-left rounded-[22px] overflow-hidden flex flex-col sm:block sm:min-h-[360px] xl:min-h-[372px] transition-[transform,box-shadow] duration-200 ease-ui-out active:scale-[0.992] hover:shadow-[0_16px_40px_rgba(0,0,0,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
    >
      {/* Subtle top-left editorial sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-black/[0.12]"
      />

      {/* Copy block — full width stacked on mobile, left side on sm+ */}
      <div className="relative z-10 w-full sm:w-[58%] sm:h-full p-6 pb-5 sm:py-7 sm:pl-7 sm:pr-4 xl:py-8 xl:pl-9 xl:pr-5 flex flex-col justify-center">
        {/* Category pills */}
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="whitespace-nowrap px-2.5 py-1 rounded-[6px] bg-white/[0.16] text-[10.5px] xl:text-[11.5px] font-semibold tracking-[0.06em] uppercase text-white/95"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Project title */}
        <h2 className="text-[23px] sm:text-[25px] xl:text-[27px] font-semibold leading-[1.18] tracking-[-0.02em] text-white mb-1.5">
          {project.name}
        </h2>

        {/* Subtitle */}
        <p className="text-[13.5px] sm:text-[14px] xl:text-[14.5px] font-medium leading-[1.4] text-white/90 mb-3">
          {project.tagline}
        </p>

        {/* Write-up */}
        <p className="text-[13.5px] sm:text-[14px] xl:text-[14.5px] leading-[1.55] text-white/[0.88] mb-5 xl:mb-6">
          {project.description}
        </p>

        {/* Action indicator */}
        <div>
          <span
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/40 text-white transition-[background-color,color,border-color] duration-200 ease-ui-out group-hover:bg-white group-hover:text-[#111111] group-hover:border-white"
            aria-hidden="true"
          >
            <HiArrowRight size={16} className="transition-transform duration-200 ease-ui-out group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>

      {/* Device mockup — stacked cleanly below text on mobile, anchored right on sm+ */}
      {project.mockupType === 'raw-phone' && (
        <div className="pointer-events-none select-none relative z-10 mx-auto w-[215px] max-w-[66%] -mb-28 sm:mb-0 sm:mx-0 sm:absolute sm:right-5 xl:right-6 sm:top-5 sm:w-[38%] sm:max-w-[226px] transition-transform duration-300 ease-ui-out group-hover:-translate-y-1.5">
          <img
            src={imgSrc}
            alt={`${project.name} mobile interface`}
            className="w-full h-auto block drop-shadow-[0_18px_36px_rgba(0,0,0,0.34)]"
          />
        </div>
      )}

      {project.mockupType === 'framed-phone' && (
        <div className="pointer-events-none select-none relative z-10 mx-auto w-[210px] max-w-[64%] -mb-20 sm:mb-0 sm:mx-0 sm:absolute sm:right-5 xl:right-7 sm:top-6 sm:w-[37%] sm:max-w-[214px] transition-transform duration-300 ease-ui-out group-hover:-translate-y-1.5">
          <div className="rounded-[28px] border-[6px] sm:border-[7px] border-[#111111] bg-[#111111] shadow-[0_20px_44px_rgba(0,0,0,0.34)] ring-1 ring-white/15 overflow-hidden">
            <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[20px] bg-white">
              <img
                src={imgSrc}
                alt={`${project.name} mobile interface`}
                className="w-full h-full object-cover object-top block"
              />
            </div>
          </div>
        </div>
      )}

      {project.mockupType === 'framed-desktop' && (
        <div className="pointer-events-none select-none relative z-10 mx-5 h-[200px] sm:h-auto sm:mx-0 sm:absolute sm:left-[58%] sm:top-6 sm:right-[-12%] sm:bottom-[-4%] transition-transform duration-300 ease-ui-out group-hover:-translate-y-1 sm:group-hover:-translate-x-1">
          <div className="w-full h-full rounded-t-[16px] sm:rounded-tr-none sm:rounded-tl-[18px] border-t-[7px] border-x-[7px] sm:border-r-0 sm:border-t-[8px] sm:border-l-[8px] border-[#111111] bg-[#111111] shadow-[0_20px_48px_rgba(0,0,0,0.45)] ring-1 ring-white/15 overflow-hidden">
            <img
              src={imgSrc}
              alt={`${project.name} desktop interface`}
              className="w-full h-full object-cover object-left-top block rounded-t-[9px] sm:rounded-tr-none sm:rounded-tl-[10px]"
            />
          </div>
        </div>
      )}
    </motion.button>
  )
}

function WorkGrid({ onSelectProject, onOpenResume }) {
  return (
    <div className="grid grid-cols-1 min-[1140px]:grid-cols-2 gap-x-5 sm:gap-x-6 gap-y-6 sm:gap-y-[29px]">
      {/* Top-Left Intro Bento Card */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: EASE_OUT }}
        className="bg-white border border-[#EAEAEA] rounded-[22px] p-6 sm:p-8 xl:p-10 sm:min-h-[360px] xl:min-h-[372px] flex flex-col justify-between"
      >
        <div>
          <div className="w-[72px] h-[72px] sm:w-[76px] sm:h-[76px] rounded-[14px] overflow-hidden mb-4 sm:mb-5 ring-1 ring-black/[0.06] bg-[#F5F5F5]">
            <img
              src={import.meta.env.BASE_URL + profile.avatar}
              alt={profile.name}
              width={76}
              height={76}
              className="w-full h-full object-cover object-[50%_56%] scale-[1.55]"
            />
          </div>

          <p className="text-[15px] sm:text-[16px] text-[#666666] font-normal mb-2.5">
            {profile.greeting}
          </p>

          <h1 className="text-[22px] sm:text-[25px] xl:text-[28px] font-medium leading-[1.3] tracking-[-0.025em] text-[#111111] max-w-[500px]">
            {profile.bio}
          </h1>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="pressable inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#222222] hover:bg-black text-white text-[14px] font-medium"
          >
            Resume
          </button>
        </div>
      </motion.section>

      {/* Color-blocked Project Bento Cards */}
      {projects.map((project, index) => (
        <ProjectBentoCard
          key={project.id}
          project={project}
          index={index + 1}
          onSelect={onSelectProject}
        />
      ))}
    </div>
  )
}

export default WorkGrid
