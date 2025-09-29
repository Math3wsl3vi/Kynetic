"use client"

import { useState } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, ShoppingBag, Grid3X3, LayoutGrid } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Air Max Revolution",
    price: 180,
    originalPrice: 220,
    image: "/premium-running-shoe-product-shot.jpg",
    hoverImage: "/athletic-running-shoes-product-shot.jpg",
    category: "Shoes",
    brand: "Kynetic",
    isNew: true,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Pro Training Tee",
    price: 45,
    image: "/athletic-training-shirt-product.jpg",
    category: "Clothing",
    brand: "Pro Series",
    isNew: false,
    rating: 4.6,
    reviews: 89,
  },
  {
    id: 3,
    name: "Performance Shorts",
    price: 65,
    image: "/athletic-shorts-sportswear-product.jpg",
    category: "Clothing",
    brand: "Kynetic",
    isNew: true,
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 4,
    name: "Elite Sports Watch",
    price: 299,
    originalPrice: 349,
    image: "/sports-smartwatch-fitness-tracker.jpg",
    category: "Accessories",
    brand: "Elite",
    isNew: false,
    rating: 4.9,
    reviews: 203,
  },
  {
    id: 5,
    name: "Training Gloves",
    price: 35,
    image: "/workout-training-gloves-fitness.jpg",
    category: "Accessories",
    brand: "Performance",
    isNew: true,
    rating: 4.5,
    reviews: 67,
  },
  {
    id: 6,
    name: "Compression Leggings",
    price: 85,
    image: "/athletic-compression-leggings-sportswear.jpg",
    category: "Clothing",
    brand: "Kynetic",
    isNew: false,
    rating: 4.8,
    reviews: 198,
  },
  // Add more products to demonstrate pagination
  {
    id: 7,
    name: "Running Jacket",
    price: 120,
    image: "/placeholder.svg?key=jacket1",
    category: "Clothing",
    brand: "Pro Series",
    isNew: true,
    rating: 4.6,
    reviews: 78,
  },
  {
    id: 8,
    name: "Cross Trainers",
    price: 160,
    image: "/placeholder.svg?key=shoes2",
    category: "Shoes",
    brand: "Elite",
    isNew: false,
    rating: 4.7,
    reviews: 145,
  },
]

export function ProductGrid() {
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "large">("grid")

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "newest":
        return b.isNew ? 1 : -1
      case "rating":
        return b.rating - a.rating
      default:
        return 0
    }
  })

  return (
    <div className="space-y-6">
      {/* Header with sorting and view options */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-muted-foreground">Showing {products.length} products</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">View:</span>
            <div className="flex border border-border rounded-md">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "large" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("large")}
                className="rounded-l-none"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Product Grid */}
      <div
        className={`grid gap-6 ${
          viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
        }`}
      >
        {sortedProducts.map((product) => (
          <Card
            key={product.id}
            className="group overflow-hidden bg-card border-border hover:border-accent transition-all duration-300 hover:shadow-lg"
          >
            <Link href={`/product/${product.id}`}>
              <div className={`relative overflow-hidden ${viewMode === "grid" ? "aspect-square" : "aspect-[4/3]"}`}>
                {product.isNew && (
                  <div className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground px-3 py-1 text-xs font-semibold rounded-full">
                    NEW
                  </div>
                )}
                {product.originalPrice && (
                  <div className="absolute top-4 right-4 z-10 bg-destructive text-destructive-foreground px-3 py-1 text-xs font-semibold rounded-full">
                    SALE
                  </div>
                )}
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.hoverImage && (
                  <img
                    src={product.hoverImage || "/placeholder.svg"}
                    alt={`${product.name} alternate view`}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                )}
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-colors duration-300" />

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button variant="ghost" size="icon" className="bg-background/80 hover:bg-background">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                {/* Quick Add Button */}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Quick Add
                  </Button>
                </div>
              </div>
            </Link>

            <div className="p-4">
              <div className="flex items-center justify-between mb-1">
                <p className="text-muted-foreground text-sm">{product.category}</p>
                <p className="text-muted-foreground text-xs">{product.brand}</p>
              </div>
              <Link href={`/product/${product.id}`}>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2">
                  {product.name}
                </h3>
              </Link>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-muted-foreground"
                      }`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-foreground">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                )}
                {product.originalPrice && (
                  <span className="text-sm text-accent font-semibold">
                    Save ${product.originalPrice - product.price}
                  </span>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center pt-8">
        <Button
          variant="outline"
          size="lg"
          className="border-foreground text-foreground hover:bg-foreground hover:text-background px-8 bg-transparent"
        >
          Load More Products
        </Button>
      </div>
    </div>
  )
}
