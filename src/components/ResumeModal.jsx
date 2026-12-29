import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { HiXMark, HiPrinter } from 'react-icons/hi2'
import { profile, experienceTimeline } from '../data/projects'
import { skillCategories, tools } from '../data/skills'

function ResumeModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    document.body.classList.add('resume-modal-open')
    return () => {
      document.body.style.overflow = ''
      document.body.classList.remove('resume-modal-open')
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
      key="resume-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="resume-print-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 lg:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Kene Okonkwo Resume"
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.985 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        className="resume-print-dialog relative w-full max-w-[860px] h-full sm:h-[90vh] bg-white sm:rounded-[24px] overflow-hidden flex flex-col shadow-2xl border border-[#EAEAEA]"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#EAEAEA] shrink-0 print:hidden">
          <div>
            <h2 className="text-[15.5px] font-semibold text-[#111111]">Resume</h2>
            <p className="text-[12.5px] text-[#6E6E6E]">{profile.name} · Product Designer &amp; Design Engineer</p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#222222] hover:bg-black text-white text-[13px] font-medium transition-colors"
            >
              <HiPrinter size={15} />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="w-9 h-9 rounded-full border border-[#EAEAEA] hover:border-[#111111] text-[#666666] hover:text-[#111111] flex items-center justify-center transition-colors"
            >
              <HiXMark size={18} />
            </button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div className="resume-print-scroll overflow-y-auto flex-1 p-6 sm:p-10 bg-[#FAFAFA]">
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
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8C8C8C] mb-2">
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
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8C8C8C] mb-4">
                Experience
              </h3>
              <div className="space-y-6 print:space-y-4">
                {experienceTimeline.map(item => (
                  <div key={item.id} className="break-inside-avoid">
                    <div className="flex flex-col sm:flex-row print:flex-row sm:items-baseline print:items-baseline justify-between gap-1 mb-1.5">
                      <h4 className="text-[15px] font-semibold text-[#111111]">
                        {item.role} <span className="font-normal text-[#555555]">— {item.company}</span>
                      </h4>
                      <span className="text-[12.5px] text-[#777777] shrink-0">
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
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8C8C8C] mb-2.5">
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
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8C8C8C] mb-2.5">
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
