"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Award, Users, Lightbulb, TrendingUp } from "lucide-react"
import Link from "next/link"

const values = [
  {
    icon: Award,
    title: "Quality Excellence",
    description: "We deliver premium quality glass products and services that exceed industry standards.",
  },
  {
    icon: Users,
    title: "Customer Focused",
    description: "Your satisfaction is our priority. We listen, understand, and deliver tailored solutions.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We stay ahead with latest glass technologies and design trends to serve you better.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Growth",
    description: "We invest in expertise, equipment, and training to provide world-class services.",
  },
]

const timeline = [
  {
    year: "2008",
    title: "Company Founded",
    description: "Sri Modi Glass Gallery was established with a vision to provide premium glass solutions.",
  },
  {
    year: "2012",
    title: "Expansion Phase",
    description: "Expanded product range and service offerings to cater to diverse customer needs.",
  },
  {
    year: "2016",
    title: "Technology Upgrade",
    description: "Invested in state-of-the-art machinery and smart glass technology.",
  },
  {
    year: "2020",
    title: "500+ Projects",
    description: "Crossed the milestone of 500+ successfully completed projects across Chennai.",
  },
  {
    year: "2024",
    title: "15+ Years Legacy",
    description: "Celebrating 15+ years of excellence, innovation, and customer satisfaction.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground">
              About Modi Glass Gallery
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              15+ years of excellence in architectural and designer glass solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">Our Story</h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Sri Modi Glass Gallery was established in 2008 by passionate entrepreneurs with a shared vision to
                transform spaces through premium glass solutions. What started as a small operation has grown into a
                trusted name in the architectural glass industry.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                With over 15 years of experience and more than 500 successfully completed projects, we've established
                ourselves as leaders in delivering innovative, high-quality glass solutions for residential, commercial,
                and industrial applications.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Our commitment to excellence, customer satisfaction, and continuous innovation drives us to exceed
                expectations in every project we undertake.
              </p>
            </div>
            <img
              src="/placeholder.svg?height=500&width=500"
              alt="Modi Glass Gallery Office"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-24 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">Our Values</h2>
            <p className="text-lg text-foreground/70 mt-4 max-w-2xl mx-auto">
              The principles that guide our business and define our approach to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="bg-card border border-border rounded-lg p-8 space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-foreground">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">Our Journey</h2>
            <p className="text-lg text-foreground/70 mt-4 max-w-2xl mx-auto">
              Key milestones in our path to excellence and innovation.
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-secondary" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="flex-1 md:text-right">
                    <div className="bg-card border border-border rounded-lg p-6 space-y-2">
                      <h3 className="font-serif font-bold text-2xl text-primary">{item.year}</h3>
                      <h4 className="font-serif font-bold text-lg text-foreground">{item.title}</h4>
                      <p className="text-foreground/70">{item.description}</p>
                    </div>
                  </div>

                  <div className="hidden md:flex justify-center">
                    <div className="w-4 h-4 bg-primary rounded-full border-4 border-background ring-4 ring-primary/20" />
                  </div>

                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6">Ready to Work With Us?</h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            Get in touch with our team to discuss your glass solution needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-primary-foreground transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="https://wa.me/919344575202"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary-foreground text-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
