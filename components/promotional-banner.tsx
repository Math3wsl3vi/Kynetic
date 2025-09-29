import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Timer } from "lucide-react"

export function PromotionalBanner() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-accent/20 to-accent/10 border border-accent/20">
          <div className="absolute inset-0">
            <img
              src="/athletic-training-motivation-dark-background.jpg"
              alt="Limited time offer"
              className="w-full h-full object-cover opacity-30"
            />
          </div>
          <div className="relative z-10 px-8 py-16 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Timer className="h-5 w-5 text-accent" />
              <span className="text-accent font-semibold text-sm uppercase tracking-wide">Limited Time Offer</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
              SUMMER SALE
              <span className="block text-accent">UP TO 40% OFF</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Gear up for summer with our biggest sale of the year. Premium athletic wear at unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg font-semibold"
              >
                <Link href="/sale">Shop Sale</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-foreground text-foreground hover:bg-foreground hover:text-background px-8 py-6 text-lg font-semibold bg-transparent"
              >
                <Link href="/new-arrivals">New Arrivals</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
