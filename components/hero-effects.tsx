"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import { useTheme } from "next-themes"

export function HeroEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // เก็บ animation variables
  const animationRef = useRef<{
    width: number
    height: number
    particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      color: string
    }>
    connections: Array<{
      from: number
      to: number
      opacity: number
    }>
    lastTime: number
    animationId: number | null
  }>({
    width: 0,
    height: 0,
    particles: [],
    connections: [],
    lastTime: 0,
    animationId: null
  })

  // สีสำหรับธีม
  const colors = {
    dark: {
      primary: '#8A2BE2',
      secondary: '#00BCD4',
      accent: '#FF6B6B',
      background: 'rgba(0, 0, 0, 0.1)'
    },
    light: {
      primary: '#6366F1',
      secondary: '#06B6D4',
      accent: '#EF4444',
      background: 'rgba(255, 255, 255, 0.1)'
    }
  }

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    function resizeCanvas() {
      if (!canvas || !ctx) return

      animationRef.current.width = window.innerWidth
      animationRef.current.height = window.innerHeight

      const scale = window.devicePixelRatio || 1
      canvas.width = animationRef.current.width * scale
      canvas.height = animationRef.current.height * scale
      canvas.style.width = animationRef.current.width + 'px'
      canvas.style.height = animationRef.current.height + 'px'

      ctx.scale(scale, scale)

      // สร้าง particles ใหม่
      animationRef.current.particles = []
      const particleCount = 50
      
      for (let i = 0; i < particleCount; i++) {
        animationRef.current.particles.push({
          x: Math.random() * animationRef.current.width,
          y: Math.random() * animationRef.current.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.8 + 0.2,
          color: Math.random() > 0.5 ? 
            (theme === 'dark' ? colors.dark.primary : colors.light.primary) :
            (theme === 'dark' ? colors.dark.secondary : colors.light.secondary)
        })
      }
    }

    function updateParticles() {
      const particles = animationRef.current.particles
      const width = animationRef.current.width
      const height = animationRef.current.height

      particles.forEach(particle => {
        // อัปเดตตำแหน่ง
        particle.x += particle.vx
        particle.y += particle.vy

        // ตีกลับขอบ
        if (particle.x < 0 || particle.x > width) particle.vx *= -1
        if (particle.y < 0 || particle.y > height) particle.vy *= -1

        // จำกัดขอบ
        particle.x = Math.max(0, Math.min(width, particle.x))
        particle.y = Math.max(0, Math.min(height, particle.y))

        // อัปเดตสีตามธีม
        particle.color = Math.random() > 0.5 ? 
          (theme === 'dark' ? colors.dark.primary : colors.light.primary) :
          (theme === 'dark' ? colors.dark.secondary : colors.light.secondary)
      })

      // สร้าง connections ระหว่าง particles ที่อยู่ใกล้กัน
      animationRef.current.connections = []
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            animationRef.current.connections.push({
              from: i,
              to: j,
              opacity: (100 - distance) / 100 * 0.3
            })
          }
        }
      }
    }

    function draw(timestamp: number) {
      if (!ctx) return

      // อัปเดต particles ทุก 16ms (60fps)
      if (timestamp > animationRef.current.lastTime + 16) {
        updateParticles()
        animationRef.current.lastTime = timestamp
      }

      // ล้าง canvas
      ctx.clearRect(0, 0, animationRef.current.width, animationRef.current.height)

      const currentColors = theme === 'dark' ? colors.dark : colors.light

      // วาด connections
      animationRef.current.connections.forEach(connection => {
        const fromParticle = animationRef.current.particles[connection.from]
        const toParticle = animationRef.current.particles[connection.to]

        if (fromParticle && toParticle) {
          ctx.beginPath()
          ctx.moveTo(fromParticle.x, fromParticle.y)
          ctx.lineTo(toParticle.x, toParticle.y)
          ctx.strokeStyle = `rgba(139, 43, 226, ${connection.opacity})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      })

      // วาด particles
      animationRef.current.particles.forEach(particle => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.globalAlpha = particle.opacity
        ctx.fill()
        ctx.globalAlpha = 1

        // เพิ่ม glow effect
        ctx.shadowColor = particle.color
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 0.5, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()
        ctx.shadowBlur = 0
      })

      animationRef.current.animationId = requestAnimationFrame(draw)
    }

    function handleResize() {
      resizeCanvas()
    }

    // เริ่มต้นครั้งเดียว
    if (animationRef.current.animationId === null) {
      resizeCanvas()
      animationRef.current.animationId = requestAnimationFrame(draw)
    }

    // Event listeners
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationRef.current.animationId) {
        cancelAnimationFrame(animationRef.current.animationId)
        animationRef.current.animationId = null
      }
    }
  }, [mounted, theme])

  if (!mounted) {
    return (
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{
          opacity: 0.6
        }}
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-300 hidden md:block"
      style={{
        opacity: theme === 'dark' ? 0.7 : 0.5,
        filter: theme === 'dark' ? 'brightness(0.9)' : 'brightness(1.1)'
      }}
    />
  )
}

// Floating Elements Component
export function FloatingElements() {
  const elements = [
    { 
      icon: "HTML", 
      color: "#E34F26", 
      delay: 0, 
      x: 20, 
      y: 30,
      bgColor: "rgba(227, 79, 38, 0.1)"
    },
    { 
      icon: "CSS", 
      color: "#1572B6", 
      delay: 0.5, 
      x: 80, 
      y: 20,
      bgColor: "rgba(21, 114, 182, 0.1)"
    },
    { 
      icon: "JS", 
      color: "#F7DF1E", 
      delay: 1, 
      x: 70, 
      y: 70,
      bgColor: "rgba(247, 223, 30, 0.1)"
    },
    { 
      icon: "PHP", 
      color: "#777BB4", 
      delay: 1.5, 
      x: 15, 
      y: 80,
      bgColor: "rgba(119, 123, 180, 0.1)"
    },
    { 
      icon: "React", 
      color: "#61DAFB", 
      delay: 2, 
      x: 85, 
      y: 60,
      bgColor: "rgba(97, 218, 251, 0.1)"
    },
    { 
      icon: "C#", 
      color: "#239120", 
      delay: 2.5, 
      x: 30, 
      y: 50,
      bgColor: "rgba(35, 145, 32, 0.1)"
    },
    { 
      icon: "Node", 
      color: "#339933", 
      delay: 3, 
      x: 60, 
      y: 40,
      bgColor: "rgba(51, 153, 51, 0.1)"
    },
    { 
      icon: "SQL", 
      color: "#CC2927", 
      delay: 3.5, 
      x: 40, 
      y: 75,
      bgColor: "rgba(204, 41, 39, 0.1)"
    },
    { 
      icon: "WordPress", 
      color: "#21759B", 
      delay: 4, 
      x: 90, 
      y: 85,
      bgColor: "rgba(33, 117, 155, 0.1)"
    }
  ]

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden hidden md:block">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ 
            opacity: [0, 1, 0.9, 1],
            scale: [0, 1.1, 0.95, 1.05],
            y: [0, -15, 8, -5, 0],
            rotate: [-180, 0, 5, -5, 0]
          }}
          transition={{
            duration: 5,
            delay: element.delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
          className="absolute"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
          }}
        >
          <div
            className="px-2 py-1 rounded-md font-medium text-xs md:text-sm shadow-md border backdrop-blur-sm transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: element.bgColor,
              color: element.color,
              borderColor: element.color,
              boxShadow: `0 2px 8px ${element.color}15, 0 0 10px ${element.color}08`,
              filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.05))',
              opacity: 0.7
            }}
          >
            {element.icon}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
