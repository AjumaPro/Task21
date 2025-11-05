import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, Tooltip, Legend, CartesianGrid } from 'recharts'
import { useApp } from '../../context/AppContext'

const AdvancedAnalytics = () => {
  const { issues } = useApp()

  // Issues by type
  const issuesByType = issues.reduce((acc, issue) => {
    acc[issue.type] = (acc[issue.type] || 0) + 1
    return acc
  }, {})

  const typeData = Object.entries(issuesByType).map(([type, count]) => ({
    type,
    count
  }))

  // Issues by priority
  const priorityData = [
    { priority: 'Critical', count: issues.filter(i => i.priority === 'Critical').length },
    { priority: 'High', count: issues.filter(i => i.priority === 'High').length },
    { priority: 'Medium', count: issues.filter(i => i.priority === 'Medium').length },
    { priority: 'Low', count: issues.filter(i => i.priority === 'Low').length },
  ]

  // Issues created over time (last 7 days)
  const today = new Date()
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today)
    date.setDate(date.getDate() - (6 - i))
    return date.toISOString().split('T')[0]
  })

  const createdOverTime = last7Days.map(date => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    created: issues.filter(i => i.createdAt && i.createdAt.startsWith(date)).length
  }))

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Advanced Analytics</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Issues by Type */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Issues by Type</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={typeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Issues by Priority */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">Issues by Priority</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="priority" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Issues Created Over Time */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Issues Created (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={createdOverTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="created" stroke="#22c55e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default AdvancedAnalytics

