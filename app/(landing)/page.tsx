import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Method4T from '@/components/sections/Method4T';
import Testimonials from '@/components/sections/Testimonials';
import Stats from '@/components/sections/Stats';
import CoursesPreview from '@/components/sections/CoursesPreview';
import CTASection from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Method4T />
      <CoursesPreview />
      <Stats />
      <Testimonials />
      <CTASection />
    </>
  );
}
