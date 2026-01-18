'use client';

export default function DealsPage() {
  const deals = [
    { id: 1, name: 'Enterprise License', company: 'Acme Corp', value: '$50,000', stage: 'Negotiation' },
    { id: 2, name: 'Platform Integration', company: 'Tech Solutions', value: '$25,000', stage: 'Proposal' },
    { id: 3, name: 'Annual Subscription', company: 'Global Industries', value: '$15,000', stage: 'Qualification' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Deals</h1>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
          Create Deal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Qualification', 'Proposal', 'Negotiation', 'Closed Won'].map((stage) => (
          <div key={stage} className="bg-white rounded-lg shadow p-6">
            <h3 className="font-bold text-lg mb-4">{stage}</h3>
            <div className="space-y-4">
              {deals
                .filter((d) => d.stage === stage)
                .map((deal) => (
                  <div key={deal.id} className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <p className="font-semibold text-sm">{deal.name}</p>
                    <p className="text-xs text-gray-600">{deal.company}</p>
                    <p className="text-lg font-bold mt-2 text-blue-600">{deal.value}</p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
