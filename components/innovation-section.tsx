import { Card, CardContent } from "@/components/ui/card"
import { Cpu, Zap, Users, Trophy } from "lucide-react"

export function InnovationSection() {
  const features = [
    {
      icon: Cpu,
      title: "Laboratorios de Vanguardia",
      description:
        "Equipos de última generación con IA, robótica y realidad virtual para experiencias de aprendizaje inmersivas.",
    },
    {
      icon: Zap,
      title: "Metodología Innovadora",
      description: "Aprendizaje basado en proyectos reales con empresas líderes en tecnología e innovación.",
    },
    {
      icon: Users,
      title: "Comunidad Global",
      description: "Red internacional de estudiantes, profesores y profesionales conectados por la innovación.",
    },
    {
      icon: Trophy,
      title: "Excelencia Académica",
      description: "Reconocimiento internacional por la calidad educativa y la formación de líderes tecnológicos.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 text-balance">
            ¿POR QUÉ ELEGIR <span className="text-primary">UPI</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Somos pioneros en educación tecnológica con un enfoque integral que combina teoría, práctica e innovación.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <Card
                key={index}
                className="text-center group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 bg-card/50 backdrop-blur-sm"
              >
                <CardContent className="pt-8 pb-6">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 text-balance">{feature.title}</h3>
                  <p className="text-muted-foreground text-pretty">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
