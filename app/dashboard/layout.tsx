'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    // Optionally fetch user data
    fetch('/api/users/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.email) {
          setUserEmail(data.email);
        }
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-gray-900 text-white p-6">
        <Link href="/dashboard" className="text-2xl font-bold mb-8 block">
          Mart CRM
        </Link>

        <nav className="space-y-4">
          <Link href="/dashboard" className="block px-4 py-2 rounded hover:bg-gray-800">
            📊 Dashboard
          </Link>
          <Link href="/dashboard/contacts" className="block px-4 py-2 rounded hover:bg-gray-800">
            👥 Contacts
          </Link>
          <Link href="/dashboard/deals" className="block px-4 py-2 rounded hover:bg-gray-800">
            💼 Deals
          </Link>
          <Link href="/dashboard/campaigns" className="block px-4 py-2 rounded hover:bg-gray-800">
            📧 Campaigns
          </Link>
          <Link href="/dashboard/analytics" className="block px-4 py-2 rounded hover:bg-gray-800">
            📈 Analytics
          </Link>
          <Link href="/dashboard/settings" className="block px-4 py-2 rounded hover:bg-gray-800">
            ⚙️ Settings
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="border-t border-gray-700 pt-4 mb-4">
            <p className="text-sm text-gray-400 mb-2">Logged in as</p>
            <p className="text-sm font-semibold truncate">{userEmail || 'User'}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 bg-red-600 rounded hover:bg-red-700 text-sm font-semibold"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        {children}
      </div>
    </div>
  );
}
