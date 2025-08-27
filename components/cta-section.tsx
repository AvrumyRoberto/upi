import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Calendar, FileText, Users } from "lucide-react"

export function CTASection() {
  const steps = [
    {
      icon: FileText,
      title: "Completa tu solicitud",
      description: "Llena el formulario online con tus datos académicos",
    },
    {
      icon: Calendar,
      title: "Agenda tu entrevista",
      description: "Programa una cita con nuestro equipo de admisiones",
    },
    {
      icon: Users,
      title: "Únete a UPI",
      description: "Comienza tu journey hacia el futuro de la ingeniería",
    },
  ]

  return (
    <section id="admisiones" className="py-20 bg-gradient-to-r from-primary via-primary/90 to-accent/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 text-balance">¡TU FUTURO COMIENZA AQUÍ!</h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8 text-pretty">
            Únete a la próxima generación de innovadores. El proceso de admisión es simple y rápido.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold"
            >
              INSCRÍBETE AHORA
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg bg-transparent"
            >
              Descargar Brochure
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 text-center">
                <CardContent className="pt-8 pb-6">
                  <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-accent mb-2">{String(index + 1).padStart(2, "0")}</div>
                  <h3 className="text-xl font-bold text-white mb-3 text-balance">{step.title}</h3>
                  <p className="text-white/80 text-pretty">{step.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
