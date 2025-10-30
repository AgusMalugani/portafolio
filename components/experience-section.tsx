"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar } from "lucide-react"
import Image from "next/image"

interface Experience {
  id: string
  company: string
  logo: string
  position: string
  employmentType: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
  skills: string[]
}

const experiences: Experience[] = [
  {
    id: "1",
    company: "Dragon Pyramid",
    logo: "https://media.licdn.com/dms/image/v2/D4D0BAQFgL-RRp2nF9Q/company-logo_200_200/B4DZeEZttEHAAI-/0/1750273023581/dragon_pyramid_logo?e=1763596800&v=beta&t=N5nEHvyR99W6VPUhQ8Bn-sF7N1f8-NlbtockhLP-_cY",
    position: "Full Stack Developer",
    employmentType: "Part-time",
    location: "Remoto",
    startDate: "Jun 2025",
    endDate: "Presente",
    current: true,
    description:
      "Actualmente estoy trabajando en el proyecto Gym Master como Full Stack Developer con foco en el desarrollo Back-End en Dragon Pyramid. Mi responsabilidad principal es la creación y mantenimiento de servicios y endpoints utilizando Next.js (API Routes) y Supabase como backend (PostgreSQL, autenticación y storage). También participo en la integración de sistemas externos como Stripe para pagos y SMTP para notificaciones. Me encargo de la arquitectura de datos, seguridad, control de acceso y sincronización offline. Todo esto se desarrolla bajo un entorno colaborativo, escalable y con control de versiones riguroso.",
    skills: ["Next Api Routes", "Node.js", "TypeScript", "Supabase"],
  },
  {
    id: "2",
    company: "SwaplyAr",
    logo: "https://media.licdn.com/dms/image/v2/D4D0BAQGYUnS3tnmkYg/company-logo_200_200/B4DZc2F7ROGUAQ-/0/1748959213700/swaplyar_logo?e=1763596800&v=beta&t=U4Cyc9ehh-AYXUah7H2ba-rHyRcOAdvZ50aQ6HfZUkM",
    position: "Desarrollador Backend",
    employmentType: "Part-time",
    location: "Remoto",
    startDate: "Abr 2025",
    endDate: "Jun 2025",
    current: false,
    description:
      "En Swaply brindé soporte en Node.js con Express, optimizando y refactorizando código existente para mejorar la eficiencia y mantenibilidad del backend. Posteriormente, ayude en la planificación y ejecución de la migración de la base de datos de Google Sheets a PostgreSQL, asegurando integridad y rendimiento de los datos. Además, participé en la transición del backend de Express a NestJS, modernizando la arquitectura y estandarizando las buenas prácticas de desarrollo dentro del equipo.",
    skills: ["NestJS", "Express", "Node.js", "Google Sheets", "PostgreSql", "Docker"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experiencia" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
          <span className="gradient-text">Experiencia</span> Profesional
        </h2>
        <p className="text-center text-muted-foreground mb-12 md:mb-16 max-w-2xl mx-auto">
          Mi trayectoria profesional en el desarrollo de software
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[40px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 via-primary/30 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card
                key={exp.id}
                className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Company Logo */}
                    <div className="relative flex-shrink-0">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden bg-background border border-border/50 flex items-center justify-center">
                        <Image
                          src={exp.logo || "/placeholder.svg"}
                          alt={`${exp.company} logo`}
                          width={80}
                          height={80}
                          className="object-cover"
                        />
                      </div>
                      {/* Timeline dot */}
                      {index < experiences.length - 1 && (
                        <div className="hidden md:block absolute -left-[52px] top-10 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                      )}
                    </div>

                    {/* Experience Details */}
                    <div className="flex-1 space-y-3">
                      {/* Position & Company */}
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1">{exp.position}</h3>
                        <p className="text-base md:text-lg font-medium text-muted-foreground">
                          {exp.company} · {exp.employmentType}
                        </p>
                      </div>

                      {/* Date & Location */}
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {exp.startDate} - {exp.current ? "Presente" : exp.endDate}
                          </span>
                          {exp.current && (
                            <Badge variant="secondary" className="ml-2 bg-primary/10 text-primary border-primary/20">
                              Actual
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed">{exp.description}</p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="border-primary/30 text-primary hover:bg-primary/10 transition-colors"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative gradient */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full" />
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
