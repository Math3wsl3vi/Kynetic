"use client"

import { useState } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Heart, ShoppingBag } from "lucide-react"

const featuredProducts = [
  {
    id: 1,
    name: "Air Max Revolution",
    price: 180,
    originalPrice: 220,
    image: "/premium-running-shoe-product-shot.jpg",
    category: "Shoes",
    isNew: true,
  },
  {
    id: 2,
    name: "Pro Training Tee",
    price: 45,
    image: "/athletic-training-shirt-product.jpg",
    category: "Clothing",
    isNew: false,
  },
  {
    id: 3,
    name: "Performance Shorts",
    price: 65,
    image: "/athletic-shorts-sportswear-product.jpg",
    category: "Clothing",
    isNew: true,
  },
  {
    id: 4,
    name: "Elite Sports Watch",
    price: 299,
    originalPrice: 349,
    image: "/sports-smartwatch-fitness-tracker.jpg",
    category: "Accessories",
    isNew: false,
  },
  {
    id: 5,
    name: "Training Gloves",
    price: 35,
    image: "/workout-training-gloves-fitness.jpg",
    category: "Accessories",
    isNew: true,
  },
  {
    id: 6,
    name: "Compression Leggings",
    price: 85,
    image: "/athletic-compression-leggings-sportswear.jpg",
    category: "Clothing",
    isNew: false,
  },
]

export function FeaturedProducts() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerView = 4
  const maxIndex = Math.max(0, featuredProducts.length - itemsPerView)

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">FEATURED PRODUCTS</h2>
            <p className="text-xl text-muted-foreground text-pretty">Handpicked essentials for the modern athlete</p>
          </div>
          <div className="hidden md:flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className="border-border hover:border-accent bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              disabled={currentIndex === maxIndex}
              className="border-border hover:border-accent bg-transparent"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
          >
            {featuredProducts.map((product) => (
              <div key={product.id} className="w-full md:w-1/2 lg:w-1/4 flex-shrink-0 px-3">
                <Card className="group overflow-hidden bg-background border-border hover:border-accent transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    {product.isNew && (
                      <div className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground px-3 py-1 text-xs font-semibold rounded-full">
                        NEW
                      </div>
                    )}
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-300" />
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button variant="ghost" size="icon" className="bg-background/80 hover:bg-background">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Quick Add
                      </Button>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-muted-foreground text-sm mb-1">{product.category}</p>
                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-foreground">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-foreground text-foreground hover:bg-foreground hover:text-background px-8 bg-transparent"
          >
            <Link href="/shop">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
