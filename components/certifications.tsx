"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Award, Calendar, X } from "lucide-react"

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<string | null>(null)

  const certifications = [
    {
      title: "Information Management",
      issuer: "CodeChum",
      date: "May 16, 2025",
      image: "/cert.jpg",
    },
    {
      title: "Certificate of Completion",
      issuer: "World of Adventures Travels and Tourist",
      date: "November 22, 2025",
      image: "cert2.jpg",
    },

  ]

  return (
    <section id="certifications" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12">Certifications</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedCert(cert.image)}
            >
              <div className="relative h-48 w-full overflow-hidden rounded-t-lg border-b border-border">
                <Image src={cert.image || "/placeholder.svg"} alt={cert.title} fill className="object-cover" />
              </div>
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg mt-1">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{cert.title}</CardTitle>
                    <CardDescription>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground">{cert.issuer}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-3 h-3" />
                        {cert.date}
                      </div>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Certificate Modal */}
        <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
          <DialogContent className="max-w-5xl p-0">
            <DialogTitle className="sr-only">Certificate Preview</DialogTitle>
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 p-2 bg-background/80 rounded-full z-10 hover:bg-background"
            >
              <X className="w-4 h-4" />
            </button>
            {selectedCert && (
              <div className="relative w-full aspect-[4/3]">
                <Image src={selectedCert || "/placeholder.svg"} alt="Certificate" fill className="object-contain" />
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
