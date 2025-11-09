"use client"

import { motion } from "framer-motion"
import { MapPin, Mail, Clock } from "lucide-react"
import Link from "next/link"

export function FreeConsultation() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {/* Company Details */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-serif font-bold text-white mb-2">Location</h3>
                <p className="text-gray-300 text-sm">
                  No.7, Patel Plaza, Choolai High Road, Chennai, Tamil Nadu-600112
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-serif font-bold text-white mb-2">Email</h3>
                <a
                  href="mailto:modiglassgalery@gmail.com"
                  className="text-gray-300 hover:text-red-400 text-sm transition-colors"
                >
                  modiglassgalery@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-serif font-bold text-white mb-2">Working Hours</h3>
                <p className="text-gray-300 text-sm">Mon - Sat: 9:00 AM - 6:00 PM</p>
                <p className="text-gray-300 text-sm">Sunday: Closed</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
            Get Your Free Consultation Today
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Let our expert team transform your vision into reality. Book a free consultation to discuss your glass
            solutions.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            Book an Appointment
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
