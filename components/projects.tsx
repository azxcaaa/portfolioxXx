"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, X } from "lucide-react"
import Image from "next/image"

export default function Projects() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const projects = [
    {
      title: "Concept Idea of The Coffee Bar",
      description: "A concept website design for a coffee bar, focused on creating a clean, visually appealing, and responsive user interface. This project highlights modern layout design, basic interactivity, and a structured presentation suitable for small business websites.",
      image: "/coffee.png",
      technologies: ["html", "css", "javascipt",],
      github: "https://github.com/azxcaaa/thecoffeebar-concept-design",
    },
    {
      title: "Concept Idea of Nekko Sitton's Photography",
      description: "A concept portfolio website designed for a Nekko Sitton's Photography,  highlighting compelling visual narratives, responsive design, and smooth user interaction. The project demonstrates the use of modern frontend technologies and backend integration for managing content and user data.",
      image: "/siton.png",
      technologies: ["React", "css", "js", "typescript", "supabase"],
      github: "https://github.com/raiden-mzen/nekko-Siton.git",
    },
    {
      title: "Splash Screen for Music Application",
      description: "A splash screen for a music application developed in Android Studio, implementing clean UI and modern Android components.",
      image: "/splash.jpg",
      technologies: ["Java", "Android SDK", "XML Layouts", "AndroidX"],
      github: "https://github.com/azxcaaa/SplashScreen-PrExam1",

    },
  ]

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
              <div
                className="relative h-48 w-full cursor-pointer overflow-hidden group"
                onClick={() => setSelectedImage(project.image || "/placeholder.svg")}
              >
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                    Under Development
                  </span>
                </div>
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription className="leading-relaxed">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div
            className="relative w-full max-w-5xl h-[80vh] rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Project Preview"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}
