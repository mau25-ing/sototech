'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { Brain, Network, Code } from 'lucide-react'

export default function Profile() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="profile" className="section-container">
      <motion.div
        ref={ref}
        className="max-w-5xl w-full glass-strong rounded-3xl p-12 md:p-16 z-10"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-12">
          <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-2">
            MAURICIO SOTO
          </h2>
          <p className="text-2xl md:text-3xl font-light text-white/80 mb-6">
            Disruptive Web Developer
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
        </motion.div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-5 gap-8">
          {/* Columna Izquierda - 40% */}
          <motion.div variants={itemVariants} className="md:col-span-2 space-y-6">
            {/* Card de Edad */}
            <div className="bg-[#0f1829]/80 rounded-2xl p-8 border-l-4 border-primary">
              <div className="text-[120px] font-black text-primary leading-none">
                21
              </div>
              <p className="text-sm font-medium text-white/70 tracking-wide mt-2">
                YEARS OLD / SYSTEMS ENGINEER FROM UPN
              </p>
            </div>

            {/* Avatar */}
            <div className="rounded-2xl aspect-square relative overflow-hidden border border-primary/30">
              <Image
                src="/assets/images/avatar.png"
                alt="Mauricio Soto - Avatar"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark/30 to-transparent" />
            </div>
          </motion.div>

          {/* Columna Derecha - 60% */}
          <motion.div variants={itemVariants} className="md:col-span-3 space-y-8">
            <h3 className="text-2xl font-bold text-white">PROFILE</h3>

            <p className="text-base leading-relaxed text-white/85">
              My journey in software development began at a young age, fueled by an insatiable{' '}
              <span className="text-primary font-bold">CURIOSITY</span>. I see coding not just as logic,
              but as an <span className="text-primary font-bold">ART</span> form, where creativity meets
              functionality. I am <span className="text-primary font-bold">PROACTIVE</span> and constantly
              seeking new challenges with an{' '}
              <span className="text-primary font-bold">ENTREPRENEURIAL spirit</span>. I specialize in
              crafting innovative solutions across web, machine learning, and AI integration.
            </p>

            {/* Iconos de Especialización */}
            <div className="flex flex-wrap gap-10 pt-6">
              <div className="flex flex-col items-center group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <Brain className="w-7 h-7 text-primary" />
                </div>
                <p className="text-xs text-white/80 text-center font-medium">
                  Machine<br />Learning
                </p>
              </div>

              <div className="flex flex-col items-center group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <Network className="w-7 h-7 text-primary" />
                </div>
                <p className="text-xs text-white/80 text-center font-medium">
                  AI<br />Integration
                </p>
              </div>

              <div className="flex flex-col items-center group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-all group-hover:scale-110">
                  <Code className="w-7 h-7 text-primary" />
                </div>
                <p className="text-xs text-white/80 text-center font-medium">
                  Web & Mobile<br />Development
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Progress Bar Decorativa */}
        <motion.div
          variants={itemVariants}
          className="mt-12 h-1 bg-gray-800 rounded-full overflow-hidden"
        >
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: '50%' } : { width: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
