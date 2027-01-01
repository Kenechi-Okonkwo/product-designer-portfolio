import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HiCheckCircle, HiArrowUpRight, HiCheck } from 'react-icons/hi2'
import { profile } from '../data/projects'
import { skillCategories, tools } from '../data/skills'

const EASE_OUT = [0.23, 1, 0.32, 1]

function AboutView({ onOpenResume }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className="space-y-6"
    >
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${profile.email} to clipboard` : ''}
      </span>
      {/* Top 2-column Bento row: Bio + Portrait & Quick Facts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Story Card */}
        <section className="bg-white border border-[#EAEAEA] rounded-[22px] p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-2">
              About Me
            </span>
            <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111] mb-5">
              Designing with intent, building with purpose.
            </h1>

            <p className="text-[15px] leading-[1.65] text-[#555555] mb-4">
              I&apos;m <span className="text-[#111111] font-medium">{profile.name}</span>, a Product Designer &amp;
              Design Engineer based in Nigeria. I specialise in turning complex, ambiguous workflows into clean,
              intuitive digital experiences — from early research and interface craft to production frontend code.
            </p>
            <p className="text-[15px] leading-[1.65] text-[#555555] mb-6">
              With a background in International Relations and 3+ years of hands-on product design experience, I bring a
              research-driven, empathetic perspective to every product. I integrate AI-assisted tools like{' '}
              <span className="text-[#111111] font-medium">Claude Code</span>,{' '}
              <span className="text-[#111111] font-medium">Codex</span>, and{' '}
              <span className="text-[#111111] font-medium">Antigravity</span> into my design and development workflow
              to prototype rapidly, iterate directly in code, and ship polished interfaces.
            </p>

            <ul className="space-y-2.5 mb-8">
              {profile.highlights.map(point => (
                <li key={point} className="flex items-start gap-2.5 text-[14px] text-[#444444]">
                  <HiCheckCircle className="text-[#111111] mt-0.5 shrink-0" size={16} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="pressable px-6 py-2.5 rounded-full bg-[#222222] hover:bg-black text-white text-[14px] font-medium"
            >
              View Resume
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="pressable inline-grid place-items-center px-5 py-2.5 rounded-full border border-[#EAEAEA] hover:border-[#111111] text-[#111111] text-[14px] font-medium"
            >
              <span className={`col-start-1 row-start-1 transition-opacity duration-150 ${copied ? 'opacity-0' : 'opacity-100'}`}>
                Copy Email
              </span>
              <span
                aria-hidden={!copied}
                className={`col-start-1 row-start-1 inline-flex items-center gap-1.5 text-emerald-700 transition-opacity duration-150 ${
                  copied ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <HiCheck size={15} aria-hidden="true" />
                Copied
              </span>
            </button>
          </div>
        </section>

        {/* Portrait + Quick Info Card */}
        <section className="bg-[#F7F7F7] border border-[#EAEAEA] rounded-[22px] p-7 sm:p-9 flex flex-col justify-between">
          <div className="mb-6">
            <img
              src={import.meta.env.BASE_URL + profile.aboutPhoto}
              alt={profile.name}
              className="w-full h-[260px] sm:h-[290px] object-cover object-[50%_68%] rounded-[16px] ring-1 ring-black/[0.06]"
            />
          </div>

          <div className="divide-y divide-[#E4E4E4]">
            {[
              { label: 'Discipline', value: 'Product Design & Design Engineering' },
              { label: 'Location', value: profile.location },
              { label: 'Experience', value: profile.experienceYears },
              { label: 'Education', value: profile.education },
              { label: 'Availability', value: 'Open to work', status: true },
              { label: 'Email', value: profile.email },
            ].map(row => (
              <div key={row.label} className="py-3 flex items-center justify-between gap-4 text-[14px]">
                <span className="text-[#6E6E6E]">{row.label}</span>
                {row.status ? (
                  <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {row.value}
                  </span>
                ) : (
                  <span className="font-medium text-[#111111] text-right">{row.value}</span>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Disciplines & Toolbox Bento Row */}
      <section className="bg-white border border-[#EAEAEA] rounded-[22px] p-7 sm:p-8 space-y-6">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1.5">
            Discipline
          </span>
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111111]">
            Product Design, Design Engineering &amp; AI-Assisted Workflows
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skillCategories.map(cat => (
            <div
              key={cat.id}
              className="p-5 rounded-[16px] bg-[#F7F7F7] border border-[#EAEAEA]"
            >
              <h3 className="text-[15px] font-semibold text-[#111111] mb-3">{cat.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map(skill => (
                  <span
                    key={skill.name}
                    className="px-2.5 py-1 rounded-full bg-white border border-[#EAEAEA] text-[12.5px] text-[#444444]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-[#EAEAEA]">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-3">
            Tools &amp; Stack
          </span>
          <div className="flex flex-wrap gap-2">
            {tools.map(tool => (
              <span
                key={tool}
                className="px-3.5 py-1.5 rounded-full bg-[#F7F7F7] border border-[#EAEAEA] text-[13px] font-medium text-[#333333]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Interests & Beyond Work Bento Row */}
      <section className="bg-white border border-[#EAEAEA] rounded-[22px] p-7 sm:p-8">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1.5">
          Beyond Work
        </span>
        <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111111] mb-5">
          Interests &amp; Curiosities
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.interests.map(item => (
            <div
              key={item.label}
              className="p-4 rounded-[16px] bg-[#F7F7F7] border border-[#EAEAEA]"
            >
              <h3 className="text-[14.5px] font-semibold text-[#111111] mb-1">{item.label}</h3>
              <p className="text-[13px] leading-relaxed text-[#666666]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Connect Bento Card */}
      <section className="bg-[#18181B] text-white rounded-[22px] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] mb-1.5">
            Let&apos;s build something thoughtful together.
          </h2>
          <p className="text-[14.5px] text-white/65">
            Open to product design and design engineering roles, freelance engagements, and collaborations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          {[
            { label: 'LinkedIn', href: profile.links.linkedin },
            { label: 'Behance', href: profile.links.behance },
            { label: 'GitHub', href: profile.links.github },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 hover:bg-white hover:text-[#111111] text-[13.5px] font-medium"
            >
              {link.label}
              <HiArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </section>
    </motion.div>
  )
}

export default AboutView
