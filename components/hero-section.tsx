"use client"

import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <div className="space-y-2">
              <p className="text-primary text-sm md:text-base font-medium">Hola, mi nombre es</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-balance">Agustín Malugani</h1>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-muted-foreground">
                Desarrollador Full Stack
              </h2>
            </div>

            <p className="text-base md:text-lg text-muted-foreground max-w-2xl text-pretty leading-relaxed">
              Apasionado por construir soluciones modernas y eficientes. Especializado en desarrollo backend y frontend,
              con experiencia en crear aplicaciones robustas y escalables.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="hover-glow">
                <a href="#proyectos">Ver Proyectos</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#contacto">Contacto</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="https://drive.google.com/uc?export=download&id=1arf2h-hRuf1URbGURlUraEGjVHxHxkHR
" download="CV-Agustin-Malugani.pdf">
                  <Download className="mr-2 h-4 w-4" />
                  Descargar CV
                </a>
              </Button>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/agusmalugani"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/agustinmalugani/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="mailto:agusmalugani97@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-6 w-6" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/20">
                <img
                  src="https://media.licdn.com/dms/image/v2/D4D03AQE3DBttBUIA-A/profile-displayphoto-shrink_400_400/B4DZYShWlMGwAg-/0/1744067456196?e=1763596800&v=beta&t=FY8c9AcZoM30cS6sC1mb5oTIE1MrSTyaFPgxEUuZfu0"
                  alt="Agustín Malugani"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16 lg:mt-24 animate-bounce">
          <a href="#sobre-mi" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown className="h-8 w-8" />
            <span className="sr-only">Scroll down</span>
          </a>
        </div>
      </div>
    </section>
  )
}
