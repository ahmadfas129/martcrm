'use client';

export default function AnalyticsPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-6">Revenue by Month</h2>
          <div className="space-y-4">
            {[
              { month: 'January', amount: '$45,000', width: '60%' },
              { month: 'February', amount: '$52,000', width: '70%' },
              { month: 'March', amount: '$48,000', width: '65%' },
            ].map((item) => (
              <div key={item.month}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold">{item.month}</span>
                  <span className="text-sm text-gray-600">{item.amount}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: item.width }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-6">Deal Conversion Rate</h2>
          <div className="space-y-4">
            {[
              { stage: 'Leads', count: 500 },
              { stage: 'Qualified', count: 250 },
              { stage: 'Proposed', count: 100 },
              { stage: 'Closed', count: 25 },
            ].map((item) => (
              <div key={item.stage} className="flex items-center justify-between">
                <span className="text-sm font-semibold">{item.stage}</span>
                <span className="text-sm text-gray-600">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-6">Top Performing Sales Reps</h2>
        <div className="space-y-4">
          {[
            { name: 'John Smith', deals: 12, revenue: '$125,000' },
            { name: 'Sarah Johnson', deals: 10, revenue: '$98,000' },
            { name: 'Mike Wilson', deals: 8, revenue: '$75,000' },
          ].map((rep) => (
            <div key={rep.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-semibold">{rep.name}</p>
                <p className="text-sm text-gray-600">{rep.deals} deals closed</p>
              </div>
              <p className="text-lg font-bold text-blue-600">{rep.revenue}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
