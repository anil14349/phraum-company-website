'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Phraum</h1>
              <p className="text-xs text-gray-500">IT Consulting LLP</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <a href="#features" className="text-gray-700 hover:text-blue-600 transition">Features</a>
            <a href="#solutions" className="text-gray-700 hover:text-blue-600 transition">Solutions</a>
            <a href="#demo" className="text-gray-700 hover:text-blue-600 transition">Demo</a>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition">Contact</Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex gap-4">
            <a
              href="https://clinic-app-one-henna.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 text-blue-600 font-medium hover:text-blue-700 transition"
            >
              Login
            </a>
            <Link href="/contact" className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-3 border-t border-gray-200 pt-4">
            <a href="#features" className="block text-gray-700 hover:text-blue-600">Features</a>
            <a href="#solutions" className="block text-gray-700 hover:text-blue-600">Solutions</a>
            <a href="#demo" className="block text-gray-700 hover:text-blue-600">Demo</a>
            <Link href="/contact" className="block text-gray-700 hover:text-blue-600">Contact</Link>
            <div className="flex gap-2 pt-2">
              <a
                href="https://clinic-app-one-henna.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center px-4 py-2 text-blue-600 font-medium border border-blue-600 rounded-lg"
              >
                Login
              </a>
              <Link href="/contact" className="flex-1 text-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium">
                Get Started
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
