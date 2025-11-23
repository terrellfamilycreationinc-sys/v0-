import { Header } from '@/components/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle } from 'lucide-react'

export default function AllergyNoticePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-center gap-3 mb-8">
          <AlertTriangle className="h-12 w-12 text-primary" />
          <h1 className="text-5xl font-serif font-bold text-center">Allergy Notice</h1>
        </div>
        
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Important Information About Allergens</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-foreground">
            <div>
              <h3 className="text-xl font-semibold mb-3">Please Read Carefully</h3>
              <p className="leading-relaxed">
                At Meals by Puddin, we take food allergies and dietary restrictions seriously. However, please be aware that our meals are prepared in a home kitchen that may contain and process common allergens.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Common Allergens Present</h3>
              <p className="leading-relaxed mb-3">
                Our kitchen regularly uses and processes the following allergens:
              </p>
              <ul className="space-y-2 ml-6">
                <li>• Dairy (milk, cheese, butter, cream)</li>
                <li>• Wheat and gluten</li>
                <li>• Eggs</li>
                <li>• Soy</li>
                <li>• Tree nuts</li>
                <li>• Garlic and onions</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Cross-Contamination</h3>
              <p className="leading-relaxed">
                While we take precautions to prevent cross-contamination, we cannot guarantee that any meal is completely free from allergens. All meals are prepared in the same kitchen using shared equipment and surfaces.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Your Responsibility</h3>
              <p className="leading-relaxed">
                If you have food allergies, sensitivities, or dietary restrictions, please:
              </p>
              <ul className="space-y-2 ml-6 mt-3">
                <li>• Contact us before ordering to discuss ingredients</li>
                <li>• Inform us of any allergies or dietary needs</li>
                <li>• Review ingredient lists carefully</li>
                <li>• Use caution if you have severe allergies</li>
              </ul>
            </div>

            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <p className="font-semibold text-destructive mb-2">
                ⚠️ Important Disclaimer
              </p>
              <p className="text-sm leading-relaxed">
                By ordering from Meals by Puddin, you acknowledge that you understand this allergy notice and accept any risks associated with consuming our meals. We are not liable for allergic reactions. If you have severe allergies, please consult with us before placing an order or consider whether our service is right for you.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Questions?</h3>
              <p className="leading-relaxed">
                If you have questions about ingredients or allergens in our current menu, please contact us before placing your order. We&apos;re happy to provide detailed ingredient information and work with you to ensure your safety.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
