'use client';

import Link from 'next/link';

export default function Compliance() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Compliance</h1>
          <p className="text-gray-600 text-lg mb-8">Last updated: December 2026</p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Our Commitment</h2>
            <p className="text-gray-700">
              Phraum IT Consulting LLP is committed to operating in accordance with applicable laws, regulations, and industry standards across the jurisdictions where we provide services. This page summarizes the legal and regulatory frameworks that guide how we handle data, process payments, and deliver our software products.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Data Protection Compliance</h2>
            <p className="text-gray-700 mb-4">We align our data handling practices with:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Indian Information Technology Act, 2000 and its associated rules</li>
              <li>Digital Personal Data Protection Act, 2023 (India)</li>
              <li>General Data Protection Regulation (GDPR) — for users in the EU/EEA</li>
              <li>California Consumer Privacy Act (CCPA) — where applicable</li>
            </ul>
            <p className="text-gray-700 mt-4">
              See our full <Link href="/privacy-policy" className="text-blue-600 hover:text-blue-700">Privacy Policy</Link> for details on data collection, use, and your rights.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Payment Security</h2>
            <p className="text-gray-700">
              Where our services involve payment processing, we work with licensed, PCI-DSS compliant payment gateway partners. We do not store full card details on our own servers; sensitive payment data is handled directly by our payment processing partners under their respective security and compliance programs.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Industry-Specific Compliance</h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">4.1 Healthcare Software</h3>
            <p className="text-gray-700 mb-4">
              Our healthcare automation platform is designed to support clinics in safeguarding patient data, with tenant-level data isolation and access controls appropriate to healthcare information.
            </p>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">4.2 Messaging &amp; Communications</h3>
            <p className="text-gray-700">
              Our WhatsApp-integrated products operate within the policies and commerce guidelines set by WhatsApp/Meta for business messaging, including opt-in and template approval requirements.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Security Practices</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>SSL/TLS encryption for data in transit</li>
              <li>Role-based access controls</li>
              <li>Tenant data isolation across all multi-tenant products</li>
              <li>Regular review of access and security configurations</li>
              <li>Incident response procedures for security events</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Corporate Information</h2>
            <p className="text-gray-700">
              Phraum IT Consulting LLP is a Limited Liability Partnership registered in India, operating from Hyderabad, India, and serving clients globally.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Questions</h2>
            <p className="text-gray-700 mb-4">
              For compliance-related questions, including requests from payment partners, auditors, or regulators, please contact us at:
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
