import React from 'react';

import About from '@/components/sections/landing/about';
import Features from '@/components/sections/landing/features';
import HeroSection from '@/components/sections/landing/hero';
import HowItWorks from '@/components/sections/landing/how-it-works';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Features />
      <HowItWorks />
      <About />
    </div>
  );
}
