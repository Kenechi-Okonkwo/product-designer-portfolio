import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { HiXMark, HiPrinter } from 'react-icons/hi2'
import { useModalFocusTrap } from '../hooks/useModalFocusTrap'
import { profile, experienceTimeline } from '../data/projects'
import { skillCategories, tools } from '../data/skills'

const EASE_OUT = [0.23, 1, 0.32, 1]

function ResumeModal({ onClose }) {
  const dialogRef = useRef(null)
  useModalFocusTrap(dialogRef, onClose)

  useEffect(() => {
    document.body.classList.add('resume-modal-open')
    return () => {
      document.body.classList.remove('resume-modal-open')
    }
  }, [])

  return (
    <motion.div
      key="resume-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.22, ease: EASE_OUT } }}
      exit={{ opacity: 0, transition: { duration: 0.16, ease: EASE_OUT } }}
      className="resume-print-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 lg:p-6"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
        exit={{ opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.18, ease: EASE_OUT } }}
        onClick={e => e.stopPropagation()}
        className="resume-print-dialog relative w-full max-w-[860px] h-[100dvh] sm:h-[90dvh] bg-white sm:rounded-[24px] overflow-hidden flex flex-col shadow-2xl border border-[#EAEAEA] focus:outline-none"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 pb-4 pt-[max(1rem,env(safe-area-inset-top))] bg-white border-b border-[#EAEAEA] shrink-0 print:hidden">
          <div>
            <h2 id="resume-modal-title" className="text-[15.5px] font-semibold text-[#111111]">Resume</h2>
            <p className="text-[12.5px] text-[#666666]">{profile.name} · Product Designer &amp; Design Engineer</p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="pressable inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#222222] hover:bg-black text-white text-[13px] font-medium"
            >
              <HiPrinter size={15} aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="pressable w-9 h-9 rounded-full border border-[#EAEAEA] hover:border-[#111111] text-[#555555] hover:text-[#111111] flex items-center justify-center"
            >
              <HiXMark size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div className="resume-print-scroll overflow-y-auto overscroll-contain flex-1 p-6 sm:p-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] bg-[#FAFAFA]">
          <div
            id="resume-printable"
            className="bg-white border border-[#EAEAEA] rounded-[18px] p-7 sm:p-10 space-y-8 print:space-y-5 shadow-sm"
          >
            {/* Header */}
            <header className="border-b border-[#EAEAEA] pb-6">
              <h1 className="text-[28px] font-bold tracking-[-0.025em] text-[#111111]">
                {profile.name}
              </h1>
              <p className="text-[15px] font-medium text-[#555555] mt-1">
                Product Designer &amp; Design Engineer
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-[13px] text-[#666666]">
                <span>{profile.location}</span>
                <a href={`mailto:${profile.email}`} className="hover:text-[#111111] underline-offset-2 hover:underline">
                  {profile.email}
                </a>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#111111] underline-offset-2 hover:underline">
                  linkedin.com/in/kenechi-okonkwo-36b05a195
                </a>
                <a href={profile.links.portfolio} target="_blank" rel="noopener noreferrer" className="hover:text-[#111111] underline-offset-2 hover:underline">
                  kenechi-okonkwo.github.io/product-designer-portfolio
                </a>
              </div>
            </header>

            {/* Summary */}
            <section>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-2">
                Summary
              </h3>
              <p className="text-[14px] leading-[1.65] text-[#444444]">
                {profile.bio}. Research-driven background in International Relations paired with end-to-end UX research,
                interface systems, prototyping, responsive frontend engineering, and AI-assisted design &amp; development
                workflows (Claude Code, Codex, Antigravity).
              </p>
            </section>

            {/* Experience */}
            <section>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-4">
                Experience
              </h3>
              <div className="space-y-6 print:space-y-4">
                {experienceTimeline.map(item => (
                  <div key={item.id} className="break-inside-avoid">
                    <div className="flex flex-col sm:flex-row print:flex-row sm:items-baseline print:items-baseline justify-between gap-1 mb-1.5">
                      <h4 className="text-[15px] font-semibold text-[#111111]">
                        {item.role} <span className="font-normal text-[#555555]">— {item.company}</span>
                      </h4>
                      <span className="text-[12.5px] text-[#666666] shrink-0 tabular-nums">
                        {item.period} · {item.location}
                      </span>
                    </div>
                    <ul className="space-y-1.5 pl-4 list-disc marker:text-[#CCCCCC]">
                      {item.bullets.map(b => (
                        <li key={b} className="text-[13.5px] leading-[1.6] text-[#555555]">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills & Education */}
            <div className="grid sm:grid-cols-2 print:grid-cols-2 gap-6 pt-2 border-t border-[#EAEAEA] break-inside-avoid">
              <section>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-2.5">
                  Core Skills &amp; Tools
                </h3>
                <p className="text-[13.5px] leading-[1.7] text-[#555555]">
                  {skillCategories.flatMap(c => c.skills.map(s => s.name)).join(' · ')}
                </p>
                <p className="text-[13px] leading-[1.7] text-[#777777] mt-2">
                  <span className="font-medium text-[#444444]">Tools:</span> {tools.join(', ')}
                </p>
              </section>

              <section>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-2.5">
                  Education
                </h3>
                <p className="text-[14.5px] font-semibold text-[#111111]">{profile.education}</p>
                <p className="text-[13.5px] text-[#666666] mt-0.5">
                  Research-driven foundation in communication, systems thinking, and human behaviour.
                </p>
              </section>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ResumeModal
