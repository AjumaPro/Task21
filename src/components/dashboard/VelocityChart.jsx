import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, CartesianGrid } from 'recharts'

const VelocityChart = ({ sprint, issues }) => {
  if (!sprint) return null

  const startDate = new Date(sprint.startDate)
  const endDate = new Date(sprint.endDate)
  const daysDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))

  const totalPoints = issues.reduce((sum, issue) => sum + (issue.storyPoints || 0), 0)
  const completedPoints = issues
    .filter(i => i.status === 'Done')
    .reduce((sum, issue) => sum + (issue.storyPoints || 0), 0)

  // Generate burndown data
  const burndownData = Array.from({ length: daysDiff + 1 }, (_, i) => {
    const date = new Date(startDate)
    date.setDate(date.getDate() + i)
    const completedByDate = issues.filter(i => {
      if (i.status !== 'Done' || !i.activities) return false
      const completedActivity = i.activities.find(a => a.type === 'completed' || a.type === 'status_changed' && a.to === 'Done')
      if (!completedActivity) return false
      return new Date(completedActivity.timestamp) <= date
    }).reduce((sum, issue) => sum + (issue.storyPoints || 0), 0)

    const idealBurndown = totalPoints - (totalPoints / daysDiff) * i

    return {
      day: i + 1,
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      remaining: totalPoints - completedByDate,
      ideal: Math.max(0, idealBurndown)
    }
  })

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Sprint Burndown Chart</h2>
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Sprint: {sprint.name}</span>
          <div className="flex gap-4">
            <span className="text-gray-600">Total: {totalPoints} SP</span>
            <span className="text-green-600">Completed: {completedPoints} SP</span>
            <span className="text-gray-600">Remaining: {totalPoints - completedPoints} SP</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={burndownData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="ideal" 
            stroke="#94a3b8" 
            strokeWidth={2}
            strokeDasharray="5 5"
            name="Ideal Burndown"
          />
          <Line 
            type="monotone" 
            dataKey="remaining" 
            stroke="#22c55e" 
            strokeWidth={2}
            name="Actual Burndown"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default VelocityChart

