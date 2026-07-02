"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Frontend Technologies",
    skills: [
      "React",
      "Next.js",
      "Nuxt 4",
      "Vue 3",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Nuxt UI 4",
      "Responsive Design",
      "Dark Mode",
    ],
  },
  {
    title: "Backend Technologies",
    skills: [
      "ASP.NET",
      "C#",
      ".NET Core",
      "RESTful APIs",
      "Web APIs",
      "Webhook Integration",
      "Third-party API Integration",
      "Nuxt Server API Routes",
      "Workflow Automation",
      "Form Handling",
      "Email Integration (Resend)",
      "MVC Architecture",
    ],
  },
  {
    title: "Database Systems",
    skills: [
      "MySQL",
      "SQL Server",
      "JSON Data Storage",
      "Database Design",
      "Query Optimization",
      "Data Modeling",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: ["WordPress", "Git", "Visual Studio", "VS Code", "IIS", "Postman", "Nuxt CLI", "ESLint", "n8n"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and proficiencies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
