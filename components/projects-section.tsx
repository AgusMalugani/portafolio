import { ExternalLink, Github } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Saphiresouvenirs",
    description:
      "E-commerce moderno donde los usuarios pueden explorar, filtrar y seleccionar productos, completar sus datos y realizar compras de forma sencilla. Incluye panel de administración con gestión de productos, usuarios y órdenes.",
    image: "https://res.cloudinary.com/dxt4qdckz/image/upload/v1742683464/logo-saphire_hj5yra.png",
    technologies: ["React", "NestJS", "TypeScript", "PostgreSQL", "JWT"],
    githubBack: "https://github.com/AgusMalugani/SaphireSouvenirs-Back",
    GithubFront:"https://github.com/AgusMalugani/SaphireSouvernis-Front",
    demo: "https://saphiresouvenirs.vercel.app/",
  },
  {
    title: "The Three Broomsticks",
    description:
      "API para bar temático Harry Potter. Una plataforma donde los usuarios pueden realizar reservas para comer en el local y hacer pedidos para llevar. Incluye sistema de autenticación y gestión de reservas.",
    image: "https://res.cloudinary.com/dxt4qdckz/image/upload/v1746229631/jjdncy7rprzkjm6qz1gm.png",
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "JWT"],
    githubBack: "https://github.com/AgusMalugani/PFHENRY-BACK",
    githubFront: "https://github.com/AgusMalugani/PFHENRY-BACK",
    demo: null,
  },
  {
    title: "HogarExpert",
    description:
      "Plataforma que conecta a usuarios con proveedores de servicios para el hogar. Los proveedores ofrecen una variedad de servicios, y los clientes pueden explorar, comparar y contratar según sus necesidades.",
    image: "https://res.cloudinary.com/dxt4qdckz/image/upload/v1746315517/jecttwxvq1fml7h4xw2x.png",
    technologies: ["Java", "Spring Boot", "MySQL", "JWT", "React"],
    githubBack: "https://github.com/AgusMalugani/HogarExpertFront",
    githubFront: "https://github.com/agusmalugani/hogarexpert",
    demo: null,
  },
  {
    title: "GYM MASTER",
    description:
      "Plataforma integral de gestión de gimnasio con inteligencia artificial para planes de entrenamiento personalizados, gestión de dietas, venta de suplementos, control de asistencias y administración completa del gimnasio.",
    image: "https://res.cloudinary.com/dxt4qdckz/image/upload/v1761861817/gym-master-logo_jimg6n.png",
    technologies: ["Next.js", "TypeScript", "Supabase", "JWT", "AI"],
    githubBack: "https://github.com/Dragon-Pyramid/gym-master",
    githubFront: "https://github.com/Dragon-Pyramid/gym-master",
    demo: null,
  },
]

export function ProjectsSection() {
  return (
    <section id="proyectos" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
          Mis <span className="gradient-text">Proyectos</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 md:mb-16 max-w-2xl mx-auto text-pretty">
          Algunos de los proyectos en los que he trabajado, aplicando las mejores prácticas de desarrollo
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover-glow overflow-hidden transition-all duration-300 hover:scale-105">
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="text-pretty leading-relaxed">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                  <a href={project.githubFront} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    Código-Front
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                  <a href={project.githubBack} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    Código-Back
                  </a>
                </Button>
                {project.demo && (
                  <Button asChild size="sm" className="flex-1">
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
