'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Server, Brain, Plug, Cloud, Globe, Smartphone } from 'lucide-react'

// Componente de Gráfico Circular
function CircularProgress({ percentage, icon: Icon, title, subtitle, delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const radius = 80
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative w-44 h-44">
        {/* Background Circle */}
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="88"
            cy="88"
            r={radius}
            stroke="#0d1829"
            strokeWidth="12"
            fill="none"
          />
          {/* Progress Circle */}
          <motion.circle
            cx="88"
            cy="88"
            r={radius}
            stroke="url(#gradient-cyan)"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset } : { strokeDashoffset: circumference }}
            transition={{ duration: 1.5, delay, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="gradient-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00d9ff" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
        </svg>

        {/* Icon in Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="w-12 h-12 text-primary" />
        </div>

        {/* Labels */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2">
          <p className="text-sm text-white font-medium whitespace-nowrap">{title}</p>
        </div>
        {subtitle && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center">
            <p className="text-xs text-white/60 whitespace-nowrap">{subtitle}</p>
          </div>
        )}
      </div>
    </div>
  )
}

// Componente de Barra de Progreso
function SkillBar({ title, percentage, icon: Icon, subSkills = [], delay = 0 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="mb-10">
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <div className="h-9 bg-[#0d1829] rounded-lg overflow-hidden relative">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-[#2563eb] rounded-lg flex items-center justify-end pr-4"
              initial={{ width: 0 }}
              animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
              transition={{ duration: 1, delay, ease: 'easeOut' }}
            >
              {/* Decorative Data Bars */}
              <div className="flex items-center space-x-0.5 opacity-50">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-0.5 h-4 bg-white rounded-full" />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* SubSkills */}
      {subSkills.length > 0 && (
        <div className="ml-16 space-y-2">
          {subSkills.map((skill, index) => (
            <div key={index} className="flex items-center justify-between text-xs text-white/70">
              <span>{skill.name}</span>
              <div className="flex-1 mx-4 h-2 bg-[#0d1829] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary/60 to-secondary/60 rounded-full"
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.percentage}%` } : { width: 0 }}
                  transition={{ duration: 0.8, delay: delay + 0.2 + index * 0.1 }}
                />
              </div>
              <span className="text-primary/80">{skill.percentage}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const scrollToProjects = () => {
    const element = document.getElementById('proyectos')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="skills" className="min-h-screen py-20 px-4 md:px-8 flex flex-col justify-center relative">
      <div className="max-w-6xl mx-auto w-full z-10" ref={ref}>
        {/* Header */}
        <motion.h2
          className="text-5xl md:text-7xl font-extrabold text-white mb-16 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.6 }}
        >
          TECHNICAL EXPERTISE
        </motion.h2>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Columna Izquierda - Gráficos Circulares (45%) */}
          <div className="lg:col-span-2 space-y-16">
            {/* Fila 1: Web Development */}
            <div className="grid grid-cols-2 gap-8">
              <CircularProgress
                percentage={85}
                icon={Globe}
                title="REACT"
                subtitle="NEXT.JS TAILWIND"
                delay={0.2}
              />
              <CircularProgress
                percentage={75}
                icon={Smartphone}
                title="REACT NATIVE"
                subtitle="MOBILE DEV"
                delay={0.4}
              />
            </div>

            {/* Fila 2: Mobile & UI/UX */}
            <div className="grid grid-cols-2 gap-8">
              <CircularProgress
                percentage={80}
                icon={Smartphone}
                title="MOBILE"
                subtitle="React Native"
                delay={0.6}
              />
              <CircularProgress
                percentage={75}
                icon={Globe}
                title="UI/UX"
                subtitle="FIGMA"
                delay={0.8}
              />
            </div>
          </div>

          {/* Columna Derecha - Barras de Progreso (55%) */}
          <div className="lg:col-span-3">
            <SkillBar
              title="BACKEND & DATABASES"
              percentage={85}
              icon={Server}
              delay={0.3}
              subSkills={[
                { name: 'NODE.JS', percentage: 85 },
                { name: 'PHP', percentage: 70 },
                { name: 'MYSQL', percentage: 90 },
                { name: 'POSTGRESQL', percentage: 80 },
                { name: 'MONGODB', percentage: 75 },
              ]}
            />

            <SkillBar
              title="MACHINE LEARNING & AI"
              percentage={90}
              icon={Brain}
              delay={0.5}
              subSkills={[
                { name: 'PYTHON', percentage: 90 },
                { name: 'PYTORCH', percentage: 75 },
                { name: 'TENSORFLOW', percentage: 70 },
              ]}
            />

            <SkillBar
              title="API INTEGRATION"
              percentage={80}
              icon={Plug}
              delay={0.7}
            />

            <SkillBar
              title="CLOUD SERVICES"
              percentage={70}
              icon={Cloud}
              delay={0.9}
            />
          </div>
        </div>

        {/* Botón Explore Projects */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <button onClick={scrollToProjects} className="btn-primary">
            EXPLORE PROJECTS
          </button>
        </motion.div>
      </div>
    </section>
  )
}
