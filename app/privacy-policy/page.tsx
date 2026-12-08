'use client';

import Link from 'next/link';

export default function PrivacyPolicy() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-600 text-lg mb-8">Last updated: December 2026</p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-700 mb-4">
              Phraum IT Consulting LLP ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, and interact with our applications.
            </p>
            <p className="text-gray-700">
              Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our services. Your use of our services means you accept all the terms and conditions outlined in this policy.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">2.1 Information You Provide Directly</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>Contact information (name, email, phone number, company name)</li>
              <li>Account registration information</li>
              <li>Communication preferences</li>
              <li>Demo or trial request information</li>
              <li>Payment and billing information</li>
              <li>Support and customer service inquiries</li>
              <li>Feedback and survey responses</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-3 mt-6">2.2 Information Collected Automatically</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Device information (IP address, browser type, operating system)</li>
              <li>Usage data (pages visited, time spent, links clicked)</li>
              <li>Cookies and similar tracking technologies</li>
              <li>Analytics data</li>
              <li>Location information (if permitted)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We use the information we collect for the following purposes:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Providing, maintaining, and improving our services</li>
              <li>Processing transactions and sending related information</li>
              <li>Sending marketing communications and promotional materials (with consent)</li>
              <li>Responding to inquiries and providing customer support</li>
              <li>Personalizing and improving your user experience</li>
              <li>Analyzing usage patterns and service performance</li>
              <li>Detecting, preventing, and addressing fraud and security issues</li>
              <li>Complying with legal obligations and enforcing agreements</li>
              <li>Conducting research and analytics</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Security</h2>
            <p className="text-gray-700 mb-4">
              We implement comprehensive security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. These measures include:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>SSL/TLS encryption for data in transit</li>
              <li>Secure authentication mechanisms</li>
              <li>Access controls and role-based permissions</li>
              <li>Regular security audits and penetration testing</li>
              <li>Secure data storage and backup procedures</li>
              <li>Employee training on data protection</li>
              <li>Incident response procedures</li>
            </ul>
            <p className="text-gray-700">
              However, no method of transmission over the Internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Sharing and Disclosure</h2>
            <p className="text-gray-700 mb-4">
              We do not sell, trade, or rent your personal information to third parties. However, we may share your information in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>With service providers who assist us in operating our website and conducting our business</li>
              <li>With business partners for joint services (with your consent)</li>
              <li>When required by law or to protect our legal rights</li>
              <li>In connection with a merger, acquisition, or asset sale</li>
              <li>With your explicit consent for specific purposes</li>
              <li>To prevent fraud, security issues, or technical problems</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Data Retention</h2>
            <p className="text-gray-700">
              We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this Privacy Policy. The retention period may vary depending on:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>The type of information and how we use it</li>
              <li>Legal and regulatory requirements</li>
              <li>Your account status and activity</li>
              <li>Your preferences regarding data retention</li>
            </ul>
            <p className="text-gray-700 mt-4">
              You can request deletion of your data at any time, subject to legal and contractual obligations.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Your Privacy Rights</h2>
            <p className="text-gray-700 mb-4">Depending on your location, you may have the following rights:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Right to access your personal information</li>
              <li>Right to correct inaccurate or incomplete data</li>
              <li>Right to request deletion of your data</li>
              <li>Right to restrict processing of your information</li>
              <li>Right to data portability</li>
              <li>Right to withdraw consent at any time</li>
              <li>Right to object to processing</li>
              <li>Right to lodge a complaint with a supervisory authority</li>
            </ul>
            <p className="text-gray-700 mt-4">
              To exercise any of these rights, please contact us using the information provided in the Contact section below.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Cookies and Tracking Technologies</h2>
            <p className="text-gray-700 mb-4">
              We use cookies and similar tracking technologies to enhance your experience on our website. This includes:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
              <li>Session cookies (temporary, deleted when you close your browser)</li>
              <li>Persistent cookies (remain on your device)</li>
              <li>Analytics cookies (track usage patterns)</li>
              <li>Marketing cookies (for targeted advertising)</li>
            </ul>
            <p className="text-gray-700">
              You can control cookie settings through your browser preferences. However, disabling cookies may affect the functionality of our website.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Third-Party Links</h2>
            <p className="text-gray-700">
              Our website may contain links to third-party websites and services. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party services before providing your information.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Children's Privacy</h2>
            <p className="text-gray-700">
              Our services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that a child under 13 has provided us with personal information, we will take steps to delete such information and terminate the child's account.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. International Data Transfers</h2>
            <p className="text-gray-700">
              Your information may be transferred to, stored in, and processed in countries other than your country of residence. These countries may have data protection laws that differ from your home country. By using our services, you consent to the transfer of your information to countries outside your country of residence.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Business Transactions</h2>
            <p className="text-gray-700">
              If Phraum IT Consulting LLP is involved in a merger, acquisition, bankruptcy, or other business transaction, your information may be transferred as part of that transaction. We will provide notice before your information becomes subject to a different privacy policy.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Policy Updates</h2>
            <p className="text-gray-700">
              We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated policy on our website and updating the "Last updated" date at the top of this document.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have questions about this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <p className="font-semibold text-gray-900 mb-2">Phraum IT Consulting LLP</p>
              <p className="text-gray-700">Email: phraumitconsulting@gmail.com</p>
              <p className="text-gray-700">WhatsApp: +91 97000 60850 (WhatsApp only, no voice calls)</p>
              <p className="text-gray-700">Address: Hyderabad, India</p>
              <p className="text-gray-700 mt-4">Response time: We will respond to your inquiry within 30 days.</p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Compliance</h2>
            <p className="text-gray-700">
              Phraum IT Consulting LLP complies with applicable data protection laws, including:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Indian Information Technology Act, 2000</li>
              <li>Digital Personal Data Protection Act, 2023</li>
              <li>General Data Protection Regulation (GDPR) - where applicable</li>
              <li>California Consumer Privacy Act (CCPA) - where applicable</li>
            </ul>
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
