import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { CartProvider } from "@/components/cart-context"
import { ShoppingCart } from "@/components/shopping-cart"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Kynetic - Premium Athletic Wear",
  description: "Premium athletic wear and footwear for the modern athlete",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          <CartProvider>
            {children}
            <ShoppingCart />
          </CartProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
