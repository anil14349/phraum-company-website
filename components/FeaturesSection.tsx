'use client';

import { Code2, Zap, Users, TrendingUp, Shield, Rocket } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Code2,
      title: 'Custom Development',
      description: 'Build scalable applications tailored to your specific business needs. From concept to deployment, we handle the entire lifecycle.',
    },
    {
      icon: Rocket,
      title: 'SaaS Solutions',
      description: 'Fully managed software-as-a-service platforms. Deploy, scale, and manage your applications with minimal overhead.',
    },
    {
      icon: Zap,
      title: 'API Integration',
      description: 'Seamless integration with third-party services and existing systems. Connect everything your business needs.',
    },
    {
      icon: Users,
      title: 'Multi-Tenant Architecture',
      description: 'Build platforms that serve multiple customers from a single codebase. Secure, scalable, and cost-effective.',
    },
    {
      icon: TrendingUp,
      title: 'Real-Time Analytics',
      description: 'Comprehensive dashboards and insights. Track metrics that matter and make data-driven decisions.',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security, compliance, and data protection. Your users\' data is safe with us.',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What We Build
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive software development expertise across multiple domains
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition duration-300 border border-gray-200 hover:border-blue-300"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-blue-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
