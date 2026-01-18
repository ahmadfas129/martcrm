import Link from 'next/link';

export default function PrivacyPage() {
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
            <Link href="/login" className="px-4 py-2 text-blue-600 border border-blue-600 rounded hover:bg-blue-50">Sign In</Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-12">Privacy Policy</h1>

          <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
            <div>
              <h2 className="text-3xl font-bold mb-4">1. Introduction</h2>
              <p>
                At Mart CRM, we are committed to protecting your privacy. This Privacy Policy explains how we collect, 
                use, disclose, and safeguard your information when you visit our website and use our services.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">2. Information We Collect</h2>
              <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Personal Data:</strong> Name, email address, phone number, company name, and other contact information.</li>
                <li><strong>Usage Data:</strong> Information about how you interact with our Site and Services, including IP address and browser type.</li>
                <li><strong>Cookies:</strong> We use cookies and similar tracking technologies to track activity on our Site.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">3. Use of Your Information</h2>
              <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Email you regarding updates to your account</li>
                <li>Fulfill and manage purchases, orders, payments, and other transactions related to the Site</li>
                <li>Generate a personal profile about you so that future visits to the Site are personalized</li>
                <li>Monitor and analyze usage and trends to improve your experience with the Site</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">4. Disclosure of Your Information</h2>
              <p>
                We may share information we have collected about you in certain situations:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>By Law or to Protect Rights:</strong> If we believe the release of information is necessary to comply with the law.</li>
                <li><strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">5. Security of Your Information</h2>
              <p>
                We use administrative, technical, and physical security measures to protect your personal information. However, 
                no method of transmission over the Internet or method of electronic storage is 100% secure.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">6. Contact Us</h2>
              <p>
                If you have questions or comments about this Privacy Policy, please contact us at:
              </p>
              <p className="ml-4">
                Email: privacy@martcrm.com<br/>
                Address: San Francisco, CA, USA
              </p>
            </div>
          </div>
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
