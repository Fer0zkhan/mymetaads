import { SectionTitle } from '../ui/SectionTitle'
import { ParallaxText } from '../ui/ParallaxText'
import { SectionDivider } from '../ui/SectionDivider'
import { SectionReveal } from '../ui/SectionReveal'
import { InfiniteCarousel } from './InfiniteCarousel'

export function TestimonialsSection() {
  return (
    <>
      <SectionReveal>
        <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/70 pointer-events-none" />
          <ParallaxText text="CLIENTS" className="absolute top-0 left-0 w-full pointer-events-none" speed={-0.1} />

          <div className="relative z-10 max-w-7xl mx-auto px-6 mb-12">
            <SectionTitle
              label="Testimonials"
              title="What Our Clients Say"
              subtitle="Don't take our word for it. Here's what happens when brands work with us."
            />
          </div>

          <div className="relative z-10 mb-5">
            <InfiniteCarousel direction="left" />
          </div>

          <div className="relative z-10">
            <InfiniteCarousel direction="right" />
          </div>
        </section>
      </SectionReveal>
      <SectionDivider />
    </>
  )
}
