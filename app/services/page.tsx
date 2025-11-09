"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArrowRight, Zap, Users, Award } from "lucide-react"
import { services } from "@/lib/data"

const serviceIcons: Record<string, any> = {
  "Glass Installation": Zap,
  "Transport & Delivery": Users,
  "Bulk Order Handling": Award,
}

const process = [
  {
    step: "01",
    title: "Consultation",
    description: "We understand your needs and design requirements through a detailed discussion.",
  },
  {
    step: "02",
    title: "Design & Quotation",
    description: "Our experts create designs and provide transparent pricing for your project.",
  },
  {
    step: "03",
    title: "Fabrication",
    description: "High-quality glass products are crafted in our facility with precision.",
  },
  {
    step: "04",
    title: "Installation",
    description: "Professional installation by our experienced team ensures perfect results.",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground">
              Our Professional Services
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Comprehensive glass solutions from design to installation, backed by 15+ years of expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => {
              const Icon = serviceIcons[service.title] || Award
              return (
                <div
                  key={service.id}
                  className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-border"
                >
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-serif font-bold text-foreground">{service.title}</h3>
                        <p className="text-sm text-foreground/50 mt-1">{service.location}</p>
                      </div>
                    </div>

                    <p className="text-foreground/60">{service.description}</p>

                    <a
                      href="https://wa.me/919344575202"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold text-sm mt-4"
                    >
                      Learn More →
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 sm:py-24 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground">
              Our Service Process
            </h2>
            <p className="text-lg text-foreground/70 mt-4 max-w-2xl mx-auto">
              A streamlined approach to deliver exceptional results for every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-card border border-border rounded-lg p-6 text-center space-y-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-serif font-bold text-lg">
                    {item.step}
                  </div>
                  <h3 className="font-serif font-bold text-lg text-foreground">{item.title}</h3>
                  <p className="text-foreground/60 text-sm">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6">Ready to Transform Your Space?</h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            Get a free consultation and quote from our expert team today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919344575202"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-primary-foreground transition-colors"
            >
              Contact via WhatsApp
            </a>
            <a
              href="tel:+919344575202"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-primary-foreground text-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
