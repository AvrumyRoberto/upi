import { UPILogo } from "./upi-logo"
import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ]

  const quickLinks = [
    { name: "Admisiones", href: "#admisiones" },
    { name: "Carreras", href: "#carreras" },
    { name: "Campus Virtual", href: "#" },
    { name: "Biblioteca", href: "#" },
    { name: "Becas", href: "#" },
    { name: "Empleabilidad", href: "#" },
  ]

  const contactInfo = [
    { icon: Phone, text: "(504) 2225-7452" },
    { icon: Mail, text: "admisiones@upi.edu.hn" },
    { icon: MapPin, text: "Residencial Altos de la Granja, Calle hacia el Club del BCIE, Comayagüela D.C., Honduras" },
  ]

  return (
    <footer id="contacto" className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1 space-y-6">
            <UPILogo className="text-background" />
            <p className="text-background/80 text-pretty">
              Universidad Politécnica de la Innovación - Formando líderes tecnológicos para construir el futuro con
              ingeniería e innovación.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    size="icon"
                    className="text-background/60 hover:text-background hover:bg-background/10"
                    asChild
                  >
                    <a href={social.href} aria-label={social.label}>
                      <IconComponent className="h-5 w-5" />
                    </a>
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-background">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-background/80 hover:text-background transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-background">Contacto</h3>
            <ul className="space-y-4">
              {contactInfo.map((contact, index) => {
                const IconComponent = contact.icon
                return (
                  <li key={index} className="flex items-center space-x-3">
                    <IconComponent className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-background/80">{contact.text}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-background">Mantente Informado</h3>
            <p className="text-background/80 text-pretty">
              Recibe las últimas noticias sobre programas, eventos y oportunidades.
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Tu email"
                className="w-full px-4 py-2 rounded-lg bg-background/10 border border-background/20 text-background placeholder:text-background/60 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="w-full bg-primary hover:bg-primary/90">Suscribirse</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-background/60 text-sm">
            © 2025 Universidad Politécnica de la Innovación. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-background/60 hover:text-background text-sm transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="text-background/60 hover:text-background text-sm transition-colors">
              Términos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
