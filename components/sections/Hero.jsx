'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  const scrollToProjects = () => {
    const element = document.getElementById('proyectos')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="inicio" className="section-container">
      <motion.div
        className="text-center z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Nombre Principal */}
        <motion.h1
          variants={itemVariants}
          className="text-7xl md:text-8xl font-extrabold text-white tracking-wider mb-3"
        >
          MAURICIO SOTO
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg font-light text-white/70 tracking-[0.2em] mb-9"
        >
          DESARROLLADOR FULL-STACK / INGENIERO DE SISTEMAS
        </motion.p>

        {/* Frase Motivacional */}
        <motion.p
          variants={itemVariants}
          className="text-3xl md:text-4xl font-serif italic text-white mb-12 px-4"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          El software es arte: un puente hacia un mundo mejor
        </motion.p>

        {/* Botón CTA */}
        <motion.div variants={itemVariants}>
          <button
            onClick={scrollToProjects}
            className="btn-primary group relative overflow-hidden"
          >
            <span className="relative z-10">EXPLORA MIS PROYECTOS</span>

            {/* Hover Effect */}
            <motion.div
              className="absolute inset-0 bg-primary/20"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </motion.div>

        {/* Floating Decorative Elements */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full opacity-60"
          animate={{
            y: [0, -30, 0],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-secondary rounded-full opacity-40"
          animate={{
            y: [0, -40, 0],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </motion.div>
    </section>
  )
}
