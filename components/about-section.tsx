export function AboutSection() {
  return (
    <section id="sobre-mi" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 text-center">
          Sobre <span className="gradient-text">mí</span>
        </h2>

        <div className="space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
          <p className="text-pretty">
            Completé mi formación en <span className="text-foreground font-semibold">Egg Corporation</span>, donde
            adquirí una base sólida en trabajo en equipo, metodologías ágiles y tecnologías como{" "}
            <span className="text-foreground font-semibold">Java, Spring Boot y React</span>.
          </p>

          <p className="text-pretty">
            Más adelante, continué mi desarrollo profesional en el bootcamp Full Stack de{" "}
            <span className="text-foreground font-semibold">Henry</span>, donde profundicé en{" "}
            <span className="text-foreground font-semibold">
              JavaScript, TypeScript, Node.js, Express, TypeORM, NestJS y React
            </span>
            , participando en proyectos reales y colaborativos.
          </p>

          <p className="text-pretty">
            En el último tiempo me enfoqué en{" "}
            <span className="text-foreground font-semibold">microservicios, Docker y Prisma</span>, y decidí ampliar mi
            perfil incorporando <span className="text-foreground font-semibold">Python</span>. Actualmente sigo
            aprendiendo sobre <span className="text-foreground font-semibold">GitHub Actions, AWS y Kubernetes</span>,
            con el objetivo de fortalecer mis habilidades en DevOps y cloud computing.
          </p>

          <p className="text-pretty">
            Fuera del mundo IT, soy <span className="text-foreground font-semibold">profesor de defensa personal</span>,
            entreno con constancia en el gimnasio y tengo experiencia como{" "}
            <span className="text-foreground font-semibold">vendedor y mecánico</span>. Estas experiencias reforzaron mi
            disciplina, capacidad de resolución de problemas, orientación al cliente y desempeño bajo presión,
            cualidades que también aplico en el desarrollo de software.
          </p>
        </div>
      </div>
    </section>
  )
}
