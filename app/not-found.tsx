import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-md">
          <h1 className="text-6xl sm:text-8xl font-serif font-bold text-primary mb-4">404</h1>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">Page Not Found</h2>
          <p className="text-lg text-foreground/70 mb-8">Sorry, the page you're looking for doesn't exist.</p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  )
}
