import Link from 'next/link';

const customers = [
  { name: 'TechCorp', logo: '🏢', industry: 'Technology' },
  { name: 'SalesForce Plus', logo: '📊', industry: 'Sales' },
  { name: 'StartupXYZ', logo: '🚀', industry: 'Startup' },
  { name: 'Enterprise Co', logo: '🏭', industry: 'Enterprise' },
  { name: 'Growth Labs', logo: '📈', industry: 'Consulting' },
  { name: 'Digital Pro', logo: '💻', industry: 'Digital Agency' },
];

export default function CustomersPage() {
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
            <Link href="/login" className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50">Sign In</Link>
            <Link href="/register" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900">Trusted by Leading Teams</h1>
          <p className="text-xl text-gray-600">
            Join thousands of companies using Mart CRM to accelerate their growth.
          </p>
        </div>
      </section>

      {/* Customers Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {customers.map((customer) => (
              <div key={customer.name} className="bg-gray-50 rounded-lg p-8 text-center">
                <div className="text-6xl mb-4">{customer.logo}</div>
                <h3 className="text-xl font-bold mb-2">{customer.name}</h3>
                <p className="text-gray-600">{customer.industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Why Teams Choose Mart CRM</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">5000+</div>
              <p className="text-gray-600">Active Companies</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50000+</div>
              <p className="text-gray-600">Active Users</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">$5B+</div>
              <p className="text-gray-600">Deals Closed</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
              <p className="text-gray-600">Uptime SLA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Customer Testimonials</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: 'Mart CRM transformed how our sales team operates. We increased our close rate by 35%.',
                author: 'John Smith',
                title: 'VP of Sales, TechCorp',
              },
              {
                quote: 'The best CRM platform we\'ve used. Customer support is exceptional.',
                author: 'Sarah Lee',
                title: 'CEO, StartupXYZ',
              },
              {
                quote: 'Intuitive, powerful, and affordable. Mart CRM is a game-changer for our business.',
                author: 'Michael Brown',
                title: 'Founder, Growth Labs',
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-lg">
                <p className="text-gray-600 mb-4">"{testimonial.quote}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-sm">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl mb-8">
            Start your free 14-day trial today. No credit card required.
          </p>
          <Link
            href="/register"
            className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 inline-block"
          >
            Get Started Now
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
