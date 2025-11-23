import { Header } from '@/components/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Clock, MapPin, Mail, Phone } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-serif font-bold mb-8 text-center">Contact Us</h1>
        
        <p className="text-xl leading-relaxed text-muted-foreground text-center mb-12">
          Have questions? We&apos;d love to hear from you!
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Order Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-foreground">
              <p><strong>Orders Close:</strong> Every Thursday at 11:59 PM</p>
              <p><strong>Pickup/Delivery:</strong> Sundays, 10 AM - 3 PM</p>
              <p className="text-sm text-muted-foreground">Menu changes every Sunday</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Service Area
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-foreground">
              <p><strong>Pickup:</strong> Local pickup available</p>
              <p><strong>Delivery:</strong> Up to 25 miles</p>
              <p className="text-sm text-muted-foreground">California-friendly delivery fees apply</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Email
              </CardTitle>
            </CardHeader>
            <CardContent className="text-foreground">
              <a href="mailto:hello@mealsbypuddin.com" className="text-primary hover:underline">
                hello@mealsbypuddin.com
              </a>
              <p className="text-sm text-muted-foreground mt-2">We typically respond within 24 hours</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Phone
              </CardTitle>
            </CardHeader>
            <CardContent className="text-foreground">
              <a href="tel:+15555551234" className="text-primary hover:underline">
                (555) 555-1234
              </a>
              <p className="text-sm text-muted-foreground mt-2">Available Mon-Fri, 9 AM - 5 PM</p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-accent text-accent-foreground">
          <CardHeader>
            <CardTitle className="text-2xl">Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-relaxed">
              We accept the following payment methods for your convenience:
            </p>
            <ul className="mt-4 space-y-2">
              <li>• Tap-to-pay (contactless)</li>
              <li>• Cash App</li>
              <li>• Venmo</li>
              <li>• Apple Pay</li>
            </ul>
            <p className="mt-4 text-sm">
              Payment is collected upon pickup or delivery on Sunday.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
