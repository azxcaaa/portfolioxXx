import Image from "next/image"

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
          </div>

          <div className="flex justify-center">
            <div className="relative w-full max-w-md aspect-square rounded-lg overflow-hidden border border-border">
              <Image src="/developer-workspace-desk-setup.jpg" alt="About Me" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
