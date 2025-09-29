import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CheckoutFlow } from "@/components/checkout-flow"

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CheckoutFlow />
      </main>
      <Footer />
    </div>
  )
}
