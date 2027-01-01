import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiPlus, HiMinus } from 'react-icons/hi2'
import { experienceTimeline } from '../data/projects'
import { skillCategories, tools } from '../data/skills'

const EASE_OUT = [0.23, 1, 0.32, 1]

function ExperienceItem({ item, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = `experience-panel-${item.id}`

  return (
    <div className="border-b border-[#EAEAEA] last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(prev => !prev)}
        className="w-full py-5 flex items-center justify-between gap-4 text-left group"
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <span
            aria-hidden="true"
            className={`mt-2 w-2 h-2 rounded-full shrink-0 ${
              item.type === 'current' ? 'bg-emerald-600' : 'bg-[#D4D4D4]'
            }`}
          />
          <div className="min-w-0">
            <h3 className="text-[16px] font-semibold text-[#111111] group-hover:text-black transition-colors duration-150">
              {item.role}
            </h3>
            <p className="text-[14px] text-[#555555] mt-0.5">
              {item.company}
              <span className="text-[#666666]"> · {item.location}</span>
            </p>
            <p className="text-[12.5px] text-[#666666] mt-1 sm:hidden tabular-nums">{item.period}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden sm:inline text-[13.5px] text-[#666666] tabular-nums">{item.period}</span>
          <span
            aria-hidden="true"
            className="pressable w-8 h-8 rounded-full border border-[#EAEAEA] flex items-center justify-center text-[#555555] group-hover:border-[#111111] group-hover:text-[#111111]"
          >
            {open ? <HiMinus size={14} /> : <HiPlus size={14} />}
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <ul className="pb-6 pl-5 sm:pl-6 space-y-2.5">
              {item.bullets.map(bullet => (
                <li key={bullet} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#555555]">
                  <span className="text-[#BBBBBB] mt-0.5 shrink-0">—</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ExperienceView({ onOpenResume }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className="space-y-6"
    >
      {/* Work History Bento Card */}
      <section className="bg-white border border-[#EAEAEA] rounded-[22px] p-7 sm:p-9">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1.5">
              Career Timeline
            </span>
            <h1 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111111]">
              Work Experience
            </h1>
          </div>
          <button
            type="button"
            onClick={onOpenResume}
            className="pressable self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#222222] hover:bg-black text-white text-[13.5px] font-medium"
          >
            View Full Resume
          </button>
        </div>

        <div className="border-t border-[#EAEAEA]">
          {experienceTimeline.map((item, idx) => (
            <ExperienceItem key={item.id} item={item} defaultOpen={idx === 0} />
          ))}
        </div>
      </section>

      {/* Skills & Tools Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map(cat => (
          <section
            key={cat.id}
            className="bg-[#F7F7F7] border border-[#EAEAEA] rounded-[22px] p-6 sm:p-7"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1">
              Discipline
            </span>
            <h2 className="text-[18px] font-semibold text-[#111111] mb-4">{cat.title}</h2>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map(skill => (
                <span
                  key={skill.name}
                  className="px-3 py-1.5 rounded-full bg-white border border-[#EAEAEA] text-[13px] text-[#444444]"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Toolbox Strip Card */}
      <section className="bg-white border border-[#EAEAEA] rounded-[22px] p-6 sm:p-7">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-3">
          Daily Toolbox
        </span>
        <div className="flex flex-wrap gap-2">
          {tools.map(tool => (
            <span
              key={tool}
              className="px-4 py-1.5 rounded-full bg-[#F7F7F7] border border-[#EAEAEA] text-[13.5px] font-medium text-[#333333]"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>
    </motion.div>
  )
}

export default ExperienceView
