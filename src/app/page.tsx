import React from 'react';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import ServicesOverviewSection from '@/components/sections/services-overview';
import TrustIndicatorsSection from '@/components/sections/trust-indicators';
import ResearchHighlightsSection from '@/components/sections/research-highlights';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesOverviewSection />
      <TrustIndicatorsSection />
      <ResearchHighlightsSection />
      <Footer />
    </main>
  );
}
