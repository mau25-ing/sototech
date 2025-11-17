'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function ScrollIndicators() {
  const [activeIndex, setActiveIndex] = useState(0)

  const sections = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'profile', label: 'Perfil' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'skills', label: 'Skills' },
    { id: 'contacto', label: 'Contacto' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2

      sections.forEach((section, index) => {
        const element = document.getElementById(section.id)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveIndex(index)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="fixed right-12 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center space-y-6">
      {sections.map((section, index) => (
        <div
          key={section.id}
          className="relative group cursor-pointer"
          onClick={() => scrollToSection(section.id)}
        >
          {/* Circle Indicator */}
          <motion.div
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? 'bg-primary scale-150 glow-cyan'
                : 'bg-white/30 hover:bg-white/50'
            }`}
            whileHover={{ scale: 1.5 }}
          />

          {/* Tooltip */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="bg-background-dark/90 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap border border-white/10">
              {section.label}
            </div>
          </div>

          {/* Connecting Line */}
          {index < sections.length - 1 && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-6 bg-white/20" />
          )}
        </div>
      ))}
    </div>
  )
}
