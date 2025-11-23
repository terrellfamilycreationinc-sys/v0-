'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Minus, Plus, ShoppingCart } from 'lucide-react'
import { useCart } from '@/components/cart-provider'
import { useToast } from '@/hooks/use-toast'

type MenuItemProps = {
  id: string
  name: string
  description: string
  price: number
  bulkPrice?: number
  bulkQuantity?: number
  image: string
  category: 'soup' | 'meal' | 'addon'
}

export function MenuItem({ id, name, description, price, bulkPrice, bulkQuantity, image, category }: MenuItemProps) {
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleAddToCart = () => {
    addItem({ id, name, price, category }, quantity)
    toast({
      title: 'Added to cart',
      description: `${quantity}x ${name} added to your cart`,
    })
    setQuantity(1)
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 md:h-64">
        <Image
          src={image || "/placeholder.svg"}
          alt={name}
          fill
          className="object-cover"
        />
      </div>
      <CardHeader>
        <CardTitle className="text-xl text-balance">{name}</CardTitle>
        <CardDescription className="text-base leading-relaxed">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p className="text-2xl font-bold text-primary">${price}</p>
          {bulkPrice && bulkQuantity && (
            <p className="text-sm text-muted-foreground">
              or ${bulkPrice} for {bulkQuantity}
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center border rounded-lg">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="h-10 w-10"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-12 text-center font-medium">{quantity}</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setQuantity(quantity + 1)}
            className="h-10 w-10"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <Button onClick={handleAddToCart} className="flex-1 sm:flex-none">
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
