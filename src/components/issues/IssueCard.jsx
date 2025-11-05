import { Flag, Tag, User, Clock, MessageSquare } from 'lucide-react'

const IssueCard = ({ issue, onClick }) => {
  const priorityColors = {
    Critical: 'bg-red-500',
    High: 'bg-orange-500',
    Medium: 'bg-yellow-500',
    Low: 'bg-blue-500'
  }

  const typeColors = {
    Bug: 'bg-red-100 text-red-700 border-red-300',
    Story: 'bg-blue-100 text-blue-700 border-blue-300',
    Task: 'bg-gray-100 text-gray-700 border-gray-300',
    Epic: 'bg-purple-100 text-purple-700 border-purple-300'
  }

  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
    >
      {/* Issue Type and Priority */}
      <div className="flex items-start justify-between mb-2">
        <span className={`text-xs px-2 py-1 rounded border ${typeColors[issue.type] || typeColors.Task}`}>
          {issue.type}
        </span>
        <div className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${priorityColors[issue.priority] || priorityColors.Medium}`} />
        </div>
      </div>

      {/* Title */}
      <h4 className="font-medium text-gray-800 mb-2 line-clamp-2">{issue.title}</h4>

      {/* Labels */}
      {issue.labels && issue.labels.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {issue.labels.slice(0, 3).map((label, idx) => (
            <span
              key={idx}
              className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded"
            >
              {label}
            </span>
          ))}
          {issue.labels.length > 3 && (
            <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
              +{issue.labels.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-2">
          {issue.assignee ? (
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-semibold">
              {getInitials(issue.assignee)}
            </div>
          ) : (
            <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs">
              <User size={12} />
            </div>
          )}
          {issue.storyPoints && (
            <span className="text-xs text-gray-500 font-medium">
              {issue.storyPoints} SP
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {issue.comments && issue.comments.length > 0 && (
            <div className="flex items-center gap-1 text-gray-400">
              <MessageSquare size={14} />
              <span className="text-xs">{issue.comments.length}</span>
            </div>
          )}
          {issue.dueDate && (
            <div className="flex items-center gap-1 text-gray-400">
              <Clock size={14} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default IssueCard

