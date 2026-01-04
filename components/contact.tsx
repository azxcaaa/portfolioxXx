"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Facebook, Github, Linkedin, Mail, Phone } from "lucide-react"

export default function Contact() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/dashboard", label: "GitHub" },
    { icon: Facebook, href: "https://www.facebook.com/alexa.oviedo1811", label: "Facebook" },
    { icon: Mail, href: "mailto:alexa.oviedo@hcdc.edu.ph", label: "Email: alexa.oviedo@hcdc.edu.ph" },
    { icon: Phone, href: "tel:09947315471", label: "Phone: 09947315471" },
  ]

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Have a question or want to work together? Feel free to reach out!
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Social Links */}
            <Card>
              <CardHeader>
                <CardTitle>Connect With Me</CardTitle>
                <CardDescription>Find me on social media or send me an email directly.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-accent hover:border-primary transition-all group"
                    >
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-medium">{social.label}</span>
                    </a>
                  )
                })}

                <div className="pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground text-center">© 2025 Alexa Oviedo. All rights reserved.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
