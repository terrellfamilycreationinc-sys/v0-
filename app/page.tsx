import { Header } from '@/components/header'
import { MenuItem } from '@/components/menu-item'
import { Button } from '@/components/ui/button'
import { Clock, MapPin, ShoppingBag, Truck } from 'lucide-react'
import Link from 'next/link'
import { soups, featuredMeal, addons } from '@/data/menu'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[75vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="w-full h-full grid grid-cols-2 gap-1">
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: "url('/tomato-soup-hero.jpg')",
              }}
            />
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: "url('/grilled-cheese-oozing.jpg')",
              }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-orange-950/70 via-amber-900/50 to-background" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 text-balance drop-shadow-2xl [text-shadow:_2px_2px_12px_rgb(0_0_0_/_80%)]">
            Comfort Food,
            <br />
            Made with Love
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed drop-shadow-lg [text-shadow:_1px_1px_8px_rgb(0_0_0_/_70%)]">
            Home-style weekly meal prep • Fresh soups & hearty meals • Changes every Sunday
          </p>
          <Button asChild size="lg" className="text-lg px-8 py-6 h-auto shadow-2xl hover:shadow-xl transition-all">
            <a href="#menu">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Order This Week&apos;s Menu
            </a>
          </Button>
        </div>
      </section>

      {/* Info Banner */}
      <section className="bg-accent text-accent-foreground py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span className="font-medium">Orders close Thursday 11:59 PM</span>
            </div>
            <div className="hidden md:block h-6 w-px bg-accent-foreground/30" />
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span className="font-medium">Pickup & Delivery Sundays 10 AM - 3 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Soups */}
      <section id="menu" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              This Week&apos;s Soups
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Warm, comforting soups made fresh. Menu changes every Sunday.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {soups.map((soup) => (
              <MenuItem key={soup.id} {...soup} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Meal */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Featured Meal
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              One special entrée each week, perfect for a hearty dinner.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <MenuItem {...featuredMeal} />
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Add-ons
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Complete your meal with these delicious sides.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {addons.map((addon) => (
              <MenuItem key={addon.id} {...addon} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">Meals by Puddin</h3>
              <p className="text-background/80 leading-relaxed">
                Home-style meal prep service bringing comfort food to your table every week.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-background/80">
                <li><Link href="#menu" className="hover:text-background transition-colors">Menu</Link></li>
                <li><Link href="/about" className="hover:text-background transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-background transition-colors">Contact</Link></li>
                <li><Link href="/allergy-notice" className="hover:text-background transition-colors">Allergy Notice</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Payment Methods</h4>
              <p className="text-background/80 leading-relaxed">
                We accept: Tap-to-pay, Cash App, Venmo, and Apple Pay
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-background/20 text-center text-background/60">
            <p>&copy; 2025 Meals by Puddin. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
