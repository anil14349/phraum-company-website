'use client';

import Link from 'next/link';

export default function SolutionsSection() {
  const solutions = [
    {
      title: 'Healthcare Software',
      description: 'WhatsApp-integrated clinic automation platform. Enable patients to book, reschedule, and cancel appointments seamlessly. Includes appointment reminders, multi-clinic support, and comprehensive analytics dashboards.',
      icon: '🏥',
      features: ['WhatsApp Automation', 'Smart Scheduling', 'Multi-Clinic Management', 'Real-time Analytics'],
    },
    {
      title: 'AdsAndChats',
      description: 'Powerful advertising and messaging platform. Reach your audience through targeted campaigns, manage conversations in one place, and track campaign performance with advanced analytics.',
      icon: '📢',
      features: ['Ad Campaign Management', 'Unified Messaging', 'Audience Targeting', 'Performance Analytics'],
    },
    {
      title: 'Coaching App',
      description: 'Comprehensive coaching and educational platform. Deliver training, manage courses, track progress, and engage learners. Perfect for skill development, corporate training, and online education.',
      icon: '📚',
      features: ['Course Management', 'Progress Tracking', 'Live Sessions', 'Certification Support'],
    },
  ];

  return (
    <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Product Portfolio
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Innovative solutions across healthcare, advertising, and education sectors
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300 border border-gray-200"
            >
              <div className="text-5xl mb-4">{solution.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{solution.title}</h3>
              <p className="text-gray-600 mb-6">{solution.description}</p>
              <div className="space-y-2 mb-6">
                {solution.features.map((feature, idx) => (
                  <div key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="text-blue-600 font-semibold hover:text-blue-700 transition">
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
