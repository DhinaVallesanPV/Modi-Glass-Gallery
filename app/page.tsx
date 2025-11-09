"use client"

import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import { FreeConsultation } from "@/components/free-consultation"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { Zap, Users, Award, TrendingUp } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const services = [
  {
    icon: Zap,
    title: "Installation of Toughened Glass",
    description: "Professional installation of high-quality toughened glass for durability and safety.",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    icon: Users,
    title: "Shower Cubicles",
    description: "Custom-designed shower cubicles with modern aesthetics and functionality.",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    icon: Award,
    title: "Lacquered Glass Installation",
    description: "Elegant lacquered glass solutions for interior design and decoration.",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    icon: TrendingUp,
    title: "Glass Canopy",
    description: "Stunning glass canopy installations for entrances and outdoor spaces.",
    image: "/placeholder.svg?height=300&width=300",
  },
]

const testimonials = [
  {
    name: "Badrinath Javaaji",
    location: "India",
    quote:
      "Ankit Modi glass gallery has done excellent work on time at competitive price with good quality and good design.",
  },
  {
    name: "Abdul Sathar",
    location: "India",
    quote:
      "Sri Modi Glass - Mr. Sanket, true professional in their field of excellence. Reasonable price and friendly approach. Excellent work!",
  },
]

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />

      {/* Services Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
              Our Premium Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our comprehensive range of glass solutions and professional installation services.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                >
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 bg-red-100 rounded-xl">
                        <Icon className="w-6 h-6 text-red-600" />
                      </div>
                      <h3 className="text-xl font-serif font-bold text-gray-900">{service.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Link
                      href="/services"
                      className="text-red-600 hover:text-red-700 font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                    >
                      Learn More →
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              View All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.img
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              src="/placeholder.svg?height=400&width=400"
              alt="About Modi Glass"
              className="rounded-2xl shadow-2xl"
            />
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900">
                About Modi Glass Gallery
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Sri Modi Glass Gallery was established in 2008 by passionate entrepreneurs dedicated to delivering
                premium glass solutions. With over 15 years of experience, we've transformed countless spaces into
                masterpieces of design and functionality.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Our expertise spans architectural glass, designer glass, and smart glass installations for homes,
                offices, and factories. We combine innovative design with safety measures to create spaces that exceed
                expectations.
              </p>
              <div className="flex gap-4 pt-4">
                <Link
                  href="/about"
                  className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
              Happy Customers
            </h2>
            <p className="text-lg text-gray-600">See what our satisfied clients have to say about our work.</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-red-600 text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-800 text-lg leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Free Consultation Section */}
      <FreeConsultation />

      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}
