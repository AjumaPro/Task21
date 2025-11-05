import { Plus } from 'lucide-react'

const TeamCollaboration = () => {
  const teamMembers = [
    {
      name: 'Alexandra Deff',
      task: 'Working on Github Project Repository',
      status: 'Completed',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      name: 'Edwin Adenike',
      task: 'Working on Integrate User Authentication System',
      status: 'In Progress',
      statusColor: 'bg-yellow-100 text-yellow-700'
    },
    {
      name: 'Isaac Oluwatemilorun',
      task: 'Working on Develop Search and Filter Functionality',
      status: 'Pending',
      statusColor: 'bg-red-100 text-red-700'
    },
    {
      name: 'David Oshodi',
      task: 'Working on Responsive Layout for Homepage',
      status: 'In Progress',
      statusColor: 'bg-yellow-100 text-yellow-700'
    },
  ]

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Team Collaboration</h2>
        <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors">
          <Plus size={16} />
          Add Member
        </button>
      </div>
      <div className="space-y-4">
        {teamMembers.map((member, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
              {getInitials(member.name)}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-800">{member.name}</h4>
              <p className="text-sm text-gray-600 truncate">{member.task}</p>
              <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded ${member.statusColor}`}>
                {member.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TeamCollaboration

