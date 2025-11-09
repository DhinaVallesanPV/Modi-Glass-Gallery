"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-4">
              <p className="text-primary font-serif text-lg sm:text-xl font-bold">Sri Modi Glass Gallery</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
                Transform Your Space with Premium Glass Solutions
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
                Experience the perfect blend of architectural innovation, designer aesthetics, and smart glass
                technology for your home, office, or factory.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Explore Services
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919344575202"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
              >
                Get Free Estimate
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-foreground/60">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-foreground/60">Projects Completed</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-foreground/60">Customer Satisfied</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-96 sm:h-full">
            <img
              src="/placeholder.svg?height=500&width=500"
              alt="Premium Glass Interior"
              className="w-full h-full object-cover rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
