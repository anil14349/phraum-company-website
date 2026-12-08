'use client';

import { useState } from 'react';
import { Menu, X, ArrowRight, CheckCircle, Zap, Users, BarChart3, MessageSquare, Calendar } from 'lucide-react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import SolutionsSection from '@/components/SolutionsSection';
import DemoSection from '@/components/DemoSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <SolutionsSection />
      <DemoSection />
      <CTASection />
      <Footer />
    </main>
  );
}
