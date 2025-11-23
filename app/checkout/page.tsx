'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { useCart } from '@/components/cart-provider'
import { MapPin, Package } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const router = useRouter()
  const { toast } = useToast()
  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup')
  const [distance, setDistance] = useState(0)
  
  const deliveryFees = [
    { min: 0, max: 5, fee: 0 },
    { min: 6, max: 10, fee: 7 },
    { min: 11, max: 15, fee: 10 },
    { min: 16, max: 20, fee: 14 },
    { min: 21, max: 25, fee: 20 },
  ]
  
  const deliveryFee = fulfillmentType === 'delivery' 
    ? deliveryFees.find(tier => distance >= tier.min && distance <= tier.max)?.fee || 0
    : 0
  
  const finalTotal = total + deliveryFee

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: 'Order Placed!',
      description: `Your order for ${fulfillmentType} has been confirmed. Total: $${finalTotal.toFixed(2)}`,
    })
    clearCart()
    router.push('/')
  }

  if (items.length === 0) {
    router.push('/cart')
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-serif font-bold mb-8">Checkout</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Fulfillment Type */}
              <Card>
                <CardHeader>
                  <CardTitle>Fulfillment Method</CardTitle>
                  <CardDescription>Choose pickup or delivery for Sunday</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={fulfillmentType} onValueChange={(value) => setFulfillmentType(value as 'pickup' | 'delivery')}>
                    <div className="space-y-4">
                      <label
                        htmlFor="pickup"
                        className={`flex items-center space-x-3 border rounded-lg p-4 cursor-pointer transition-colors ${
                          fulfillmentType === 'pickup' ? 'border-primary bg-primary/5' : 'border-border'
                        }`}
                      >
                        <RadioGroupItem value="pickup" id="pickup" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 font-semibold">
                            <Package className="h-5 w-5" />
                            <span>Pickup</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Sundays, 10 AM - 3 PM • Free
                          </p>
                        </div>
                      </label>
                      
                      <label
                        htmlFor="delivery"
                        className={`flex items-center space-x-3 border rounded-lg p-4 cursor-pointer transition-colors ${
                          fulfillmentType === 'delivery' ? 'border-primary bg-primary/5' : 'border-border'
                        }`}
                      >
                        <RadioGroupItem value="delivery" id="delivery" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 font-semibold">
                            <MapPin className="h-5 w-5" />
                            <span>Delivery</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Sundays, 10 AM - 3 PM • Up to 25 miles
                          </p>
                        </div>
                      </label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Customer Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" required />
                  </div>
                </CardContent>
              </Card>

              {/* Address (for delivery) */}
              {fulfillmentType === 'delivery' && (
                <Card>
                  <CardHeader>
                    <CardTitle>Delivery Address</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="address">Street Address</Label>
                      <Input id="address" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zip">ZIP Code</Label>
                        <Input id="zip" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="distance">Distance from pickup location (miles)</Label>
                      <Input 
                        id="distance" 
                        type="number" 
                        min="0" 
                        max="25" 
                        value={distance}
                        onChange={(e) => setDistance(Number(e.target.value))}
                        required 
                      />
                      <p className="text-xs text-muted-foreground">
                        Delivery fees: 0-5 mi (Free) • 6-10 mi ($7) • 11-15 mi ($10) • 16-20 mi ($14) • 21-25 mi ($20)
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                  <CardDescription>
                    We accept: Tap-to-pay, Cash App, Venmo, and Apple Pay
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Payment will be collected upon {fulfillmentType} on Sunday.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-2xl">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.quantity}x {item.name}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                    {fulfillmentType === 'delivery' && (
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span>${deliveryFee.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xl font-bold pt-2 border-t">
                      <span>Total</span>
                      <span className="text-primary">${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="pt-4">
                    <p className="text-xs text-muted-foreground mb-4">
                      Orders close Thursday at 11:59 PM. {fulfillmentType === 'pickup' ? 'Pickup' : 'Delivery'} available Sunday, 10 AM - 3 PM.
                    </p>
                    <Button type="submit" size="lg" className="w-full">
                      Place Order
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
