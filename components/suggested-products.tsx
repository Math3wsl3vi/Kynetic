import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingBag } from "lucide-react"

const suggestedProducts = [
  {
    id: 2,
    name: "Pro Training Tee",
    price: 45,
    image: "/athletic-training-shirt-product.jpg",
    category: "Clothing",
    rating: 4.6,
  },
  {
    id: 3,
    name: "Performance Shorts",
    price: 65,
    image: "/athletic-shorts-sportswear-product.jpg",
    category: "Clothing",
    rating: 4.7,
  },
  {
    id: 5,
    name: "Training Gloves",
    price: 35,
    image: "/workout-training-gloves-fitness.jpg",
    category: "Accessories",
    rating: 4.5,
  },
  {
    id: 8,
    name: "Cross Trainers",
    price: 160,
    image: "/placeholder.svg?key=shoes2",
    category: "Shoes",
    rating: 4.7,
  },
]

export function SuggestedProducts() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">You Might Also Like</h2>
          <p className="text-xl text-muted-foreground">Complete your athletic gear collection</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {suggestedProducts.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden bg-background border-border hover:border-accent transition-all duration-300"
            >
              <Link href={`/product/${product.id}`}>
                <div className="aspect-square relative overflow-hidden">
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
              </Link>
              <div className="p-4">
                <p className="text-muted-foreground text-sm mb-1">{product.category}</p>
                <Link href={`/product/${product.id}`}>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-foreground">${product.price}</span>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm text-muted-foreground">{product.rating}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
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
