import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts'

const ProjectAnalytics = () => {
  const data = [
    { day: 'S', value: 0, active: false },
    { day: 'M', value: 74, active: true },
    { day: 'T', value: 74, active: true },
    { day: 'W', value: 74, active: true },
    { day: 'T', value: 0, active: false },
    { day: 'F', value: 0, active: false },
    { day: 'S', value: 0, active: false },
  ]

  const getBarColor = (entry) => {
    return entry.active ? '#22c55e' : '#E5E7EB'
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Project Analytics</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 10, left: 10, bottom: 5 }}>
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            <YAxis hide />
            <Bar 
              dataKey="value" 
              radius={[8, 8, 0, 0]}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`}
                  fill={getBarColor(entry)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 text-center">
        <span className="text-sm text-gray-600">
          74% activity on active days
        </span>
      </div>
    </div>
  )
}

export default ProjectAnalytics

