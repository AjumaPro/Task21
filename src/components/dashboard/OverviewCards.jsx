import { TrendingUp } from 'lucide-react'

const OverviewCards = () => {
  const cards = [
    {
      title: 'Total Projects',
      value: '24',
      status: '5▲ Increased from last month',
      trend: 'up'
    },
    {
      title: 'Ended Projects',
      value: '10',
      status: '6▲ Increased from last month',
      trend: 'up'
    },
    {
      title: 'Running Projects',
      value: '12',
      status: '2▲ Increased from last month',
      trend: 'up'
    },
    {
      title: 'Pending Project',
      value: '2',
      status: 'On Discuss',
      trend: null
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">{card.title}</h3>
            <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center">
              <TrendingUp className="text-primary-600" size={16} />
            </div>
          </div>
          <div className="mb-2">
            <span className="text-3xl font-bold text-gray-800">{card.value}</span>
          </div>
          {card.trend ? (
            <div className="inline-flex items-center gap-1 bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded">
              {card.status}
            </div>
          ) : (
            <div className="text-xs text-gray-500">{card.status}</div>
          )}
        </div>
      ))}
    </div>
  )
}

export default OverviewCards

