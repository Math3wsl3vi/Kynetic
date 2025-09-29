import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-foreground">Kynetic</div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium athletic wear and footwear for the modern athlete. Elevate your performance with our cutting-edge
              designs.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h3 className="text-foreground font-semibold">Shop</h3>
            <div className="space-y-2">
              <Link href="/shoes" className="block text-muted-foreground hover:text-accent transition-colors text-sm">
                Shoes
              </Link>
              <Link
                href="/clothing"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Clothing
              </Link>
              <Link
                href="/accessories"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Accessories
              </Link>
              <Link
                href="/new-arrivals"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                New Arrivals
              </Link>
              <Link href="/sale" className="block text-muted-foreground hover:text-accent transition-colors text-sm">
                Sale
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-foreground font-semibold">Support</h3>
            <div className="space-y-2">
              <Link href="/help" className="block text-muted-foreground hover:text-accent transition-colors text-sm">
                Help Center
              </Link>
              <Link
                href="/size-guide"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Size Guide
              </Link>
              <Link href="/returns" className="block text-muted-foreground hover:text-accent transition-colors text-sm">
                Returns & Exchanges
              </Link>
              <Link
                href="/shipping"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Shipping Info
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-accent transition-colors text-sm">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="text-foreground font-semibold">Company</h3>
            <div className="space-y-2">
              <Link href="/about" className="block text-muted-foreground hover:text-accent transition-colors text-sm">
                About Us
              </Link>
              <Link href="/careers" className="block text-muted-foreground hover:text-accent transition-colors text-sm">
                Careers
              </Link>
              <Link
                href="/sustainability"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Sustainability
              </Link>
              <Link href="/privacy" className="block text-muted-foreground hover:text-accent transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block text-muted-foreground hover:text-accent transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">© 2025 Kynetic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
