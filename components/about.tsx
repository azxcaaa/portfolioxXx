import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-5xl font-bold mb-12 text-center">About Me</h2>

        <div className="space-y-6">
          {/* Academic Information Card */}
          <Card className="bg-card/50 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-primary">Academic Information</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                <span className="text-muted-foreground">Course:</span>
                <span className="font-semibold text-right">BS Information Technology</span>
              </div>
              <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                <span className="text-muted-foreground">School:</span>
                <span className="font-semibold text-right">Holy Cross of Davao College</span>
              </div>
              <div className="flex justify-between items-center border-b border-primary/10 pb-2">
                <span className="text-muted-foreground">Year Level:</span>
                <span className="font-semibold text-right">3rd Year</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Academic Year:</span>
                <span className="font-semibold text-right">2025-2026</span>
              </div>
            </CardContent>
          </Card>

          {/* About Me Card */}
          <Card className="bg-card/50 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-primary">About Me</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a 3rd year BSIT student passionate about emerging technologies, software development, and innovation.
                I design and develop clean, responsive websites using modern technologies, always striving to learn more and improve with every project.
              </p>
            </CardContent>
          </Card>

          {/* Interests & Skills Card */}
          <Card className="bg-card/50 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-primary">Interests & Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {[
                  "React.js", "HTML", "CSS", "Expo", "React Native",
                  "Node.js", "Django", "Supabase", "Firebase", "PostgreSQL",
                  "VS Code", "Android Studio", "Figma", "UI/UX Design"
                ].map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm py-1 px-3 hover:bg-primary hover:text-primary-foreground transition-colors">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
