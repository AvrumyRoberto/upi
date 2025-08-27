import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Code, Building, Scale, ArrowRight } from "lucide-react"

export function ProgramsSection() {
  const programs = [
    {
      icon: Code,
      title: "Ingeniería en TIC",
      description:
        "Desarrolla soluciones tecnológicas innovadoras con inteligencia artificial, desarrollo de software y sistemas avanzados.",
      features: ["Inteligencia Artificial", "Desarrollo Full-Stack", "Ciberseguridad", "IoT y Robótica"],
      duration: "4 años",
      modality: "Presencial y Virtual",
    },
    {
      icon: Building,
      title: "Ingeniería Civil",
      description: "Construye el futuro con infraestructura sostenible, tecnologías BIM y materiales inteligentes.",
      features: ["Construcción Sostenible", "Tecnología BIM", "Estructuras Inteligentes", "Gestión de Proyectos"],
      duration: "5 años",
      modality: "Presencial",
    },
    {
      icon: Scale,
      title: "Derecho",
      description: "Especialízate en derecho tecnológico, propiedad intelectual y regulación de la innovación.",
      features: ["Derecho Tecnológico", "Propiedad Intelectual", "Derecho Corporativo", "Mediación Digital"],
      duration: "5 años",
      modality: "Presencial y Virtual",
    },
  ]

  return (
    <section id="carreras" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 text-balance">CARRERAS</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Programas académicos diseñados para formar profesionales del futuro con tecnología de vanguardia y
            metodologías innovadoras.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const IconComponent = program.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/20"
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-primary group-hover:text-primary/80 transition-colors">
                    {program.title}
                  </CardTitle>
                  <div className="flex justify-center gap-4 text-sm text-muted-foreground">
                    <span>📅 {program.duration}</span>
                    <span>🎓 {program.modality}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <CardDescription className="text-base text-pretty">{program.description}</CardDescription>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Áreas de especialización:</h4>
                    <ul className="space-y-2">
                      {program.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Más Información
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
