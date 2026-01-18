import Link from 'next/link';

const integrations = [
  { name: 'Gmail', icon: '📧', category: 'Email' },
  { name: 'Google Calendar', icon: '📅', category: 'Calendar' },
  { name: 'Slack', icon: '💬', category: 'Communication' },
  { name: 'Zapier', icon: '⚡', category: 'Automation' },
  { name: 'Hubspot', icon: '🔗', category: 'CRM' },
  { name: 'Salesforce', icon: '🌐', category: 'CRM' },
  { name: 'Microsoft Teams', icon: '👥', category: 'Communication' },
  { name: 'Stripe', icon: '💳', category: 'Payments' },
  { name: 'AWS', icon: '☁️', category: 'Cloud' },
];

export default function IntegrationsPage() {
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
            <Link href="/features" className="text-gray-600 hover:text-gray-900">Features</Link>
            <Link href="/pricing" className="text-gray-600 hover:text-gray-900">Pricing</Link>
            <Link href="/login" className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50">Sign In</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900">Integrations</h1>
          <p className="text-xl text-gray-600">
            Connect Mart CRM with your favorite tools to supercharge your workflow.
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-8 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Search integrations..."
            className="w-full px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </section>

      {/* Integrations Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {integrations.map((integration) => (
              <div key={integration.name} className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition">
                <div className="text-5xl mb-4">{integration.icon}</div>
                <h3 className="text-xl font-bold mb-2">{integration.name}</h3>
                <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  {integration.category}
                </span>
                <p className="text-gray-600 mb-6">
                  Connect your {integration.name} account to Mart CRM.
                </p>
                <button className="px-6 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 font-semibold">
                  Connect
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Documentation */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Build Custom Integrations</h2>
          <p className="text-lg text-gray-600 mb-8">
            Use our comprehensive API to build custom integrations tailored to your business needs.
          </p>
          <Link
            href="/docs"
            className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 inline-block"
          >
            View API Documentation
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
