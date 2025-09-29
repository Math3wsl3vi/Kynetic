"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, ShoppingBag, Share2, Truck, Shield, RotateCcw, Star, Plus, Minus } from "lucide-react"
import { useCartHelpers } from "@/components/cart-context"

// Mock product data - in a real app, this would come from an API
const getProductData = (id: string) => ({
  id: Number.parseInt(id),
  name: "Air Max Revolution",
  price: 180,
  originalPrice: 220,
  description:
    "Experience the perfect fusion of style and performance with the Air Max Revolution. Engineered for athletes who demand excellence, this premium running shoe features advanced cushioning technology and a sleek design that transitions seamlessly from workout to street.",
  images: [
    "/premium-running-shoe-product-shot.jpg",
    "/athletic-running-shoes-product-shot.jpg",
    "/placeholder.svg?key=shoe3",
    "/placeholder.svg?key=shoe4",
  ],
  category: "Shoes",
  brand: "Kynetic",
  isNew: true,
  rating: 4.8,
  reviews: 124,
  sizes: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"],
  colors: [
    { name: "Black/White", value: "black", image: "/premium-running-shoe-product-shot.jpg" },
    { name: "White/Red", value: "white", image: "/athletic-running-shoes-product-shot.jpg" },
    { name: "Navy/Silver", value: "navy", image: "/placeholder.svg?key=shoe3" },
  ],
  features: [
    "Advanced Air Max cushioning technology",
    "Breathable mesh upper construction",
    "Durable rubber outsole with traction pattern",
    "Lightweight design for all-day comfort",
    "Reflective details for low-light visibility",
  ],
  specifications: {
    Weight: "10.2 oz (size 9)",
    Drop: "10mm",
    "Upper Material": "Engineered mesh with synthetic overlays",
    Midsole: "Air Max foam with visible air unit",
    Outsole: "Rubber with waffle pattern",
    "Recommended Use": "Running, training, casual wear",
  },
})

interface ProductDetailProps {
  productId: string
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const product = getProductData(productId)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState("")
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [isZoomed, setIsZoomed] = useState(false)

  const { addItem } = useCartHelpers()

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size")
      return
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: selectedColor.image,
      size: selectedSize,
      color: selectedColor.name,
      quantity: quantity,
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square overflow-hidden rounded-lg bg-card">
            <img
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.name}
              className={`w-full h-full object-cover cursor-zoom-in transition-transform duration-300 ${
                isZoomed ? "scale-150" : "scale-100"
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            />
            {product.isNew && <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">NEW</Badge>}
            {product.originalPrice && (
              <Badge className="absolute top-4 right-4 bg-destructive text-destructive-foreground">SALE</Badge>
            )}
          </div>

          {/* Thumbnail Images */}
          <div className="flex gap-2 overflow-x-auto">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedImage === index ? "border-accent" : "border-border"
                }`}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${product.name} view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-muted-foreground text-sm">{product.category}</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground text-sm">{product.brand}</span>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-foreground font-medium">{product.rating}</span>
              <span className="text-muted-foreground">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-foreground">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
                  <Badge variant="destructive">Save ${product.originalPrice - product.price}</Badge>
                </>
              )}
            </div>

            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          {/* Color Selection */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Color: {selectedColor.name}</h3>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setSelectedColor(color)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedColor.value === color.value ? "border-accent" : "border-border"
                  }`}
                >
                  <img
                    src={color.image || "/placeholder.svg"}
                    alt={color.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Size</h3>
            <div className="grid grid-cols-6 gap-2">
              {product.sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  onClick={() => setSelectedSize(size)}
                  className="h-12"
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">Quantity</h3>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-lg font-medium text-foreground w-12 text-center">{quantity}</span>
              <Button variant="outline" size="icon" onClick={() => setQuantity(quantity + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6 text-lg font-semibold"
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              Add to Cart - ${product.price * quantity}
            </Button>
            <div className="flex gap-3">
              <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                <Heart className="h-5 w-5 mr-2" />
                Add to Wishlist
              </Button>
              <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                <Share2 className="h-5 w-5 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Features */}
          <Card className="p-6 bg-card border-border">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Free Shipping</p>
                  <p className="text-sm text-muted-foreground">On orders over $75</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Free Returns</p>
                  <p className="text-sm text-muted-foreground">30-day return policy</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Warranty</p>
                  <p className="text-sm text-muted-foreground">1-year manufacturer</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="features" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({product.reviews})</TabsTrigger>
          </TabsList>
          <TabsContent value="features" className="mt-6">
            <Card className="p-6 bg-card border-border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Key Features</h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </TabsContent>
          <TabsContent value="specifications" className="mt-6">
            <Card className="p-6 bg-card border-border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Technical Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-border last:border-b-0">
                    <span className="font-medium text-foreground">{key}:</span>
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <Card className="p-6 bg-card border-border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Customer Reviews</h3>
              <p className="text-muted-foreground">Reviews component would go here...</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
