import { Mail, Linkedin, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function ContactSection() {
  return (
    <section id="contacto" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
          Hablemos de tu <span className="gradient-text">Proyecto</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 md:mb-16 max-w-2xl mx-auto text-pretty">
          ¿Tienes un proyecto en mente? Me encantaría escuchar sobre él y ver cómo puedo ayudarte
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover-glow transition-all duration-300 hover:scale-105">
            <CardContent className="flex flex-col items-center gap-4 p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="font-semibold text-lg">Email</h3>
                <p className="text-sm text-muted-foreground">agusmalugani97@gmail.com</p>
              </div>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <a href="mailto:agustinmalugani@gmail.com">Enviar Email</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover-glow transition-all duration-300 hover:scale-105">
            <CardContent className="flex flex-col items-center gap-4 p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Linkedin className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="font-semibold text-lg">LinkedIn</h3>
                <p className="text-sm text-muted-foreground">Conectemos profesionalmente</p>
              </div>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <a href="https://www.linkedin.com/in/agustinmalugani/" target="_blank" rel="noopener noreferrer">
                  Ver Perfil
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover-glow transition-all duration-300 hover:scale-105">
            <CardContent className="flex flex-col items-center gap-4 p-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Github className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="font-semibold text-lg">GitHub</h3>
                <p className="text-sm text-muted-foreground">Revisa mi código</p>
              </div>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <a href="https://github.com/agusmalugani" target="_blank" rel="noopener noreferrer">
                  Ver Repositorios
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
