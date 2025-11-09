"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { X } from "lucide-react"

const galleryItems = [
  {
    id: 1,
    title: "Modern Office Partition",
    category: "Partitions",
    image: "/placeholder.svg?height=300&width=300",
    description: "Sleek frameless glass partition for contemporary office spaces",
  },
  {
    id: 2,
    title: "Luxury Bathroom",
    category: "Shower Cubicles",
    image: "/placeholder.svg?height=300&width=300",
    description: "Custom-designed shower cubicle with premium fixtures",
  },
  {
    id: 3,
    title: "Retail Display",
    category: "Lacquered Glass",
    image: "/placeholder.svg?height=300&width=300",
    description: "Colorful lacquered glass display for retail environment",
  },
  {
    id: 4,
    title: "Entrance Canopy",
    category: "Glass Canopy",
    image: "/placeholder.svg?height=300&width=300",
    description: "Elegant glass canopy installation for building entrance",
  },
  {
    id: 5,
    title: "Home Interior Partition",
    category: "Partitions",
    image: "/placeholder.svg?height=300&width=300",
    description: "Minimalist partition dividing living and dining areas",
  },
  {
    id: 6,
    title: "Executive Cabin",
    category: "Partitions",
    image: "/placeholder.svg?height=300&width=300",
    description: "Premium glass cabin design for executive office space",
  },
  {
    id: 7,
    title: "Spa Shower Design",
    category: "Shower Cubicles",
    image: "/placeholder.svg?height=300&width=300",
    description: "Spa-like shower cubicle with premium glass treatment",
  },
  {
    id: 8,
    title: "Restaurant Interior",
    category: "Lacquered Glass",
    image: "/placeholder.svg?height=300&width=300",
    description: "Stylish lacquered glass feature wall in restaurant",
  },
  {
    id: 9,
    title: "Hotel Entrance",
    category: "Glass Canopy",
    image: "/placeholder.svg?height=300&width=300",
    description: "Grand glass canopy for luxury hotel entrance",
  },
  {
    id: 10,
    title: "Home Office",
    category: "Partitions",
    image: "/placeholder.svg?height=300&width=300",
    description: "Glass partition creating dedicated home office workspace",
  },
  {
    id: 11,
    title: "Boutique Bathroom",
    category: "Shower Cubicles",
    image: "/placeholder.svg?height=300&width=300",
    description: "Designer shower cubicle for boutique bathroom",
  },
  {
    id: 12,
    title: "Corporate Lobby",
    category: "Lacquered Glass",
    image: "/placeholder.svg?height=300&width=300",
    description: "Modern lacquered glass feature in corporate lobby",
  },
]

const categories = ["All", "Partitions", "Shower Cubicles", "Lacquered Glass", "Glass Canopy"]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<(typeof galleryItems)[0] | null>(null)

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") {
      return galleryItems
    }
    return galleryItems.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground">Our Gallery</h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Explore our collection of premium glass installations and design projects.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-card border border-border text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-semibold">View</span>
                  </div>
                </div>
                <div className="p-4 bg-card border-b border-l border-r border-border">
                  <h3 className="font-serif font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-foreground/60">{item.category}</p>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-foreground/60 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative bg-card rounded-lg overflow-hidden max-w-2xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={selectedImage.image || "/placeholder.svg"}
              alt={selectedImage.title}
              className="w-full h-96 object-cover"
            />

            <div className="p-6 space-y-2">
              <h2 className="text-2xl font-serif font-bold text-foreground">{selectedImage.title}</h2>
              <p className="text-sm text-primary font-semibold">{selectedImage.category}</p>
              <p className="text-foreground/70">{selectedImage.description}</p>

              <div className="pt-4 flex gap-3">
                <a
                  href="https://wa.me/919344575202"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors text-center"
                >
                  Similar Project?
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-6">Inspired by Our Work?</h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            Let us create a similar masterpiece for your space. Contact us today!
          </p>
          <a
            href="https://wa.me/919344575202"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-primary-foreground transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
