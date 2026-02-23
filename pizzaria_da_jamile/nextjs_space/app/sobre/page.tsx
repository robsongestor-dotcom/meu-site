import AboutHero from '@/components/about/about-hero'
import OurStory from '@/components/about/our-story'
import OurValues from '@/components/about/our-values'
import TeamSection from '@/components/about/team-section'

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <AboutHero />
      <OurStory />
      <OurValues />
      <TeamSection />
    </div>
  )
}
