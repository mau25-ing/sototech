'use client'

import { useEffect, useMemo } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'

export default function Background() {
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    })
  }, [])

  const options = useMemo(
    () => ({
      background: {
        color: {
          value: 'transparent',
        },
      },
      fpsLimit: 60,
      particles: {
        color: {
          value: '#ffffff',
        },
        links: {
          color: '#1e3a5f',
          distance: 150,
          enable: true,
          opacity: 0.1,
          width: 1,
        },
        move: {
          direction: 'none',
          enable: true,
          outModes: {
            default: 'bounce',
          },
          random: true,
          speed: 0.5,
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 80,
        },
        opacity: {
          value: { min: 0.2, max: 0.6 },
          animation: {
            enable: true,
            speed: 0.5,
            minimumValue: 0.2,
          },
        },
        shape: {
          type: 'circle',
        },
        size: {
          value: { min: 2, max: 4 },
        },
      },
      detectRetina: true,
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: 'grab',
          },
        },
        modes: {
          grab: {
            distance: 140,
            links: {
              opacity: 0.3,
            },
          },
        },
      },
    }),
    []
  )

  return (
    <>
      {/* Gradient Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a8b9d] via-[#1e3a5f] to-[#2d1b4e]" />

        {/* Geometric Elements - Constellation Pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="constellation" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="#1e3a5f" />
              <circle cx="80" cy="60" r="1.5" fill="#1e3a5f" />
              <circle cx="150" cy="30" r="1" fill="#1e3a5f" />
              <circle cx="120" cy="120" r="1.5" fill="#1e3a5f" />
              <circle cx="40" cy="150" r="1" fill="#1e3a5f" />
              <line x1="20" y1="20" x2="80" y2="60" stroke="#1e3a5f" strokeWidth="0.5" />
              <line x1="80" y1="60" x2="150" y2="30" stroke="#1e3a5f" strokeWidth="0.5" />
              <line x1="120" y1="120" x2="40" y2="150" stroke="#1e3a5f" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#constellation)" />
        </svg>

        {/* Larger Geometric Elements for Depth */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#1e3a5f] opacity-5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#2d1b4e] opacity-5 blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-[#1a8b9d] opacity-5 blur-2xl" />
      </div>

      {/* Particles */}
      <div className="fixed inset-0 z-0">
        <Particles options={options} />
      </div>
    </>
  )
}
