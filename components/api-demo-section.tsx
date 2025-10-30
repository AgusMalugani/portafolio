"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronRight, Play, Copy, Check } from "lucide-react"

interface ApiEndpoint {
  method: "GET" | "POST" | "PUT" | "DELETE"
  path: string
  description: string
  response: any
}

const endpoints: ApiEndpoint[] = [
  {
    method: "GET",
    path: "/api/profile",
    description: "Obtener información del perfil",
    response: {
      name: "Agustín Malugani",
      role: "Full Stack Developer",
      location: "Argentina",
      email: "agusmalugani@gmail.com",
      bio: "Desarrollador Full Stack con experiencia en crear aplicaciones robustas y escalables.",
      linkedin: "https://www.linkedin.com/in/agusmalugani/",
      github: "https://github.com/agusmalugani",
    },
  },
  {
    method: "GET",
    path: "/api/technologies",
    description: "Obtener stack tecnológico",
    response: {
      frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      backend: ["Node.js", "NestJS", "Express", "Python", "FastAPI"],
      databases: ["PostgreSQL", "Supabase", "Prisma", "TypeORM"],
      tools: ["Docker", "Git", "AWS", "JWT", "Auth0"],
      learning: ["Kubernetes", "GitHub Actions", "Microservices"],
    },
  },
  {
    method: "GET",
    path: "/api/projects",
    description: "Obtener lista de proyectos",
    response: {
      projects: [
        {
          id: 1,
          name: "GYM MASTER",
          description:
            "Aplicación integral para gimnasios con IA, gestión de dietas, venta de suplementos y control de asistencias",
          technologies: ["Next.js", "Supabase", "JWT", "AI"],
          status: "active",
        },
        {
          id: 2,
          name: "Saphiresouvenirs",
          description: "E-commerce de souvenirs con carrito de compras y pasarela de pagos",
          technologies: ["React", "Node.js", "PostgreSQL"],
          status: "active",
        },
        {
          id: 3,
          name: "The Three Broomsticks",
          description: "Sistema de reservas para restaurante temático",
          technologies: ["Next.js", "TypeScript", "Prisma"],
          status: "active",
        },
      ],
    },
  },
  {
    method: "GET",
    path: "/api/experience",
    description: "Obtener experiencia laboral",
    response: {
      experience: [
        {
          company: "Freelance",
          position: "Full Stack Developer",
          period: "2023 - Presente",
          description: "Desarrollo de aplicaciones web completas utilizando tecnologías modernas",
        },
      ],
      education: [
        {
          institution: "Egg Corporation",
          program: "Full Stack Development",
          skills: ["Java", "Spring Boot", "React", "Metodologías Ágiles"],
        },
        {
          institution: "Henry Bootcamp",
          program: "Full Stack Development",
          skills: ["JavaScript", "TypeScript", "Node.js", "NestJS", "React"],
        },
      ],
    },
  },
]

function EndpointCard({ endpoint }: { endpoint: ApiEndpoint }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isExecuting, setIsExecuting] = useState(false)
  const [showResponse, setShowResponse] = useState(false)
  const [copied, setCopied] = useState(false)

  const methodColors = {
    GET: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    POST: "bg-green-500/10 text-green-500 border-green-500/20",
    PUT: "bg-orange-500/10 text-orange-500 border-orange-500/20",
    DELETE: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  const handleExecute = () => {
    setIsExecuting(true)
    setTimeout(() => {
      setIsExecuting(false)
      setShowResponse(true)
    }, 800)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(endpoint.response, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="border-border/50 overflow-hidden transition-all hover:border-primary/30">
      <div className="p-4 cursor-pointer flex items-center gap-3" onClick={() => setIsExpanded(!isExpanded)}>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </Button>
        <Badge className={`${methodColors[endpoint.method]} font-mono font-semibold`}>{endpoint.method}</Badge>
        <code className="text-sm font-mono flex-1">{endpoint.path}</code>
        <span className="text-sm text-muted-foreground hidden md:block">{endpoint.description}</span>
      </div>

      {isExpanded && (
        <div className="border-t border-border/50 bg-muted/30 p-4 space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-3">{endpoint.description}</p>
            <Button onClick={handleExecute} disabled={isExecuting} className="gap-2" size="sm">
              <Play className="h-4 w-4" />
              {isExecuting ? "Ejecutando..." : "Try it out"}
            </Button>
          </div>

          {showResponse && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-500">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-green-500">Response (200 OK)</span>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy}>
                  {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <div className="bg-background/50 rounded-lg p-4 border border-border/50">
                <pre className="text-xs font-mono overflow-x-auto">
                  <code>{JSON.stringify(endpoint.response, null, 2)}</code>
                </pre>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  )
}

export function ApiDemoSection() {
  return (
    <section id="api-demo" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            API <span className="gradient-text">Demo</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explora mis datos de forma interactiva a través de esta interfaz estilo Swagger. Ejecuta peticiones y
            visualiza las respuestas en tiempo real.
          </p>
        </div>

        <div className="space-y-3">
          {endpoints.map((endpoint, index) => (
            <EndpointCard key={index} endpoint={endpoint} />
          ))}
        </div>

        <div className="mt-8 p-6 bg-muted/30 rounded-lg border border-border/50">
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <span className="text-primary">ℹ️</span> Información
          </h3>
          <p className="text-sm text-muted-foreground">
            Esta es una demostración interactiva que simula el comportamiento de una API REST. Los datos mostrados son
            reales y representan mi perfil profesional, stack tecnológico y proyectos. Haz clic en "Try it out" para
            ejecutar las peticiones.
          </p>
        </div>
      </div>
    </section>
  )
}
