"use client"

import { useParams, useRouter } from 'next/navigation'
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ExternalLink, Github, Calendar, User, Code, Globe, ChevronLeft, ChevronRight, X } from "lucide-react"
import Image from 'next/image'
import { useState, useEffect } from "react"
import { projects } from "@/lib/projects-data"
import { Navbar } from "@/components/navbar"
import { useLanguage } from "@/components/language-context"

export default function ProjectDetail() {
  const { t } = useLanguage()
  const params = useParams()
  const router = useRouter()
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  
  const rawSlug = Array.isArray(params.slug) ? params.slug[0] : params.slug
  const decodedSlug = rawSlug ? decodeURIComponent(rawSlug) : ""
  const normalizeSlug = (value: string) =>
    value.trim().toLowerCase().replace(/\s+/g, "-").normalize("NFC")

  // หาโปรเจคจาก slug (รองรับ URL encoded ภาษาไทย)
  const originalProject = projects.find(
    (p) =>
      normalizeSlug(p.title) === normalizeSlug(rawSlug ?? "") ||
      normalizeSlug(p.title) === normalizeSlug(decodedSlug)
  )
  
  // หาข้อมูลที่แปลแล้ว
  const translatedProject = t.projects.projects.find(p => 
    p.title === originalProject?.title
  )
  
  // รวมข้อมูล
  const project = originalProject && translatedProject ? {
    ...originalProject,
    ...translatedProject
  } : originalProject

  const galleryImages = project
    ? [project.image, ...(project.additionalImages ?? [])].filter(Boolean)
    : []

  useEffect(() => {
    if (galleryImages.length <= 1) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length)
      } else if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % galleryImages.length)
      } else if (e.key === "Escape") {
        setLightboxOpen(false)
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [galleryImages.length])

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center pt-32">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
            <p className="text-muted-foreground mb-8">The project you're looking for doesn't exist.</p>
            <Button onClick={() => router.push('/#projects')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const goPrev = () =>
    setActiveIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length)
  const goNext = () =>
    setActiveIndex((i) => (i + 1) % galleryImages.length)

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Navbar />
      {/* Header */}
      <div className="bg-muted/30 dark:bg-muted/10 border-b border-border/50 pt-16 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-between"
          >
            <Button
              variant="ghost"
              onClick={() => router.push('/#projects')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
{t.projects.backToProjects}
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Project Images */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              {/* Main Viewer / Carousel */}
              <div className="relative h-[360px] sm:h-[460px] md:h-[520px] bg-muted dark:bg-muted/50 rounded-lg overflow-hidden border border-border/50 dark:border-border/30 shadow-sm dark:shadow-lg transition-all duration-300">
                <Image
                  src={galleryImages[activeIndex]}
                  alt={`${project.title} screenshot ${activeIndex + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-contain cursor-zoom-in"
                  onClick={() => setLightboxOpen(true)}
                  priority
                />

                {galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground shadow-md backdrop-blur transition hover:bg-background"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground shadow-md backdrop-blur transition hover:bg-background"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute top-3 right-3 z-10 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
                      {activeIndex + 1} / {galleryImages.length}
                    </div>
                  </>
                )}
              </div>

              {/* Thumbnail strip */}
              {galleryImages.length > 1 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Project Screenshots</h3>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {galleryImages.map((image, index) => (
                      <button
                        type="button"
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        aria-label={`View screenshot ${index + 1}`}
                        className={`relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-md border-2 transition-all duration-200 ${
                          index === activeIndex
                            ? "border-primary opacity-100"
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`${project.title} thumbnail ${index + 1}`}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Project Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
              <div className="flex items-center gap-4 mb-6">
                <Badge variant="secondary">{project.category}</Badge>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {project.duration}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  {project.teamSize}
                </div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold mb-4">{t.projects.keyFeatures}</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Challenges & Solutions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <Card className="border-border/50 dark:border-border/30 bg-card dark:bg-card/50 transition-colors duration-300 hover:shadow-md dark:hover:shadow-xl">
                <CardHeader>
                  <CardTitle className="text-lg">{t.projects.challenges}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border/50 dark:border-border/30 bg-card dark:bg-card/50 transition-colors duration-300 hover:shadow-md dark:hover:shadow-xl">
                <CardHeader>
                  <CardTitle className="text-lg">{t.projects.solutions}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {project.solutions.map((solution, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="border-border/50 dark:border-border/30 bg-card dark:bg-card/50 transition-colors duration-300 hover:shadow-md dark:hover:shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    Project Info
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Role</h4>
                    <p className="text-sm text-muted-foreground">{project.role}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Duration</h4>
                    <p className="text-sm text-muted-foreground">{project.duration}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Team Size</h4>
                    <p className="text-sm text-muted-foreground">{project.teamSize}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Technologies */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="border-border/50 dark:border-border/30 bg-card dark:bg-card/50 transition-colors duration-300 hover:shadow-md dark:hover:shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Technologies Used
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Action Buttons */}
          </div>
        </motion.div>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 text-white/80 transition hover:text-white"
          >
            <X className="h-7 w-7" />
          </button>

          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); goPrev() }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); goNext() }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="relative h-[85vh] w-[90vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[activeIndex]}
              alt={`${project.title} full view ${activeIndex + 1}`}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-sm text-white">
            {activeIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </div>
  )
}
