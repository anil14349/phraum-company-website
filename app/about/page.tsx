'use client';

import Link from 'next/link';

export default function About() {
  const values = [
    {
      title: 'Innovation',
      description: 'We continuously innovate to deliver cutting-edge solutions that solve real business problems.',
    },
    {
      title: 'Quality',
      description: 'We maintain the highest standards of code quality, security, and user experience.',
    },
    {
      title: 'Reliability',
      description: 'Our systems are built for 99.9% uptime, with redundancy and failover mechanisms.',
    },
    {
      title: 'Support',
      description: 'We provide dedicated support and guidance to ensure your success.',
    },
  ];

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

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">About Phraum</h1>
          <p className="text-xl text-gray-700 mb-8">
            Building innovative software solutions that transform healthcare, advertising, and education sectors.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <p className="text-lg text-gray-700 mb-4">
            Phraum IT Consulting LLP was founded with a vision to solve critical operational challenges across multiple industries using intelligent, technology-driven solutions. What started as a healthcare software initiative has evolved into a comprehensive platform serving diverse sectors.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            We recognized that businesses across healthcare, advertising, and education were struggling with inefficient processes, poor customer engagement, and lack of data insights. Our team came together to build solutions that not only address these pain points but also enable businesses to scale effortlessly.
          </p>
          <p className="text-lg text-gray-700">
            Today, Phraum powers hundreds of organizations, enabling millions of interactions daily. We're proud of our journey, but we're even more excited about what's ahead.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
            <p className="text-lg text-gray-700">
              To empower organizations across healthcare, advertising, and education with intelligent software solutions that streamline operations, enhance customer experiences, and drive sustainable growth.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-700">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Products</h2>
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Healthcare Software</h3>
              <p className="text-gray-700 mb-4">
                A comprehensive WhatsApp-integrated clinic automation platform enabling patients to book, reschedule, and manage appointments seamlessly. Features include intelligent reminders, multi-clinic support, and real-time analytics dashboards.
              </p>
              <p className="text-gray-600">Used by hundreds of clinics across India to reduce no-shows by 60% and improve patient satisfaction.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">AdsAndChats</h3>
              <p className="text-gray-700 mb-4">
                A powerful advertising and messaging platform that helps businesses reach their target audience through targeted campaigns and unified messaging. Track performance with advanced analytics.
              </p>
              <p className="text-gray-600">Manage conversations, track campaign ROI, and engage customers in one unified platform.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Coaching App</h3>
              <p className="text-gray-700 mb-4">
                A comprehensive educational coaching platform for delivering training, managing courses, tracking learner progress, and issuing certifications.
              </p>
              <p className="text-gray-600">Perfect for skill development, corporate training, and online education institutions.</p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Phraum?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">✓</span>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Industry Expertise</h4>
                <p className="text-gray-700">Deep domain knowledge in healthcare, advertising, and education sectors.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">✓</span>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Proven Track Record</h4>
                <p className="text-gray-700">Trusted by hundreds of organizations serving millions of users.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">✓</span>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Security First</h4>
                <p className="text-gray-700">Bank-grade security, compliance, and data protection measures.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">✓</span>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">24/7 Support</h4>
                <p className="text-gray-700">Dedicated support team ready to help you succeed.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h2>
          <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
            <p className="text-gray-700 mb-6">
              Have questions about Phraum? Want to learn more about our solutions? Get in touch with our team.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
                <p className="text-blue-600"><a href="mailto:phraumitconsulting@gmail.com">phraumitconsulting@gmail.com</a></p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">WhatsApp</h4>
                <p className="text-blue-600"><a href="https://wa.me/919700060850" target="_blank" rel="noopener noreferrer">+91 97000 60850</a></p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
                <p className="text-gray-700">Hyderabad, India</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
