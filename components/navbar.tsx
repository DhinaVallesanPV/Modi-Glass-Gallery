"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    {
      name: "Products",
      href: "/products",
      submenu: [
        { name: "Toughened Glass", href: "/products#toughened" },
        { name: "Designer Glass", href: "/products#designer" },
        { name: "Mirror Glass", href: "/products#mirror" },
        { name: "Lacquered Glass", href: "/products#lacquered" },
        { name: "View All", href: "/products" },
      ],
    },
    {
      name: "Services",
      href: "/services",
      submenu: [
        { name: "Glass Installation", href: "/services#installation" },
        { name: "Transport & Delivery", href: "/services#delivery" },
        { name: "Bulk Orders", href: "/services#bulk" },
        { name: "View All", href: "/services" },
      ],
    },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image src="/logo.png" alt="Modi Glass Gallery" width={40} height={40} className="h-10 w-auto" />
            <span className="hidden sm:inline font-serif font-bold text-lg text-gray-900">Modi Glass</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.href} className="relative group">
                <Link
                  href={link.href}
                  className="px-3 py-2 text-gray-700 hover:text-red-600 transition-colors text-sm font-medium flex items-center gap-1 rounded-lg relative group"
                >
                  {link.name}
                  {link.submenu && <ChevronDown className="w-4 h-4" />}
                  <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300" />
                </Link>

                {/* Desktop Dropdown */}
                {link.submenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50"
                  >
                    {link.submenu.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 text-sm transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium text-sm"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden pb-4 border-t border-gray-100"
          >
            <div className="flex flex-col gap-1 pt-4">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <button
                    onClick={() => setOpenDropdown(openDropdown === link.href ? null : link.href)}
                    className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors flex items-center justify-between"
                  >
                    <Link href={link.href} className="flex-1">
                      {link.name}
                    </Link>
                    {link.submenu && (
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${openDropdown === link.href ? "rotate-180" : ""}`}
                      />
                    )}
                  </button>

                  {/* Mobile Dropdown */}
                  {link.submenu && openDropdown === link.href && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.2 }}
                      className="pl-4 bg-red-50 rounded-lg"
                    >
                      {link.submenu.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-4 py-2 text-gray-700 hover:text-red-600 text-sm transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                className="mx-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2 mt-2"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}
