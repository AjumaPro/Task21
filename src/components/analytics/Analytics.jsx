import { useState } from 'react'
import { BarChart3, TrendingUp, TrendingDown, Users, Clock, Target, CheckCircle, AlertCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Tooltip, Legend, CartesianGrid, Area, AreaChart } from 'recharts'

const Analytics = () => {
  const { issues, sprints, teamMembers } = useApp()
  const [timeRange, setTimeRange] = useState('30d') // 7d, 30d, 90d, all

  // Calculate metrics
  const totalIssues = issues.length
  const completedIssues = issues.filter(i => i.status === 'Done').length
  const inProgressIssues = issues.filter(i => i.status === 'In Progress').length
  const pendingIssues = issues.filter(i => i.status === 'To Do').length

  const totalStoryPoints = issues.reduce((sum, issue) => sum + (issue.storyPoints || 0), 0)
  const completedStoryPoints = issues
    .filter(i => i.status === 'Done')
    .reduce((sum, issue) => sum + (issue.storyPoints || 0), 0)

  const avgStoryPointsPerIssue = totalIssues > 0 ? (totalStoryPoints / totalIssues).toFixed(1) : 0

  // Issues by Type
  const issuesByType = issues.reduce((acc, issue) => {
    acc[issue.type] = (acc[issue.type] || 0) + 1
    return acc
  }, {})

  const typeData = Object.entries(issuesByType).map(([type, count]) => ({
    type,
    count,
    percentage: ((count / totalIssues) * 100).toFixed(1)
  }))

  // Issues by Priority
  const priorityData = [
    { priority: 'Critical', count: issues.filter(i => i.priority === 'Critical').length, color: '#ef4444' },
    { priority: 'High', count: issues.filter(i => i.priority === 'High').length, color: '#f97316' },
    { priority: 'Medium', count: issues.filter(i => i.priority === 'Medium').length, color: '#eab308' },
    { priority: 'Low', count: issues.filter(i => i.priority === 'Low').length, color: '#3b82f6' },
  ]

  // Issues by Status
  const statusData = [
    { status: 'Done', count: completedIssues, color: '#22c55e' },
    { status: 'In Progress', count: inProgressIssues, color: '#eab308' },
    { status: 'In Review', count: issues.filter(i => i.status === 'In Review').length, color: '#3b82f6' },
    { status: 'To Do', count: pendingIssues, color: '#94a3b8' },
  ]

  // Team Performance
  const teamPerformance = teamMembers.map(member => {
    const memberIssues = issues.filter(i => i.assignee === member)
    const completed = memberIssues.filter(i => i.status === 'Done').length
    const inProgress = memberIssues.filter(i => i.status === 'In Progress').length
    const total = memberIssues.length
    const completionRate = total > 0 ? ((completed / total) * 100).toFixed(0) : 0

    return {
      member,
      total,
      completed,
      inProgress,
      completionRate: parseInt(completionRate),
      storyPoints: memberIssues.reduce((sum, i) => sum + (i.storyPoints || 0), 0)
    }
  }).sort((a, b) => b.total - a.total)

  // Issues Created Over Time (Last 30 days)
  const today = new Date()
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(today)
    date.setDate(date.getDate() - (29 - i))
    return date.toISOString().split('T')[0]
  })

  const createdOverTime = last30Days.map(date => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    created: issues.filter(i => i.createdAt && i.createdAt.startsWith(date)).length,
    completed: issues.filter(i => {
      if (!i.activities) return false
      const completedActivity = i.activities.find(a => 
        (a.type === 'completed' || (a.type === 'status_changed' && a.to === 'Done')) &&
        a.timestamp && a.timestamp.startsWith(date)
      )
      return completedActivity !== undefined
    }).length
  }))

  // Velocity Trend (if there are sprints)
  const activeSprint = sprints.find(s => s.status === 'Active')
  const sprintIssues = activeSprint ? issues.filter(i => i.sprint === activeSprint.name) : []

  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Analytics</h1>
            <p className="text-gray-600">Comprehensive insights into your project performance</p>
          </div>
          <div className="flex gap-2 bg-white rounded-lg border border-gray-300 p-1">
            <button
              onClick={() => setTimeRange('7d')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                timeRange === '7d' ? 'bg-primary-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              7 Days
            </button>
            <button
              onClick={() => setTimeRange('30d')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                timeRange === '30d' ? 'bg-primary-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              30 Days
            </button>
            <button
              onClick={() => setTimeRange('90d')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                timeRange === '90d' ? 'bg-primary-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              90 Days
            </button>
            <button
              onClick={() => setTimeRange('all')}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                timeRange === 'all' ? 'bg-primary-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              All Time
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="text-blue-600" size={24} />
            </div>
            <TrendingUp className="text-green-600" size={20} />
          </div>
          <div className="text-2xl font-bold text-gray-800 mb-1">{totalIssues}</div>
          <div className="text-sm text-gray-600">Total Issues</div>
          <div className="text-xs text-green-600 mt-2">+12% from last month</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <TrendingUp className="text-green-600" size={20} />
          </div>
          <div className="text-2xl font-bold text-gray-800 mb-1">{completedIssues}</div>
          <div className="text-sm text-gray-600">Completed</div>
          <div className="text-xs text-green-600 mt-2">
            {totalIssues > 0 ? Math.round((completedIssues / totalIssues) * 100) : 0}% completion rate
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Target className="text-purple-600" size={24} />
            </div>
            <TrendingUp className="text-green-600" size={20} />
          </div>
          <div className="text-2xl font-bold text-gray-800 mb-1">{totalStoryPoints}</div>
          <div className="text-sm text-gray-600">Total Story Points</div>
          <div className="text-xs text-gray-500 mt-2">Avg: {avgStoryPointsPerIssue} SP/issue</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="text-orange-600" size={24} />
            </div>
            <TrendingDown className="text-red-600" size={20} />
          </div>
          <div className="text-2xl font-bold text-gray-800 mb-1">{pendingIssues}</div>
          <div className="text-sm text-gray-600">Pending</div>
          <div className="text-xs text-red-600 mt-2">Need attention</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Issues by Type */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Issues by Type</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={typeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#22c55e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Issues by Priority */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Issues by Priority</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ priority, count }) => {
                  const total = priorityData.reduce((sum, p) => sum + p.count, 0)
                  const percentage = total > 0 ? ((count / total) * 100).toFixed(0) : 0
                  return `${priority}: ${percentage}%`
                }}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Issues Created vs Completed */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 lg:col-span-2">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Issues Created vs Completed (Last 30 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={createdOverTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="created" stackId="1" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} name="Created" />
              <Area type="monotone" dataKey="completed" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} name="Completed" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Team Performance */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Team Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Team Member</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Total Issues</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Completed</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">In Progress</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Story Points</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Completion Rate</th>
              </tr>
            </thead>
            <tbody>
              {teamPerformance.map((member, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold text-sm">
                        {getInitials(member.member)}
                      </div>
                      <span className="font-medium text-gray-800">{member.member}</span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700">{member.total}</td>
                  <td className="text-center py-3 px-4">
                    <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                      <CheckCircle size={14} />
                      {member.completed}
                    </span>
                  </td>
                  <td className="text-center py-3 px-4">
                    <span className="inline-flex items-center gap-1 text-yellow-600 font-medium">
                      <Clock size={14} />
                      {member.inProgress}
                    </span>
                  </td>
                  <td className="text-center py-3 px-4 text-gray-700 font-medium">{member.storyPoints} SP</td>
                  <td className="text-center py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${member.completionRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{member.completionRate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status Distribution */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Status Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={statusData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="status" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" radius={[8, 8, 0, 0]}>
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Analytics

