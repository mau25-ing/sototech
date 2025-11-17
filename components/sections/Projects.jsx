'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Mountain, Gamepad2, Atom, Smartphone, Camera, Activity } from 'lucide-react'
import { Github, Linkedin, Twitter } from 'lucide-react'

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const projects = [
    {
      id: 1,
      title: 'PERÚ ON ICE',
      subtitle: 'LANDING PAGE',
      description: 'Diseño y desarrollo de una página de inicio promocional con animaciones en 3D.',
      icon: Mountain,
      link: 'https://peruonice.com',
    },
    {
      id: 2,
      title: 'USALATINOPRIME',
      subtitle: 'SOFTWARE WEB',
      description: 'Plataforma de gestión de clientes y servicios para el mercado latinoamericano en EEUU.',
      icon: Gamepad2,
      link: 'https://cliente.usalatinoprime.com/',
    },
    {
      id: 3,
      title: 'DIGNITA TECH',
      subtitle: 'PÁGINA RPA',
      description: 'Implementación de soluciones robóticas de procesos para sitios web empresariales.',
      icon: Atom,
      link: 'https://anthonygg12.github.io/Mineras/',
    },
    {
      id: 4,
      title: 'MAU OTERO',
      subtitle: 'PRODUCTORA DIGITAL',
      description: 'Sitio web para productora digital con diseño moderno y portafolio de proyectos creativos.',
      icon: Camera,
      link: 'https://mauricio-25.github.io/mau-otero/',
    },
    {
      id: 5,
      title: 'MEDML',
      subtitle: 'LANDING PAGE IA',
      description: 'Landing page para empresa de medicina que integra inteligencia artificial en diagnósticos médicos.',
      icon: Activity,
      link: 'https://mauricio-25.github.io/medml/',
    },
    {
      id: 6,
      title: 'PERÚ ON ICE',
      subtitle: 'APP MÓVIL',
      description: 'Aplicación móvil para reserva de tours y experiencias en destinos fríos de Perú.',
      icon: Smartphone,
      link: 'https://peruonice.com',
      featured: true,
    },
  ]

  return (
    <section id="proyectos" className="min-h-screen py-20 px-4 md:px-8 flex flex-col justify-center relative">
      <div className="max-w-6xl mx-auto w-full z-10" ref={ref}>
        {/* Header */}
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold text-white mb-16 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.6 }}
        >
          PROYECTOS DESTACADOS
        </motion.h2>

        {/* Grid de Proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`bg-[#0a0e1a]/60 backdrop-blur-md rounded-2xl p-8 border-2 ${
                project.featured ? 'border-primary border-[3px] glow-cyan' : 'border-primary/50 border-glow'
              } hover:-translate-y-2 transition-all duration-300 cursor-pointer group`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Logo/Icon */}
              <div className="mb-6">
                {project.isImage ? (
                  <div className="w-28 h-28 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/30">
                    <Code className="w-12 h-12 text-primary" />
                  </div>
                ) : (
                  project.icon && <project.icon className="w-28 h-28 text-primary" strokeWidth={1.5} />
                )}
              </div>

              {/* Título */}
              <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>

              {/* Subtítulo */}
              <p className="text-xs text-primary tracking-widest mb-4">{project.subtitle}</p>

              {/* Descripción */}
              <p className="text-sm text-white/75 leading-relaxed mb-6">{project.description}</p>

              {/* Botón */}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-background-dark font-bold text-xs py-3 px-7 rounded-full hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/50 inline-flex items-center space-x-2 group-hover:scale-105"
                >
                  <span>VER PROYECTO</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          className="flex items-center justify-between pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {/* Iconos Sociales */}
          <div className="flex items-center space-x-4">
            <a href="https://www.linkedin.com/in/mauricio-sb/" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://github.com/Mauricio-25" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-white/50">
            © 2025 MAURICIO SOTO. HECHO EN PERÚ
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function Code({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  )
}
