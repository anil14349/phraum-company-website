'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
      <div className="max-w-4xl mx-auto text-center text-white">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          Ready to Build with Us?
        </h2>
        <p className="text-lg mb-10 text-blue-100 max-w-2xl mx-auto">
          Transform your business with cutting-edge software solutions. Whether you need healthcare automation, advertising platforms, or educational tools, we have the expertise to deliver.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#solutions" className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center justify-center gap-2">
            Explore Solutions <ArrowRight size={20} />
          </a>
          <Link href="/contact" className="px-8 py-4 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-900 transition border-2 border-blue-300">
            Get a Demo
          </Link>
        </div>

        <div className="mt-12 pt-12 border-t border-blue-500">
          <p className="text-blue-100 mb-4">Partner with Phraum</p>
          <p className="text-sm text-blue-200">
            Are you a technology partner, reseller, or integration partner? Let's collaborate and create value together.
          </p>
          <Link href="/contact" className="inline-block mt-4 px-6 py-2 bg-transparent text-white border-2 border-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
            Partnership Inquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
