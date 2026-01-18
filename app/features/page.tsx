import Link from 'next/link';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Mart CRM
          </Link>
          <div className="flex gap-8 items-center">
            <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
            <Link href="/pricing" className="text-gray-600 hover:text-gray-900">Pricing</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900">About</Link>
            <Link href="/login" className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50">Sign In</Link>
            <Link href="/register" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900">Powerful Features</h1>
          <p className="text-xl text-gray-600">
            Everything you need to manage customer relationships and close more deals.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            {[
              {
                title: 'Lead Management',
                icon: '📊',
                description: 'Capture leads from multiple sources, automatically score them, and route to the right sales reps.',
                benefits: ['Auto-capture from web forms', 'Intelligent lead scoring', 'Lead assignment rules', 'Lead source tracking'],
              },
              {
                title: 'Sales Pipeline',
                icon: '💼',
                description: 'Visualize your entire sales pipeline with a customizable kanban board.',
                benefits: ['Drag-and-drop pipeline', 'Custom deal stages', 'Probability tracking', 'Pipeline forecasting'],
              },
              {
                title: 'Contact Management',
                icon: '👥',
                description: 'Keep all customer information in one place with complete contact profiles.',
                benefits: ['360° contact profiles', 'Company hierarchies', 'Relationship mapping', 'Duplicate detection'],
              },
              {
                title: 'Activity Timeline',
                icon: '📅',
                description: 'Track all interactions with your customers automatically.',
                benefits: ['Email tracking', 'Call logging', 'Meeting notes', 'Activity reminders'],
              },
              {
                title: 'Analytics & Reporting',
                icon: '📈',
                description: 'Get actionable insights with powerful analytics and custom reports.',
                benefits: ['Sales dashboards', 'Custom reports', 'Forecasting', 'Performance metrics'],
              },
              {
                title: 'Integrations',
                icon: '🔗',
                description: 'Connect with your favorite tools and automate your workflow.',
                benefits: ['Email integration', 'Calendar sync', 'Slack integration', 'Zapier support'],
              },
            ].map((feature, idx) => (
              <div key={idx}>
                <div className="flex gap-4">
                  <div className="text-5xl">{feature.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, bidx) => (
                        <li key={bidx} className="flex gap-2 text-gray-600">
                          <span className="text-blue-600 font-bold">✓</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Access Anywhere</h2>
          <p className="text-lg text-gray-600 mb-8">
            Stay connected with our mobile apps for iOS and Android.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg">
              <div className="text-6xl mb-4">📱</div>
              <h3 className="text-2xl font-bold mb-4">Mobile App</h3>
              <p className="text-gray-600 mb-6">Full CRM functionality in your pocket</p>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Download Now
              </button>
            </div>
            <div className="bg-white p-8 rounded-lg">
              <div className="text-6xl mb-4">💻</div>
              <h3 className="text-2xl font-bold mb-4">Desktop App</h3>
              <p className="text-gray-600 mb-6">Powerful desktop application for power users</p>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Download Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Enterprise Security</h2>
          <p className="text-lg text-gray-600 mb-12">
            Your data security is our top priority.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Bank-Level Encryption', desc: '256-bit AES encryption for all data' },
              { title: 'SOC 2 Certified', desc: 'Compliant with SOC 2 Type II standards' },
              { title: 'GDPR Compliant', desc: 'Full GDPR compliance and data protection' },
            ].map((item, idx) => (
              <div key={idx} className="p-6 border border-gray-200 rounded-lg">
                <h3 className="text-xl font-bold mb-2">🔒 {item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to experience these features?</h2>
          <p className="text-xl mb-8">
            Start your free trial today. No credit card required.
          </p>
          <Link
            href="/register"
            className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 inline-block"
          >
            Start Free Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-lg font-bold mb-4">Mart CRM</h4>
            <p className="text-gray-400">The modern CRM platform for growing companies.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/features" className="hover:text-white">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Mart CRM. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
