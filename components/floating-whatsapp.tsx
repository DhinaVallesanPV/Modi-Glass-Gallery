"use client"

import { MessageCircle } from "lucide-react"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"

export function FloatingWhatsApp() {
  const pathname = usePathname()
  const showOnHomepageOnly = pathname === "/"

  if (!showOnHomepageOnly) return null

  return (
    <motion.a
      href="https://wa.me/919344575202"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-8 right-8 z-40 flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 text-white rounded-full shadow-2xl hover:shadow-green-600/50 transition-all duration-300 group"
      title="Chat with us on WhatsApp"
    >
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="absolute inset-0 bg-green-500 rounded-full opacity-25"
      />
      <MessageCircle className="w-8 h-8 relative z-10" />
    </motion.a>
  )
}
