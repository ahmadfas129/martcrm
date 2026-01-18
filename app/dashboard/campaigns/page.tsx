'use client';

export default function CampaignsPage() {
  const campaigns = [
    { id: 1, name: 'Q1 Email Campaign', status: 'Active', sent: 1200, opened: 480 },
    { id: 2, name: 'Spring Promo', status: 'Scheduled', sent: 0, opened: 0 },
    { id: 3, name: 'New Year Welcome', status: 'Completed', sent: 800, opened: 312 },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Campaigns</h1>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
          Create Campaign
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Sent</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Opened</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Open Rate</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {campaigns.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{campaign.name}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    campaign.status === 'Active' ? 'bg-green-100 text-green-700' :
                    campaign.status === 'Scheduled' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {campaign.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{campaign.sent}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{campaign.opened}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {campaign.sent > 0 ? ((campaign.opened / campaign.sent) * 100).toFixed(1) : 0}%
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold">View</button>
                  <button className="text-red-600 hover:text-red-700 text-sm font-semibold">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
