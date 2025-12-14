"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import { X } from "lucide-react"

const days = [
  {
    day: "Day 1",
    company: "World Tech",
    description:
      "Worldtech Information Solutions is an IT Consultancy Company and Certification Training center base in Manila, Cebu, Davao Philippines.",
    images: [
      { src: "/WT1.jpg", alt: "World Tech Office" },
      { src: "/WT2.jpg", alt: "World Tech Presentation" },
      { src: "/WT3.jpg", alt: "Group Photo at World Tech" },
    ],
  },
  {
    day: "Day 2",
    company: "Rivan IT",
    description:
      "RivanIT, operating as RivanCyber, is an IT training institute and solutions provider based in the Philippines. It offers hands-on certification courses in networking and cybersecurity, and also supplies enterprise-grade network hardware from brands like Cisco and Palo Alto.",
    images: [
      { src: "/rivanit1.jpg", alt: "Rivan IT Office" },
      { src: "/rivanit2.jpg", alt: "Rivan IT Presentation" },
      { src: "/rivanit1.jpg", alt: "Group Photo at Rivan IT" },
    ],
  },
  {
    day: "Day 2",
    company: "Code Chum",
    description:
      "Engaged with educational technology platform focused on programming education. Explored gamification in learning and student engagement strategies.",
    images: [
      { src: "/codechum1.jpg", alt: "Code Chum Platform" },
      { src: "/codechum2.jpg", alt: "Code Chum Workshop" },
      { src: "/codechum3.jpg", alt: "Code Chum Workshop" },
    ],
  },
  {
    day: "Day 3",
    company: "T.A.R.S.I.E.R",
    description:
      "Telephone and Radio System Integrated Emergency Response or TaRSIER 117 is Bohol's call and dispatch system attuned to provide a menu of immediate services for various crisis situations and public concerns in the province — from calamity aid and weather monitoring to police and fire prevention assistance to emergency medical assistance.",
    images: [
      { src: "/tars1.jpg", alt: "TARSIER Office" },
      { src: "/tras.jpg", alt: "TARSIER Team Space" },
      { src: "/tars3.jpg", alt: "TARSIER Team Space" },
    ],
  },
  {
    day: "Day 3",
    company: "Mata Technologies Inc.",
    description:
      "Mata Technologies Inc. is a Philippine-based company that creates immersive 360° virtual tours. It primarily serves the real estate sector and also provides virtual reality maps of tourist destinations across the country.",
    images: [
      { src: "/mata1.jpg", alt: "Mata Tech Office" },
      { src: "/mata2.jpg", alt: "Mata Tech Team" },
      { src: "/mata3.jpg", alt: "Mata Tech VR Demo" },
    ],
  },
]

export default function CebuTrip() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)


  return (
    <section id="cebu" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">3-Days Cebu- Bohol Learning Exposure Trip</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            An engaging learning journey exploring top tech companies in Cebu and Bohol, providing hands-on insights into industry practices and real-world software development.
          </p>
        </div>

        <div className="space-y-12">
          {days.map((day, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center gap-4 mb-2">
                  <span className="px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
                    {day.day}
                  </span>
                  <CardTitle className="text-2xl">{day.company}</CardTitle>
                </div>
                <CardDescription className="text-base leading-relaxed">{day.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {day.images.map((image, imgIndex) => (
                    <div
                      key={imgIndex}
                      className="relative aspect-video rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity border border-border"
                      onClick={() => setSelectedImage(image.src)}
                    >
                      <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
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
              className="relative w-full max-w-7xl h-[90vh] rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Company visit photo"
                fill
                className="object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
