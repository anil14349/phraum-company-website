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

        {/* Hero Visual: stylized product dashboard mockup */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200 text-left">
          {/* Browser chrome bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
            <div className="ml-4 flex-1 max-w-xs bg-white rounded-md px-3 py-1 text-xs text-gray-400">
              app.phraum.com/dashboard
            </div>
          </div>

          {/* Dashboard content */}
          <div className="p-5 sm:p-8 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <div className="grid sm:grid-cols-3 gap-4 mb-5">
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center text-lg mb-3">🏥</div>
                <p className="text-sm font-semibold text-gray-900">Healthcare</p>
                <p className="text-xs text-gray-500 mt-1">128 appointments today</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center text-lg mb-3">📢</div>
                <p className="text-sm font-semibold text-gray-900">AdsAndChats</p>
                <p className="text-xs text-gray-500 mt-1">42 active campaigns</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center text-lg mb-3">📚</div>
                <p className="text-sm font-semibold text-gray-900">Coaching</p>
                <p className="text-xs text-gray-500 mt-1">310 learners online</p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 sm:p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-gray-900">Platform Growth</p>
                <span className="text-xs text-green-600 font-medium">+24% this month</span>
              </div>
              <div className="flex items-end gap-2 h-20 sm:h-24">
                {[40, 55, 35, 70, 50, 80, 65, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
