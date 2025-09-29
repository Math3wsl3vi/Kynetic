"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Package, Truck, MapPin, Check, Clock, Download, Mail } from "lucide-react"

// Mock order data - in a real app, this would come from an API
const mockOrder = {
  id: "ORD-2025-001234",
  status: "shipped",
  orderDate: "2025-01-15",
  estimatedDelivery: "2025-01-18",
  trackingNumber: "1Z999AA1234567890",
  carrier: "UPS",
  shippingAddress: {
    name: "John Doe",
    address: "123 Main Street",
    city: "San Francisco",
    state: "CA",
    zipCode: "94102",
  },
  items: [
    {
      id: 1,
      name: "Air Max Revolution",
      price: 180,
      quantity: 1,
      size: "10",
      color: "Black/White",
      image: "/premium-running-shoe-product-shot.jpg",
    },
    {
      id: 2,
      name: "Pro Training Tee",
      price: 45,
      quantity: 2,
      size: "L",
      color: "Navy",
      image: "/athletic-training-shirt-product.jpg",
    },
  ],
  timeline: [
    {
      status: "processing",
      title: "Order Confirmed",
      description: "Your order has been received and is being processed",
      date: "2025-01-15",
      time: "10:30 AM",
      completed: true,
    },
    {
      status: "shipped",
      title: "Order Shipped",
      description: "Your order has been shipped and is on its way",
      date: "2025-01-16",
      time: "2:15 PM",
      completed: true,
    },
    {
      status: "out-for-delivery",
      title: "Out for Delivery",
      description: "Your package is out for delivery",
      date: "2025-01-18",
      time: "8:00 AM",
      completed: false,
    },
    {
      status: "delivered",
      title: "Delivered",
      description: "Your order has been delivered",
      date: "2025-01-18",
      time: "Expected by 6:00 PM",
      completed: false,
    },
  ],
  total: 270,
}

export function OrderTracking() {
  const [orderNumber, setOrderNumber] = useState("")
  const [showOrder, setShowOrder] = useState(false)

  const handleTrackOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (orderNumber.trim()) {
      setShowOrder(true)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processing":
        return "bg-blue-500"
      case "shipped":
        return "bg-accent"
      case "out-for-delivery":
        return "bg-orange-500"
      case "delivered":
        return "bg-green-500"
      default:
        return "bg-muted"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return Clock
      case "shipped":
        return Package
      case "out-for-delivery":
        return Truck
      case "delivered":
        return Check
      default:
        return Clock
    }
  }

  if (!showOrder) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Track Your Order</h1>
          <p className="text-xl text-muted-foreground">
            Enter your order number to see the latest updates on your shipment
          </p>
        </div>

        <Card className="p-8 bg-card border-border">
          <form onSubmit={handleTrackOrder} className="space-y-6">
            <div>
              <Label htmlFor="orderNumber" className="text-lg font-medium">
                Order Number
              </Label>
              <Input
                id="orderNumber"
                placeholder="Enter your order number (e.g., ORD-2025-001234)"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                className="mt-2 text-lg py-6"
                required
              />
              <p className="text-sm text-muted-foreground mt-2">
                You can find your order number in your confirmation email
              </p>
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6 text-lg font-semibold"
            >
              <Package className="h-5 w-5 mr-2" />
              Track Order
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-muted-foreground mb-4">Need help with your order?</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="outline" className="bg-transparent">
                <Mail className="h-4 w-4 mr-2" />
                Contact Support
              </Button>
              <Button variant="outline" className="bg-transparent">
                View Order History
              </Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Order Status</h1>
        <p className="text-xl text-muted-foreground">Order #{mockOrder.id}</p>
      </div>

      {/* Order Status Card */}
      <Card className="p-6 bg-card border-border">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge className={`${getStatusColor(mockOrder.status)} text-white`}>
                {mockOrder.status.replace("-", " ").toUpperCase()}
              </Badge>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">Ordered on {mockOrder.orderDate}</span>
            </div>
            <p className="text-lg text-foreground">
              Estimated delivery: <span className="font-semibold">{mockOrder.estimatedDelivery}</span>
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Download Receipt
            </Button>
            <Button variant="outline" onClick={() => setShowOrder(false)} className="bg-transparent">
              Track Another Order
            </Button>
          </div>
        </div>

        {/* Tracking Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="font-semibold text-foreground mb-2">Tracking Information</h3>
            <p className="text-muted-foreground">
              Tracking Number: <span className="font-mono">{mockOrder.trackingNumber}</span>
            </p>
            <p className="text-muted-foreground">Carrier: {mockOrder.carrier}</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-2">Shipping Address</h3>
            <div className="text-muted-foreground">
              <p>{mockOrder.shippingAddress.name}</p>
              <p>{mockOrder.shippingAddress.address}</p>
              <p>
                {mockOrder.shippingAddress.city}, {mockOrder.shippingAddress.state} {mockOrder.shippingAddress.zipCode}
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6">Order Timeline</h3>
          <div className="relative">
            {mockOrder.timeline.map((event, index) => {
              const Icon = getStatusIcon(event.status)
              const isLast = index === mockOrder.timeline.length - 1

              return (
                <div key={event.status} className="relative flex items-start gap-4 pb-8">
                  {/* Timeline Line */}
                  {!isLast && (
                    <div
                      className={`absolute left-6 top-12 w-0.5 h-full ${event.completed ? "bg-accent" : "bg-border"}`}
                    />
                  )}

                  {/* Icon */}
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-full border-2 ${
                      event.completed
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-background text-muted-foreground border-border"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`font-semibold ${event.completed ? "text-foreground" : "text-muted-foreground"}`}>
                        {event.title}
                      </h4>
                      <div className={`text-sm ${event.completed ? "text-foreground" : "text-muted-foreground"}`}>
                        {event.date} • {event.time}
                      </div>
                    </div>
                    <p className={`text-sm ${event.completed ? "text-muted-foreground" : "text-muted-foreground/70"}`}>
                      {event.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Card>

      {/* Order Items */}
      <Card className="p-6 bg-card border-border">
        <h3 className="text-xl font-semibold text-foreground mb-6">Order Items</h3>
        <div className="space-y-4">
          {mockOrder.items.map((item) => (
            <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4 p-4 bg-background rounded-lg">
              <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-foreground">{item.name}</h4>
                <div className="text-sm text-muted-foreground mt-1">
                  <span>Size: {item.size}</span>
                  <span className="ml-4">Color: {item.color}</span>
                  <span className="ml-4">Qty: {item.quantity}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="font-semibold text-foreground">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center pt-6 border-t border-border mt-6">
          <span className="text-lg font-semibold text-foreground">Order Total:</span>
          <span className="text-2xl font-bold text-foreground">${mockOrder.total.toFixed(2)}</span>
        </div>
      </Card>

      {/* Help Section */}
      <Card className="p-6 bg-card border-border text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <MapPin className="h-5 w-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Need Help?</h3>
        </div>
        <p className="text-muted-foreground mb-6">
          If you have any questions about your order or need to make changes, we're here to help.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" className="bg-transparent">
            <Mail className="h-4 w-4 mr-2" />
            Contact Support
          </Button>
          <Button variant="outline" className="bg-transparent">
            Return or Exchange
          </Button>
          <Button variant="outline" className="bg-transparent">
            Delivery Instructions
          </Button>
        </div>
      </Card>
    </div>
  )
}
