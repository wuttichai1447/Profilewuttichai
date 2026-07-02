"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { motion } from "motion/react"
import { useLanguage } from "./language-context"
import { CodeBackground } from "./code-background"
import { HeroEffects, FloatingElements } from "./hero-effects"

export function Hero() {
  const { t } = useLanguage()
  
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden pt-16">
      {/* พื้นหลังโค้ดที่กำลังพิมพ์ - ด้านซ้าย (PC เท่านั้น) */}
      <div className="absolute inset-0 w-1/2 z-0 hidden md:block">
        <CodeBackground />
      </div>
      
      {/* เอฟเฟกต์พิเศษ - ด้านขวา (PC เท่านั้น) */}
      <div className="absolute inset-0 w-1/2 left-1/2 z-0 hidden md:block">
        <HeroEffects />
        <FloatingElements />
      </div>
      
      {/* Overlay เพื่อให้ข้อความอ่านง่าย */}
      <div className="absolute inset-0 bg-background/15 dark:bg-background/20 z-[1] md:bg-transparent"></div>
      
      {/* เนื้อหาด้านหน้า */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            {t.hero.title}
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-foreground">
            {t.hero.subtitle}
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t.hero.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <Button size="lg" onClick={() => scrollToSection("projects")}>
            {t.hero.viewProjects}
          </Button>
          <Button variant="outline" size="lg" onClick={() => scrollToSection("contact")}>
            {t.hero.getInTouch}
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center gap-6 mb-12"
        >
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full hover:bg-primary/10 transition-colors"
            asChild
          >
            <a 
              href="https://github.com/wuttichai1447" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              <Github className="h-5 w-5" />
            </a>
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full hover:bg-primary/10 transition-colors"
            asChild
          >
            <a 
              href="https://www.linkedin.com/in/%E0%B8%A7%E0%B8%B8%E0%B8%92%E0%B8%B4%E0%B8%8A%E0%B8%B1%E0%B8%A2-%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B8%A3%E0%B8%9E%E0%B8%B9%E0%B8%A5%E0%B8%9C%E0%B8%A5-2058541a6/?originalSubdomain=th" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full hover:bg-primary/10 transition-colors"
            asChild
          >
            <a 
              href="mailto:wuttichai14472@gmail.com"
              aria-label="Send Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="animate-bounce"
        >
          <Button variant="ghost" size="icon" onClick={() => scrollToSection("about")} className="rounded-full">
            <ArrowDown className="h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
