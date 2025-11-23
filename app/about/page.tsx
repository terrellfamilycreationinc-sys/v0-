import { Header } from '@/components/header'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl font-serif font-bold mb-8 text-center">About Meals by Puddin</h1>
        
        <div className="prose prose-lg max-w-none space-y-6">
          <p className="text-xl leading-relaxed text-muted-foreground text-center mb-12">
            Bringing home-style comfort food to your table, one meal at a time.
          </p>
          
          <div className="bg-card rounded-lg p-8 shadow-sm">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Our Story</h2>
            <p className="leading-relaxed text-foreground mb-4">
              Meals by Puddin started with a simple idea: everyone deserves home-cooked comfort food, even on their busiest days. Founded by a passionate home cook who believes in the power of a warm, delicious meal, we&apos;ve made it our mission to bring cozy, home-style cooking to families across our community.
            </p>
            <p className="leading-relaxed text-foreground">
              Every week, we carefully craft a rotating menu of soups and hearty meals using quality ingredients and time-tested recipes. Our kitchen feels like home because it is home – where food is made with love, care, and attention to detail.
            </p>
          </div>

          <div className="bg-card rounded-lg p-8 shadow-sm">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">What Makes Us Special</h2>
            <ul className="space-y-3 text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">•</span>
                <span className="leading-relaxed"><strong>Fresh Weekly Menu:</strong> New soups and meals every Sunday – you&apos;ll never get bored</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">•</span>
                <span className="leading-relaxed"><strong>Home-Style Cooking:</strong> Made in small batches with care, just like grandma used to make</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">•</span>
                <span className="leading-relaxed"><strong>Convenient Service:</strong> Easy pickup or delivery right to your door every Sunday</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary text-xl">•</span>
                <span className="leading-relaxed"><strong>Community Focused:</strong> We&apos;re your neighbors, serving our local community with pride</span>
              </li>
            </ul>
          </div>

          <div className="bg-card rounded-lg p-8 shadow-sm">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Our Promise</h2>
            <p className="leading-relaxed text-foreground">
              We promise to deliver warm, delicious, home-cooked meals that make you feel cared for. Whether you&apos;re a busy professional, a parent juggling it all, or someone who just loves good food without the hassle, we&apos;re here to make your week a little easier and a lot tastier.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
