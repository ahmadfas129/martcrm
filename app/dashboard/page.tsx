'use client';

import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalContacts: 0,
    activeDeals: 0,
    revenue: 0,
    conversionRate: 0,
  });

  useEffect(() => {
    // Simulate fetching dashboard stats
    const mockStats = {
      totalContacts: 142,
      activeDeals: 23,
      revenue: 125000,
      conversionRate: 18.5,
    };
    setStats(mockStats);
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Contacts</p>
              <p className="text-3xl font-bold mt-2">{stats.totalContacts}</p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Deals</p>
              <p className="text-3xl font-bold mt-2">{stats.activeDeals}</p>
            </div>
            <div className="text-4xl">💼</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Revenue (This Month)</p>
              <p className="text-3xl font-bold mt-2">${(stats.revenue / 1000).toFixed(1)}K</p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Conversion Rate</p>
              <p className="text-3xl font-bold mt-2">{stats.conversionRate}%</p>
            </div>
            <div className="text-4xl">📈</div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'New contact added', contact: 'John Smith', time: '2 hours ago' },
              { action: 'Deal closed', contact: 'Acme Corporation', time: '5 hours ago' },
              { action: 'Email sent', contact: 'Sarah Johnson', time: '1 day ago' },
            ].map((item, idx) => (
              <div key={idx} className="border-b border-gray-200 pb-4 flex justify-between items-center">
                <div>
                  <p className="font-semibold">{item.action}</p>
                  <p className="text-sm text-gray-600">{item.contact}</p>
                </div>
                <p className="text-sm text-gray-500">{item.time}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
              Add Contact
            </button>
            <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 font-semibold">
              Create Deal
            </button>
            <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 font-semibold">
              Send Campaign
            </button>
            <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 font-semibold">
              Schedule Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
