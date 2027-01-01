import React, { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'

import Sidebar from './components/Sidebar'
import WorkGrid from './components/WorkGrid'
import ExperienceView from './components/ExperienceView'
import AboutView from './components/AboutView'
import CaseStudyModal from './components/CaseStudyModal'
import ResumeModal from './components/ResumeModal'

function App() {
  const [activeTab, setActiveTab] = useState('work')
  const [selectedProject, setSelectedProject] = useState(null)
  const [resumeOpen, setResumeOpen] = useState(false)

  const handleTabChange = tab => {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-white text-[#111111] print:min-h-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#111111] focus:text-white focus:text-[13px] focus:font-medium print:hidden"
        >
          Skip to main content
        </a>

        <div className="app-shell max-w-[1484px] mx-auto px-4 sm:px-5 lg:px-6 xl:px-7 py-4 lg:py-8">
          <div className="lg:flex lg:items-start lg:gap-6">
            <Sidebar
              activeTab={activeTab}
              onTabChange={handleTabChange}
              onOpenResume={() => setResumeOpen(true)}
            />

            <main id="main-content" className="flex-1 min-w-0 pb-10">
              {activeTab === 'work' && (
                <WorkGrid
                  onSelectProject={setSelectedProject}
                  onOpenResume={() => setResumeOpen(true)}
                />
              )}
              {activeTab === 'experience' && (
                <ExperienceView onOpenResume={() => setResumeOpen(true)} />
              )}
              {activeTab === 'about' && (
                <AboutView onOpenResume={() => setResumeOpen(true)} />
              )}
            </main>
          </div>
        </div>

        <AnimatePresence>
          {selectedProject && (
            <CaseStudyModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {resumeOpen && (
            <ResumeModal onClose={() => setResumeOpen(false)} />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
