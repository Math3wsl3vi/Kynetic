import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { OrderTracking } from "@/components/order-tracking"

export default function OrderTrackingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <OrderTracking />
      </main>
      <Footer />
    </div>
  )
}
