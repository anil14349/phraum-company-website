'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <div>
                <h3 className="font-bold text-white">Phraum</h3>
                <p className="text-xs">IT Consulting LLP</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Building innovative software solutions for healthcare, advertising, and education sectors.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-white mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#solutions" className="hover:text-blue-400 transition">Healthcare Software</a></li>
              <li><a href="#solutions" className="hover:text-blue-400 transition">AdsAndChats</a></li>
              <li><a href="#solutions" className="hover:text-blue-400 transition">Coaching App</a></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition">Custom Development</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-blue-400 transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy-policy" className="hover:text-blue-400 transition">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-blue-400 transition">Terms of Service</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-blue-400 transition">Cookie Policy</Link></li>
              <li><Link href="/compliance" className="hover:text-blue-400 transition">Compliance</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2024 Phraum IT Consulting LLP. All rights reserved.
            </p>
            <a href="mailto:phraumitconsulting@gmail.com" className="text-gray-400 hover:text-blue-400 transition text-sm">
              phraumitconsulting@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
