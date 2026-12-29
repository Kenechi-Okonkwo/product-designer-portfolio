import React, { useState } from 'react'
import { AnimatePresence } from 'framer-motion'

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
    <div className="min-h-screen bg-white text-[#111111] print:min-h-0">
      <div className="app-shell max-w-[1484px] mx-auto px-4 sm:px-5 lg:px-6 xl:px-7 py-4 lg:py-8">
        <div className="lg:flex lg:items-start lg:gap-6">
          <Sidebar
            activeTab={activeTab}
            onTabChange={handleTabChange}
            onOpenResume={() => setResumeOpen(true)}
          />

          <main className="flex-1 min-w-0 pb-10">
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
  )
}

export default App
