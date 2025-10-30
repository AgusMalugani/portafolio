const technologies = [
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    color: "from-blue-400 to-blue-600",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    color: "from-cyan-400 to-cyan-600",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    color: "from-green-400 to-green-600",
  },
  {
    name: "NestJS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",
    color: "from-red-400 to-red-600",
  },
  {
    name: "Express",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    color: "from-gray-400 to-gray-600",
  },
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    color: "from-blue-400 to-yellow-500",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    color: "from-blue-500 to-blue-700",
  },
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    color: "from-blue-400 to-blue-600",
  },
  {
    name: "Prisma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
    color: "from-indigo-400 to-indigo-600",
  },
  {
    name: "TypeORM",
    icon: "https://cdn.simpleicons.org/typeorm/FE0803",
    color: "from-orange-400 to-orange-600",
  },
  {
    name: "Supabase",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
    color: "from-green-400 to-emerald-600",
  },
  {
    name: "Microservicios",
    icon: "https://cdn.simpleicons.org/kubernetes/326CE5",
    color: "from-purple-400 to-blue-600",
  },
  {
    name: "JWT",
    icon: "https://cdn.simpleicons.org/jsonwebtokens/000000",
    color: "from-purple-500 to-pink-600",
  },
  {
    name: "AWS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    color: "from-orange-400 to-orange-600",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    color: "from-orange-500 to-orange-700",
  },
  {
    name: "Java",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    color: "from-red-500 to-red-700",
  },
]

export function TechnologiesSection() {
  return (
    <section id="tecnologias" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
          Tecnologías que <span className="gradient-text">Manejo</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 md:mb-16 max-w-2xl mx-auto text-pretty">
          Herramientas y tecnologías con las que trabajo para crear soluciones robustas y escalables
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group flex flex-col items-center gap-3 p-6 rounded-lg bg-background border border-border hover:border-primary/50 transition-all duration-300 hover:scale-110 hover-glow"
            >
              <div className="relative w-16 h-16 md:w-20 md:h-20">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${tech.color} rounded-lg blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`}
                ></div>
                <img
                  src={tech.icon || "/placeholder.svg"}
                  alt={tech.name}
                  className="relative w-full h-full object-contain"
                />
              </div>
              <span className="text-sm font-medium text-center">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
