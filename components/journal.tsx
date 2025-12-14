"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { BookOpen, ChevronLeft, ChevronRight, X } from "lucide-react"

export default function Journal() {
  const [selectedPage, setSelectedPage] = useState<number | null>(null)

  const journalPages = [
    { page: 1, image: "/journ1.jpg" },
    { page: 2, image: "/journ2.jpg" },
    { page: 3, image: "/journ3.jpg" },
    { page: 4, image: "/journ4.jpg" },
    { page: 5, image: "/journ5.jpg" },
  ]

  const nextPage = () => {
    if (selectedPage !== null && selectedPage < journalPages.length - 1) {
      setSelectedPage(selectedPage + 1)
    }
  }

  const prevPage = () => {
    if (selectedPage !== null && selectedPage > 0) {
      setSelectedPage(selectedPage - 1)
    }
  }

  return (
    <section id="journal" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-primary" />
            <h2 className="text-4xl font-bold">Printed Journal</h2>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Scanned pages from my handwritten journal documenting my learning journey, reflections, and technical notes.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Journal Pages ({journalPages.length} pages)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {journalPages.map((page, index) => (
                <div
                  key={index}
                  className="relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity border-2 border-border hover:border-primary group"
                  onClick={() => setSelectedPage(index)}
                >
                  <Image
                    src={page.image || "/placeholder.svg"}
                    alt={`Journal Page ${page.page}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 text-white font-semibold text-lg">
                      Page {page.page}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Journal Page Viewer */}
        <Dialog open={selectedPage !== null} onOpenChange={() => setSelectedPage(null)}>
          <DialogContent className="max-w-4xl p-0">
            <DialogTitle className="sr-only">Journal Page Preview</DialogTitle>
            <button
              onClick={() => setSelectedPage(null)}
              className="absolute top-4 right-4 p-2 bg-background/80 rounded-full z-10 hover:bg-background"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedPage !== null && (
              <>
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src={journalPages[selectedPage].image || "/placeholder.svg"}
                    alt={`Journal Page ${journalPages[selectedPage].page}`}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Navigation */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
                  <Button variant="ghost" size="icon" onClick={prevPage} disabled={selectedPage === 0}>
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <span className="text-sm font-semibold min-w-[80px] text-center">
                    Page {journalPages[selectedPage].page} of {journalPages.length}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={nextPage}
                    disabled={selectedPage === journalPages.length - 1}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
