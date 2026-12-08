'use client';

import Link from 'next/link';

export default function DemoSection() {
  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Demo info */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Try Our Solutions Today
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Experience our products firsthand with fully functional demo environments. No credit card required, no lengthy setup. Just log in and explore.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Multiple Demo Environments</h4>
                  <p className="text-gray-600">Healthcare, Advertising, and Coaching platforms</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Sample Data Included</h4>
                  <p className="text-gray-600">Pre-populated with realistic use case data</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Full Feature Access</h4>
                  <p className="text-gray-600">Explore all core features and workflows</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200 mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Demo Access</h4>
              <div className="space-y-3 text-sm text-gray-700">
                <div>
                  <p className="font-semibold mb-1">Healthcare Platform Demo:</p>
                  <p><strong>Email:</strong> admin@sunrise-demo.clinic</p>
                  <p><strong>Password:</strong> DemoPass@123</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Other Products:</p>
                  <p className="text-gray-600">Contact our team for access</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://clinic-app-one-henna.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-center px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Try Healthcare Demo
              </a>
              <Link
                href="/contact"
                className="inline-block text-center px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Request Other Demos
              </Link>
            </div>
          </div>

          {/* Right side - Demo visual mockup */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg overflow-hidden shadow-lg p-6 sm:p-8">
            <div className="bg-white rounded-lg p-4 max-w-xs mx-auto shadow-xl">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold">S</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Sunrise Clinic</p>
                  <p className="text-xs text-green-600">● Online</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="bg-gray-100 rounded-lg rounded-tl-none px-3 py-2 text-xs text-gray-700 max-w-[85%]">
                  Hi! I&apos;d like to book an appointment.
                </div>
                <div className="bg-blue-600 rounded-lg rounded-tr-none px-3 py-2 text-xs text-white max-w-[85%] ml-auto">
                  Sure! We have a slot tomorrow at 10 AM. Shall I confirm? ✅
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="bg-white/10 rounded-lg p-3 text-center">
                <p className="text-xl">🏥</p>
                <p className="text-[10px] text-gray-300 mt-1">Healthcare</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3 text-center">
                <p className="text-xl">📢</p>
                <p className="text-[10px] text-gray-300 mt-1">AdsAndChats</p>
              </div>
              <div className="bg-white/10 rounded-lg p-3 text-center">
                <p className="text-xl">📚</p>
                <p className="text-[10px] text-gray-300 mt-1">Coaching</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
