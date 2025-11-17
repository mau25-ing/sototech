'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('inicio')
  const [isScrolled, setIsScrolled] = useState(false)

  const menuItems = [
    { id: 'inicio', label: 'INICIO' },
    { id: 'proyectos', label: 'PROYECTOS' },
    { id: 'sobre-mi', label: 'SOBRE MI' },
    { id: 'contacto', label: 'CONTACTO' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Detect active section based on scroll position
      const sections = ['inicio', 'profile', 'proyectos', 'skills', 'contacto']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            if (section === 'profile' || section === 'skills') {
              setActiveSection('sobre-mi')
            } else {
              setActiveSection(section)
            }
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    let targetId = sectionId
    if (sectionId === 'sobre-mi') {
      targetId = 'profile'
    }

    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4' : 'py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        {/* Logo/Nombre */}
        <div className="cursor-pointer" onClick={() => scrollToSection('inicio')}>
          <h1 className="text-white font-bold text-xl tracking-wider">
            MAURICIO SOTO
          </h1>
          <p className="text-white/60 text-[11px] tracking-wide mt-1">
            DESARROLLADOR FULL-STACK / INGENIERO DE SISTEMAS
          </p>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-9">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="relative text-white text-sm font-medium tracking-wide hover:text-primary transition-colors"
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary"
                  transition={{ duration: 0.3 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white">
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </motion.nav>
  )
}
