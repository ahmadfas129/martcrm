import Link from 'next/link';

export default function StripeCancelPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="text-6xl mb-6">⚠️</div>
        <h1 className="text-4xl font-bold mb-4 text-gray-900">Payment Cancelled</h1>
        <p className="text-lg text-gray-600 mb-8">
          Your payment was cancelled. You haven't been charged.
        </p>
        
        <div className="bg-yellow-50 rounded-lg p-6 mb-8">
          <p className="text-sm text-gray-600">
            You can try again or choose a different plan at any time.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/pricing"
            className="block w-full px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
          >
            Return to Pricing
          </Link>
          <Link
            href="/"
            className="block w-full px-8 py-3 border-2 border-gray-300 text-gray-900 rounded-lg font-semibold hover:border-gray-400"
          >
            Back to Home
          </Link>
        </div>

        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <p className="text-sm font-semibold text-gray-900 mb-3">Questions about our plans?</p>
          <p className="text-sm text-gray-600 mb-4">
            Our team is here to help you choose the right plan for your business.
          </p>
          <Link href="/contact" className="text-blue-600 hover:underline font-semibold">
            Contact Sales
          </Link>
        </div>
      </div>
    </div>
  );
}
