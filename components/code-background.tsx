"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"

export function CodeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // ใช้ useRef เพื่อเก็บ animation variables
  const animationRef = useRef<{
    width: number
    height: number
    isDarkMode: boolean
    charIndex: number
    lineIndex: number
    cursorVisible: boolean
    lastTime: number
    animationId: number | null
  }>({
    width: 0,
    height: 0,
    isDarkMode: theme === 'dark',
    charIndex: 0,
    lineIndex: 0,
    cursorVisible: true,
    lastTime: 0,
    animationId: null
  })

  // โค้ดตัวอย่างที่แสดงผล
  const codeLines = [
    '// Full Stack Project Initialization',
    "import React, { useState, useEffect } from 'react';",
    'function UserList() {',
    '  const [data, setData] = useState([]);',
    '  useEffect(() => {',
    '    // Fetch data from ASP.NET Web API',
    "    fetch('/api/users/active')",
    '      .then(res => res.json())',
    '      .then(json => setData(json));',
    '  }, []);',
    '  // ASP.NET Backend Logic (C# context)',
    '  [HttpGet("active")]',
    '  public IActionResult GetActiveUsers() {',
    '    // Data access using SQL Server/MySQL',
    '    string sql = "SELECT Username, Email FROM dbo.Users WHERE IsActive = 1;";',
    '    // ... dbContext.ExecuteQuery(sql);',
    '    return Ok(users);',
    '  }',
    '  return ( <div>...</div> );',
    '}',
    '// Deployment to production pipeline... complete.'
  ]

  // ธีมสี
  const colors = {
    dark: {
      background: '#000000',
      text: 'rgba(0, 188, 212, 0.8)',
      cursor: '#8A2BE2'
    },
    light: {
      background: '#ffffff',
      text: 'rgba(138, 43, 226, 0.5)',
      cursor: '#00BCD4'
    }
  }

  const lineHeight = 20
  const typingSpeed = 40
  const blinkSpeed = 500

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // อัปเดต theme แบบ smooth
    animationRef.current.isDarkMode = theme === 'dark'

    function resizeCanvas() {
      if (!canvas || !ctx) return
      
      animationRef.current.width = window.innerWidth
      animationRef.current.height = window.innerHeight
      
      // รองรับ High DPI/Retina Display
      const scale = window.devicePixelRatio || 1
      
      canvas.width = animationRef.current.width * scale
      canvas.height = animationRef.current.height * scale
      canvas.style.width = animationRef.current.width + 'px'
      canvas.style.height = animationRef.current.height + 'px'
      
      ctx.scale(scale, scale)
      ctx.font = '14px monospace'
    }

    function drawCode(timestamp: number) {
      if (!ctx) return
      
      if (timestamp < animationRef.current.lastTime + typingSpeed) {
        animationRef.current.animationId = requestAnimationFrame(drawCode)
        return
      }
      animationRef.current.lastTime = timestamp

      const currentColors = animationRef.current.isDarkMode ? colors.dark : colors.light

      // ล้าง Canvas
      ctx.fillStyle = currentColors.background
      ctx.fillRect(0, 0, animationRef.current.width, animationRef.current.height)
      
      // วาดโค้ดที่พิมพ์เสร็จแล้วและกำลังพิมพ์
      ctx.fillStyle = currentColors.text
      ctx.font = '14px monospace'
      ctx.textBaseline = 'top'

      let yPos = 50
      const scale = window.devicePixelRatio || 1

      for (let i = 0; i <= animationRef.current.lineIndex && i < codeLines.length; i++) {
        const line = codeLines[i]
        
        if (i < animationRef.current.lineIndex) {
          ctx.fillText(line, 50, yPos)
        } else {
          const currentText = line.substring(0, animationRef.current.charIndex)
          ctx.fillText(currentText, 50, yPos)

          // วาดเคอร์เซอร์ที่กะพริบ
          if (animationRef.current.cursorVisible && ctx) {
            const textMetrics = ctx.measureText(currentText)
            const cursorX = 50 + textMetrics.width / scale
            
            ctx.fillStyle = currentColors.cursor
            ctx.fillRect(cursorX, yPos, 2, lineHeight * 0.8)
          }
        }
        yPos += lineHeight
      }
      
      // อัปเดตสถานะการพิมพ์
      if (animationRef.current.lineIndex < codeLines.length) {
        if (animationRef.current.charIndex < codeLines[animationRef.current.lineIndex].length) {
          animationRef.current.charIndex++
        } else {
          animationRef.current.lineIndex++
          animationRef.current.charIndex = 0
          if (animationRef.current.lineIndex >= codeLines.length) {
            animationRef.current.lineIndex = 0
          }
        }
      }

      // อัปเดตสถานะการกะพริบของเคอร์เซอร์
      if (timestamp % blinkSpeed < blinkSpeed / 2) {
        animationRef.current.cursorVisible = true
      } else {
        animationRef.current.cursorVisible = false
      }
      
      animationRef.current.animationId = requestAnimationFrame(drawCode)
    }

    function handleResize() {
      resizeCanvas()
    }

    // เริ่มต้นครั้งเดียว
    if (animationRef.current.animationId === null) {
      resizeCanvas()
      animationRef.current.animationId = requestAnimationFrame(drawCode)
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
  }, [mounted]) // ลบ theme ออกจาก dependency

  // แยก useEffect สำหรับ theme changes
  useEffect(() => {
    if (mounted) {
      animationRef.current.isDarkMode = theme === 'dark'
    }
  }, [theme, mounted])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-300 hidden md:block"
      style={{ 
        opacity: mounted && theme === 'dark' ? 0.9 : 0.95,
        filter: mounted && theme === 'dark' ? 'brightness(0.95)' : 'brightness(1)'
      }}
    />
  )
}
