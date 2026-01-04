import Hero from "@/components/hero"
import About from "@/components/about"
import Navigation from "@/components/navigation"
import Projects from "@/components/projects"
import CebuTrip from "@/components/cebu-trip"
import Certifications from "@/components/certifications"
import Journal from "@/components/journal"
import Contact from "@/components/contact"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />


      <Projects />
      <CebuTrip />
      <Certifications />
      <Journal />
      <Contact />
    </main>
  )
}
