import Link from 'next/link';

const blogPosts = [
  {
    id: 1,
    title: '5 Sales Pipeline Best Practices',
    excerpt: 'Learn how to optimize your sales pipeline and improve conversion rates.',
    date: 'January 15, 2026',
    author: 'Sarah Johnson',
    category: 'Sales Tips',
  },
  {
    id: 2,
    title: 'How to Build a High-Performing Sales Team',
    excerpt: 'Strategies and tactics for recruiting and retaining top sales talent.',
    date: 'January 12, 2026',
    author: 'Michael Chen',
    category: 'Leadership',
  },
  {
    id: 3,
    title: 'The Future of CRM: AI and Automation',
    excerpt: 'Exploring how AI is transforming customer relationship management.',
    date: 'January 10, 2026',
    author: 'Emily Rodriguez',
    category: 'Technology',
  },
  {
    id: 4,
    title: 'Lead Scoring 101: A Complete Guide',
    excerpt: 'Master the art of identifying and prioritizing your best prospects.',
    date: 'January 8, 2026',
    author: 'Sarah Johnson',
    category: 'Lead Generation',
  },
  {
    id: 5,
    title: 'Remote Sales Teams: Best Practices',
    excerpt: 'How to manage and motivate a distributed sales organization.',
    date: 'January 5, 2026',
    author: 'Michael Chen',
    category: 'Remote Work',
  },
  {
    id: 6,
    title: 'CRM Integration Strategies',
    excerpt: 'Connect your CRM with your favorite business tools.',
    date: 'January 1, 2026',
    author: 'Emily Rodriguez',
    category: 'Integration',
  },
];

export default function BlogPage() {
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
          <h1 className="text-5xl font-bold mb-6 text-gray-900">Blog</h1>
          <p className="text-xl text-gray-600">
            Tips, insights, and best practices for modern sales teams.
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                      {post.category}
                    </span>
                    <h2 className="text-2xl font-bold mb-2 hover:text-blue-600">
                      <Link href={`/blog/${post.id}`}>{post.title}</Link>
                    </h2>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-500">
                    <p><strong>{post.author}</strong> • {post.date}</p>
                  </div>
                  <Link href={`/blog/${post.id}`} className="text-blue-600 font-semibold hover:underline">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-gray-600 mb-8">
            Get the latest insights and tips delivered to your inbox.
          </p>
          <form className="flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              Subscribe
            </button>
          </form>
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
