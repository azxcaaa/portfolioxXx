import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Database, Zap } from "lucide-react"

export default function Skills() {
  const skills = [
    {
      icon: Code,
      title: "Front End",
      items: ["React.js", "HTML", "CSS", "Expo", "React Native"],
    },
    {
      icon: Database,
      title: "Backend & Database",
      items: ["Node.js", "Django", "Supabase", "Firebase", "XAMPP", "PostgreSQL"],
    },
    {
      icon: Zap,
      title: "Tools & Others",
      items: ["VSCode", "Android Studio", "Antigravity", "Figma (UI/UX Wireframing)"],
    },
  ]

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12">Skills</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{skill.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {skill.items.map((item, i) => (
                      <li key={i} className="text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
