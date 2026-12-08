'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
            Software Solutions & IT Consulting
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
          Build, Scale & Transform with
          <span className="text-blue-600"> Innovative Software Solutions</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto mb-10">
          From healthcare automation to advertising platforms and educational coaching - we build scalable, modern software solutions tailored to your business needs. Expert development, proven results, transformative impact.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a href="#solutions" className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2">
            Explore Our Products <ArrowRight size={20} />
          </a>
          <Link href="/contact" className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition">
            Get in Touch
          </Link>
        </div>

        {/* Hero Image Placeholder */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🚀</div>
              <p className="text-gray-600 text-lg">Multi-Product Technology Platform</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
