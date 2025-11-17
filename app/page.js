'use client'

import Background from '@/components/Background'
import Navigation from '@/components/Navigation'
import ScrollIndicators from '@/components/ScrollIndicators'
import Hero from '@/components/sections/Hero'
import Profile from '@/components/sections/Profile'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Background Effects */}
      <Background />

      {/* Navigation */}
      <Navigation />

      {/* Scroll Indicators */}
      <ScrollIndicators />

      {/* Sections */}
      <div className="relative z-10">
        <Hero />
        <Profile />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </main>
  )
}
