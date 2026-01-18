'use client';

import Link from 'next/link';
import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    price: 29,
    description: 'Perfect for small teams getting started',
    features: [
      'Up to 500 contacts',
      'Basic deal tracking',
      'Email integration',
      'Mobile app',
      'Community support',
    ],
    cta: 'Start Free Trial',
    highlight: false,
  },
  {
    name: 'Professional',
    price: 79,
    description: 'For growing sales teams',
    features: [
      'Unlimited contacts',
      'Advanced pipeline management',
      'Email integration',
      'Phone integration',
      'Mobile app',
      'API access',
      'Priority support',
      'Advanced reporting',
    ],
    cta: 'Start Free Trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 199,
    description: 'For large organizations',
    features: [
      'Unlimited contacts',
      'Custom workflows',
      'Full integrations',
      'Dedicated account manager',
      'Custom reporting',
      'Advanced security',
      'SLA guarantee',
      '24/7 phone support',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
];

export default function PricingPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async (planName: string) => {
    setLoading(planName);
    setError(null);

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planName.toLowerCase() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      if (data.sessionId) {
        // Redirect to Stripe checkout using the session ID
        window.location.href = `https://checkout.stripe.com/pay/${data.sessionId}`;
      } else if (data.url) {
        // Alternative: use the checkout URL directly
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL provided');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
      console.error('Checkout error:', err);
    } finally {
      setLoading(null);
    }
  };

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
            <Link href="/register" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-600 mb-4">
            Choose the perfect plan for your business. Always flexible, always fair.
          </p>
          <div className="flex gap-4 justify-center mt-8">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Monthly
            </button>
            <button className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
              Annual (Save 20%)
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-center">
              {error}
            </div>
          )}
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl border-2 p-8 transition ${
                  plan.highlight
                    ? 'border-blue-600 bg-gradient-to-br from-blue-50 to-white shadow-xl scale-105'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                {plan.highlight && (
                  <div className="mb-4 inline-block bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>

                <button
                  onClick={() => handleCheckout(plan.name)}
                  disabled={loading === plan.name}
                  className={`w-full py-3 rounded-lg font-semibold mb-8 transition ${
                    plan.highlight
                      ? 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400'
                      : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 disabled:opacity-50'
                  } ${loading === plan.name ? 'opacity-50 cursor-wait' : ''}`}
                >
                  {loading === plan.name ? 'Processing...' : plan.cta}
                </button>

                <div className="space-y-4">
                  <p className="text-sm font-semibold text-gray-900 mb-4">What's Included:</p>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>

          <div className="space-y-8">
            {[
              {
                q: 'Can I change my plan anytime?',
                a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.',
              },
              {
                q: 'Do you offer a free trial?',
                a: 'Absolutely. All plans come with a 14-day free trial. No credit card required.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, debit cards, and ACH transfers through our Stripe integration.',
              },
              {
                q: 'Is there a setup fee?',
                a: 'No setup fees, no hidden charges. You only pay for the plan you choose.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-2">{item.q}</h3>
                <p className="text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to transform your sales process?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of companies using Mart CRM to close more deals.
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
              <li><Link href="/" className="hover:text-white">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/" className="hover:text-white">Integrations</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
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
