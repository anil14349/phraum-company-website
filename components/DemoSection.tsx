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

            <Link href="/contact" className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
              Explore All Demos
            </Link>
          </div>

          {/* Right side - Screenshot */}
          <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
            <div className="aspect-square bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-7xl mb-4">🎯</div>
                <p className="text-xl font-semibold">Multi-Product Platform</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
