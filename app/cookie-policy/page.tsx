'use client';

import Link from 'next/link';

export default function CookiePolicy() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Phraum</h1>
                <p className="text-xs text-gray-500">IT Consulting LLP</p>
              </div>
            </Link>
            <Link href="/" className="text-blue-600 font-semibold hover:text-blue-700">
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Cookie Policy</h1>
          <p className="text-gray-600 text-lg mb-8">Last updated: December 2026</p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-700 mb-4">
              This Cookie Policy explains how Phraum IT Consulting LLP ("we," "us," "our," or "Company") uses cookies and similar tracking technologies when you visit our website or use our services. It should be read alongside our{' '}
              <Link href="/privacy-policy" className="text-blue-600 hover:text-blue-700">Privacy Policy</Link>.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. What Are Cookies</h2>
            <p className="text-gray-700">
              Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work, work more efficiently, and provide information to site owners.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Types of Cookies We Use</h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">3.1 Strictly Necessary Cookies</h3>
            <p className="text-gray-700 mb-4">
              Required for the website to function properly, such as maintaining session state and security. These cannot be disabled.
            </p>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">3.2 Performance &amp; Analytics Cookies</h3>
            <p className="text-gray-700 mb-4">
              Help us understand how visitors interact with our website by collecting anonymous usage information.
            </p>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">3.3 Functionality Cookies</h3>
            <p className="text-gray-700 mb-4">
              Remember choices you make (such as preferences) to provide a more personalized experience.
            </p>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">3.4 Targeting &amp; Marketing Cookies</h3>
            <p className="text-gray-700">
              Used to deliver content more relevant to you and your interests, and to measure the effectiveness of marketing campaigns.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Third-Party Cookies</h2>
            <p className="text-gray-700">
              Some cookies may be set by third-party services that appear on our pages, such as analytics providers and payment processors. We do not control these cookies, and you should check the relevant third party's cookie policy for more information.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Managing Cookies</h2>
            <p className="text-gray-700 mb-4">
              Most web browsers allow you to control cookies through their settings. You can typically:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>View what cookies are stored and delete them individually</li>
              <li>Block third-party cookies</li>
              <li>Block cookies from particular sites</li>
              <li>Block all cookies from being set</li>
              <li>Delete all cookies when you close your browser</li>
            </ul>
            <p className="text-gray-700 mt-4">
              Please note that disabling cookies may affect the functionality of this website and our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Changes to This Policy</h2>
            <p className="text-gray-700">
              We may update this Cookie Policy from time to time to reflect changes in technology, law, or our business practices. Any changes will be posted on this page with an updated "Last updated" date.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have questions about our use of cookies, please contact us at:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="font-semibold text-gray-900 mb-2">Phraum IT Consulting LLP</p>
              <p className="text-gray-700">Email: phraumitconsulting@gmail.com</p>
              <p className="text-gray-700">WhatsApp: +91 97000 60850 (WhatsApp only, no voice calls)</p>
              <p className="text-gray-700">Address: Hyderabad, India</p>
            </div>
          </section>

          <div className="mt-16 pt-8 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              © 2026 Phraum IT Consulting LLP. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
