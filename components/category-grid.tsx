import Link from "next/link"
import { Card } from "@/components/ui/card"

const categories = [
  {
    name: "Shoes",
    href: "/shoes",
    image: "/athletic-running-shoes-product-shot.jpg",
    description: "Performance footwear for every sport",
  },
  {
    name: "Clothing",
    href: "/clothing",
    image: "/athletic-sportswear-collection.png",
    description: "Technical apparel that moves with you",
  },
  {
    name: "Accessories",
    href: "/accessories",
    image: "/sports-accessories-gear-collection.jpg",
    description: "Essential gear for peak performance",
  },
  {
    name: "New Arrivals",
    href: "/new-arrivals",
    image: "/latest-athletic-products-new-collection.jpg",
    description: "Latest innovations in athletic wear",
  },
]

export function CategoryGrid() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">SHOP BY CATEGORY</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover our complete range of premium athletic gear designed for champions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={category.href} className="group">
              <Card className="overflow-hidden bg-card border-border hover:border-accent transition-all duration-300 group-hover:scale-105">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-foreground mb-2">{category.name}</h3>
                    <p className="text-muted-foreground text-sm">{category.description}</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
