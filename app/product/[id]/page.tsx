import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProductDetail } from "@/components/product-detail"
import { SuggestedProducts } from "@/components/suggested-products"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <ProductDetail productId={params.id} />
        <SuggestedProducts />
      </main>
      <Footer />
    </div>
  )
}
