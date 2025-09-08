import React from 'react';
import Navbar from '@/components/layout/navbar';
import HeroSection from '@/components/sections/hero-section';
import ServicesOverviewSection from '@/components/sections/services-overview';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesOverviewSection />
    </main>
  );
}
