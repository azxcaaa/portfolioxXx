"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useState, useEffect } from "react"

export default function Hero() {
  const [text, setText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const fullText = "Alexa Oviedo"
  const typingSpeed = 150
  const deletingSpeed = 100
  const pauseTime = 2000

  useEffect(() => {
    let timeout: NodeJS.Timeout

    if (!isDeleting && text.length < fullText.length) {
      // Typing
      timeout = setTimeout(() => {
        setText(fullText.slice(0, text.length + 1))
      }, typingSpeed)
    } else if (!isDeleting && text.length === fullText.length) {
      // Pause at end
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, pauseTime)
    } else if (isDeleting && text.length > 0) {
      // Deleting
      timeout = setTimeout(() => {
        setText(fullText.slice(0, text.length - 1))
      }, deletingSpeed)
    } else if (isDeleting && text.length === 0) {
      // Reset
      setIsDeleting(false)
    }

    return () => clearTimeout(timeout)
  }, [text, isDeleting])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-background to-muted/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-balance tracking-tight min-h-[1.2em]">
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                {text}
              </span>
              <span className="animate-pulse text-primary">|</span>
            </h1>

          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full">
              <a href="#contact">
                Contact Me <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>

          </div>


        </div>
      </div>
    </section>
  )
}
