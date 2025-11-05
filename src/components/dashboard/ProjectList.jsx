import { Plus } from 'lucide-react'

const ProjectList = () => {
  const projects = [
    {
      name: 'Develop API Endpoints',
      dueDate: 'Nov 26, 2024',
      icon: '🔵',
      iconBg: 'bg-blue-100'
    },
    {
      name: 'Onboarding Flow',
      dueDate: 'Nov 28, 2024',
      icon: '🟢',
      iconBg: 'bg-green-100'
    },
    {
      name: 'Build Dashboard',
      dueDate: 'Nov 30, 2024',
      icon: '🟡',
      iconBg: 'bg-yellow-100'
    },
    {
      name: 'Optimize Page Load',
      dueDate: 'Dec 5, 2024',
      icon: '🟠',
      iconBg: 'bg-orange-100'
    },
    {
      name: 'Cross-Browser Testing',
      dueDate: 'Dec 6, 2024',
      icon: '🟣',
      iconBg: 'bg-purple-100'
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Project</h2>
        <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors">
          <Plus size={16} />
          New
        </button>
      </div>
      <div className="space-y-3">
        {projects.map((project, index) => (
          <div key={index} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <div className={`w-8 h-8 rounded-lg ${project.iconBg} flex items-center justify-center text-lg`}>
              {project.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-800 text-sm">{project.name}</h4>
              <p className="text-xs text-gray-500">{project.dueDate}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectList

