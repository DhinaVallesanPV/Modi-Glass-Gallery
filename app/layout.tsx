import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: ["400", "700", "900"] })

export const metadata: Metadata = {
  title: "Sri Modi Glass Gallery - Premium Architectural & Designer Glass Solutions",
  description:
    "Transform your space with premium architectural glass, designer glass, and smart glass solutions from Modi Glass Gallery. Professional installation and consultation.",
  generator: "v0.app",
  keywords:
    "glass, toughened glass, designer glass, glass installation, Chennai, Modi Glass Gallery, architectural glass",
  authors: [{ name: "Sri Modi Glass Gallery" }],
  openGraph: {
    title: "Sri Modi Glass Gallery - Premium Glass Solutions",
    description: "Premium architectural and designer glass solutions for every space.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
          :root {
            --font-sans: ${inter.style.fontFamily};
            --font-serif: ${playfairDisplay.style.fontFamily};
          }
        `}</style>
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
