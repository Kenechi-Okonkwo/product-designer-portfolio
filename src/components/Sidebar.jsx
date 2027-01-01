import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HiCheck } from 'react-icons/hi2'
import { profile } from '../data/projects'

const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
]

function Sidebar({ activeTab, onTabChange, onOpenResume }) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `Copied ${profile.email} to clipboard` : ''}
      </span>

      {/* Desktop floating vertical sidebar rail */}
      <aside className="hidden lg:flex flex-col w-[148px] shrink-0 sticky top-8 h-[calc(100dvh-4rem)] min-h-[600px] max-h-[820px] bg-[#F7F7F7] border border-[#EAEAEA] rounded-[22px] px-3 py-6">
        {/* Primary views */}
        <nav aria-label="Primary navigation" className="flex flex-col gap-1">
          {navItems.map(item => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onTabChange(item.id)}
                className={`pressable relative w-full text-left px-4 py-2 rounded-full text-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/40 ${
                  isActive
                    ? 'text-[#111111] font-medium'
                    : 'text-[#555555] hover:text-[#111111]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebarActivePill"
                    transition={{ type: 'spring', duration: 0.32, bounce: 0.1 }}
                    className="absolute inset-0 bg-white rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-black/[0.04]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Secondary links — cleanly spaced beneath primary nav, matching reference */}
        <div className="mt-10 flex flex-col gap-1">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable w-full text-left px-4 py-1.5 rounded-full text-[14px] text-[#555555] hover:text-[#111111]"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable w-full text-left px-4 py-1.5 rounded-full text-[14px] text-[#555555] hover:text-[#111111]"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="pressable w-full text-left px-4 py-1.5 rounded-full text-[14px] text-[#555555] hover:text-[#111111]"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="pressable w-full text-left px-4 py-1.5 rounded-full text-[14px] text-[#555555] hover:text-[#111111] inline-grid items-center"
          >
            <span className={`col-start-1 row-start-1 transition-opacity duration-150 ${copied ? 'opacity-0' : 'opacity-100'}`}>
              Copy Email
            </span>
            <span
              aria-hidden={!copied}
              className={`col-start-1 row-start-1 inline-flex items-center gap-1 text-emerald-700 font-medium transition-opacity duration-150 ${
                copied ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <HiCheck size={14} aria-hidden="true" />
              Copied
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile & tablet sticky top navigation bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EAEAEA] -mx-4 sm:-mx-6 px-4 sm:px-6 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <nav
            aria-label="Mobile navigation"
            className="inline-flex items-center bg-[#F7F7F7] border border-[#EAEAEA] rounded-full p-1"
          >
            {navItems.map(item => {
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onTabChange(item.id)}
                  className={`pressable px-3 sm:px-3.5 py-1.5 rounded-full text-[12.5px] sm:text-[13px] ${
                    isActive
                      ? 'bg-white text-[#111111] font-medium shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                      : 'text-[#555555] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="pressable inline-grid place-items-center px-2.5 sm:px-3 py-1.5 rounded-full border border-[#EAEAEA] text-[12px] sm:text-[12.5px] font-medium text-[#555555] hover:text-[#111111] hover:border-[#CCCCCC]"
            >
              <span className={`col-start-1 row-start-1 transition-opacity duration-150 ${copied ? 'opacity-0' : 'opacity-100'}`}>
                Email
              </span>
              <span
                aria-hidden={!copied}
                className={`col-start-1 row-start-1 inline-flex items-center gap-1 text-emerald-700 transition-opacity duration-150 ${
                  copied ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <HiCheck size={12} aria-hidden="true" />
                Copied
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="pressable px-3 sm:px-3.5 py-1.5 rounded-full bg-[#222222] text-white text-[12px] sm:text-[12.5px] font-medium hover:bg-black"
            >
              Resume
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

export default Sidebar
