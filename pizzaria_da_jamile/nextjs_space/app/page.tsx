import HeroSection from '@/components/home/hero-section'
import FeaturedPizzas from '@/components/home/featured-pizzas'
import WhyChooseUs from '@/components/home/why-choose-us'
import CallToAction from '@/components/home/call-to-action'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedPizzas />
      <WhyChooseUs />
      <CallToAction />
    </>
  )
}
