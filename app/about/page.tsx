import Link from 'next/link';

export default function AboutPage() {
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
            <Link href="/register" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900">About Mart CRM</h1>
          <p className="text-xl text-gray-600">
            We're building the future of customer relationship management.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
          <p className="text-lg text-gray-600 mb-6">
            Mart CRM was founded with a simple mission: to democratize access to enterprise-grade CRM software. 
            We believe that every business, regardless of size, deserves powerful tools to manage customer relationships, 
            track sales, and drive growth.
          </p>
          <p className="text-lg text-gray-600">
            Our platform is built by sales professionals, for sales professionals. We understand the challenges 
            that sales teams face every day, and we're committed to solving them with intuitive, powerful software 
            that your team will actually want to use.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">🎯 Focus</h3>
              <p className="text-gray-600">
                We stay laser-focused on what matters most: helping our customers close more deals and build better 
                relationships with their customers.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">💡 Innovation</h3>
              <p className="text-gray-600">
                We're constantly innovating and improving our platform based on feedback from our customers. 
                We believe in moving fast and iterating.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">🤝 Community</h3>
              <p className="text-gray-600">
                Our customers are at the heart of everything we do. We build a community of users who support 
                each other and drive continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Built by Experts</h2>
          <p className="text-lg text-gray-600 mb-12">
            Our team combines decades of experience in sales, technology, and customer success. 
            We're passionate about building products that make a real difference.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'CEO & Co-founder', desc: 'Former VP of Sales at HubSpot' },
              { name: 'Michael Chen', role: 'CTO & Co-founder', desc: '15+ years in enterprise software' },
              { name: 'Emily Rodriguez', role: 'VP of Product', desc: 'Product leader at Salesforce' },
            ].map((member, idx) => (
              <div key={idx} className="p-6 border border-gray-200 rounded-lg">
                <div className="w-16 h-16 bg-blue-200 rounded-full mx-auto mb-4"></div>
                <h4 className="font-bold text-lg mb-1">{member.name}</h4>
                <p className="text-sm text-blue-600 font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-gray-600">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Mission</h2>
          <p className="text-xl mb-8">
            Help us revolutionize how teams manage customer relationships.
          </p>
          <Link
            href="/register"
            className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 inline-block"
          >
            Start Your Free Trial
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
