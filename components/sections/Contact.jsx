'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Linkedin, Github, Mail } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Construir mensaje para WhatsApp
    const message = `Hola Mauricio, soy ${formData.name}\n\nEmail: ${formData.email}\n\nMensaje:\n${formData.message}`

    // Codificar mensaje y abrir WhatsApp
    const whatsappUrl = `https://wa.me/51973546593?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')

    // Limpiar formulario
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contacto" className="section-container">
      <motion.div
        ref={ref}
        className="max-w-4xl w-full z-10 relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.6 }}
      >
        {/* Radial Gradient Background */}
        <div className="absolute inset-0 bg-gradient-radial from-[#1e3a5f]/40 via-transparent to-transparent rounded-[30px] blur-3xl" />

        <div className="relative glass-strong rounded-[30px] p-12 md:p-16 border border-white/10 shadow-2xl">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Columna Izquierda - Formulario (65%) */}
            <div className="md:col-span-2">
              {/* Header */}
              <motion.div
                className="mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="text-6xl md:text-7xl font-extrabold text-white mb-2 tracking-tight">
                  CONTACTO
                </h2>
                <p className="text-base text-white/70 leading-relaxed">
                  Hablemos. Envíame un mensaje o encuéntrame en línea.
                </p>
              </motion.div>

              {/* Formulario */}
              <motion.form
                onSubmit={handleSubmit}
                className="space-y-5"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="NOMBRE COMPLETO"
                  required
                  className="w-full bg-[#1a2847]/40 border-[1.5px] border-primary/30 rounded-3xl px-6 py-5 text-white placeholder:text-white/50 focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(0,217,255,0.3)] transition-all"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="CORREO ELECTRÓNICO"
                  required
                  className="w-full bg-[#1a2847]/40 border-[1.5px] border-primary/30 rounded-3xl px-6 py-5 text-white placeholder:text-white/50 focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(0,217,255,0.3)] transition-all"
                />

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="MENSAJE"
                  required
                  rows={5}
                  className="w-full bg-[#1a2847]/40 border-[1.5px] border-primary/30 rounded-3xl px-6 py-5 text-white placeholder:text-white/50 focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(0,217,255,0.3)] transition-all resize-none"
                />

                <div className="flex justify-center pt-4">
                  <button
                    type="submit"
                    className="btn-gradient"
                  >
                    ENVIAR MENSAJE
                  </button>
                </div>
              </motion.form>

              {/* Footer */}
              <motion.p
                className="text-sm text-white/60 text-center mt-8"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                Hecho con <span className="text-red-400">♡</span> desde Perú.
              </motion.p>
            </div>

            {/* Columna Derecha - Iconos de Contacto (35%) */}
            <motion.div
              className="flex flex-col justify-center space-y-10"
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/mauricio-sb/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 cursor-pointer">
                  <Linkedin className="w-7 h-7 text-primary" />
                </div>
                <p className="text-sm text-white/80 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  LinkedIn
                </p>
              </a>

              {/* LinkedIn (duplicado en diseño original) */}
              <a
                href="https://www.linkedin.com/in/mauricio-sb/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 cursor-pointer">
                  <Linkedin className="w-7 h-7 text-primary" />
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/Mauricio-25"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 cursor-pointer">
                  <Github className="w-7 h-7 text-primary" />
                </div>
                <p className="text-sm text-white/80 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  GitHub
                </p>
              </a>

              {/* Email */}
              <a
                href="mailto:mauriciosoto2508@gmail.com"
                className="group flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 cursor-pointer">
                  <Mail className="w-7 h-7 text-primary" />
                </div>
                <p className="text-xs text-white/80 mt-3 text-center max-w-[200px]">
                  mauriciosoto2508@gmail.com
                </p>
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
