// App.jsx — Warm cream, minimal, editorial portfolio layout

import React from 'react'

import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import Projects   from './components/Projects'
import Skills     from './components/Skills'
import Experience from './components/Experience'
import Interests  from './components/Interests'
import Contact    from './components/Contact'

function App() {
  return (
    <div className="bg-[#F5F0E8] text-[#1A1410] overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Interests />
        <Contact />
      </main>
    </div>
  )
}

export default App
