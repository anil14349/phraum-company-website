'use client';

import Link from 'next/link';

export default function TermsOfService() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
          <p className="text-gray-600 text-lg mb-8">Last updated: December 2026</p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-700">
              By accessing and using this website and our services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Use License</h2>
            <p className="text-gray-700 mb-4">
              Permission is granted to temporarily download one copy of the materials (information or software) on Phraum IT Consulting LLP's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Modifying or copying the materials</li>
              <li>Using the materials for any commercial purpose or for any public display</li>
              <li>Attempting to decompile or reverse engineer any software contained on the website</li>
              <li>Removing any copyright or other proprietary notations from the materials</li>
              <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
              <li>Using the materials for any purpose unlawful or prohibited by these terms</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              The materials on Phraum IT Consulting LLP's website are provided on an 'as is' basis. Phraum IT Consulting LLP makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Limitations</h2>
            <p className="text-gray-700">
              In no event shall Phraum IT Consulting LLP or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Phraum IT Consulting LLP's website, even if Phraum IT Consulting LLP or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Accuracy of Materials</h2>
            <p className="text-gray-700">
              The materials appearing on Phraum IT Consulting LLP's website could include technical, typographical, or photographic errors. Phraum IT Consulting LLP does not warrant that any of the materials on the website are accurate, complete, or current. Phraum IT Consulting LLP may make changes to the materials contained on the website at any time without notice.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Links</h2>
            <p className="text-gray-700">
              Phraum IT Consulting LLP has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Phraum IT Consulting LLP of the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Modifications</h2>
            <p className="text-gray-700">
              Phraum IT Consulting LLP may revise these terms of service for the website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Governing Law</h2>
            <p className="text-gray-700">
              These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in Hyderabad.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. User Accounts</h2>
            <p className="text-gray-700 mb-4">
              If you create an account on our website or services, you are responsible for maintaining the confidentiality of your account information and password. You agree to accept responsibility for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. User Content</h2>
            <p className="text-gray-700 mb-4">
              Any content you submit, post, or display on or through the website is called "User Content." You retain all rights in your User Content. By submitting User Content to us, you grant us a worldwide, non-exclusive, royalty-free license to use, copy, reproduce, process, adapt, modify, publish, transmit, display, and distribute such content in any media or medium and for any purpose.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Prohibited Conduct</h2>
            <p className="text-gray-700 mb-4">
              You agree not to use the website or services to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Violate any applicable law or regulation</li>
              <li>Infringe any intellectual property rights</li>
              <li>Harass, threaten, or defame any person</li>
              <li>Upload or transmit viruses or malicious code</li>
              <li>Spam, phish, or attempt fraud</li>
              <li>Collect or track personal information without consent</li>
              <li>Interfere with or disrupt the services</li>
              <li>Impersonate any person or entity</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Payment Terms</h2>
            <p className="text-gray-700 mb-4">
              For any paid services, you agree to pay all charges and fees that you incur. We accept various payment methods and use industry-standard encryption to protect your payment information. All payments are non-refundable except as required by law.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Termination</h2>
            <p className="text-gray-700">
              We may terminate or suspend your account and access to the services at any time, for any reason or no reason, with or without notice. Upon termination, your right to use the services will immediately cease.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Indemnification</h2>
            <p className="text-gray-700">
              You agree to indemnify, defend, and hold harmless Phraum IT Consulting LLP, its officers, directors, employees, agents, and licensors from any claim, demand, loss, or liability, including attorney's fees, arising out of or relating to your use of the website or violation of these terms of service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Entire Agreement</h2>
            <p className="text-gray-700">
              These terms and conditions constitute the entire agreement between you and Phraum IT Consulting LLP regarding the use of the website and supersede all prior negotiations, understandings, and agreements, whether written or oral.
            </p>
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
