import { useState } from 'react'
import { X, MessageSquare, Clock, User, Tag, Flag, Calendar, Plus, Activity } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const IssueDetail = ({ issue, onClose }) => {
  const { updateIssue, addComment, teamMembers } = useApp()
  const [isEditing, setIsEditing] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [showAddComment, setShowAddComment] = useState(false)

  const priorityColors = {
    Critical: 'bg-red-100 text-red-700 border-red-300',
    High: 'bg-orange-100 text-orange-700 border-orange-300',
    Medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    Low: 'bg-blue-100 text-blue-700 border-blue-300'
  }

  const statusColors = {
    'To Do': 'bg-gray-100 text-gray-700',
    'In Progress': 'bg-yellow-100 text-yellow-700',
    'In Review': 'bg-blue-100 text-blue-700',
    'Done': 'bg-green-100 text-green-700'
  }

  const handleStatusChange = (newStatus) => {
    updateIssue(issue.id, { status: newStatus })
  }

  const handleAssigneeChange = (assignee) => {
    updateIssue(issue.id, { assignee: assignee || null })
  }

  const handleAddComment = () => {
    if (commentText.trim()) {
      addComment(issue.id, commentText)
      setCommentText('')
      setShowAddComment(false)
    }
  }

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-gray-600">{issue.id}</span>
            <span className={`text-xs px-2 py-1 rounded border ${
              issue.type === 'Bug' ? 'bg-red-100 text-red-700 border-red-300' :
              issue.type === 'Story' ? 'bg-blue-100 text-blue-700 border-blue-300' :
              'bg-gray-100 text-gray-700 border-gray-300'
            }`}>
              {issue.type}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-800 mb-4">{issue.title}</h1>

          {/* Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Status</label>
              <select
                value={issue.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg text-sm font-medium border ${statusColors[issue.status]}`}
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="In Review">In Review</option>
                <option value="Done">Done</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Priority</label>
              <div className={`px-3 py-2 rounded-lg text-sm font-medium border ${priorityColors[issue.priority]}`}>
                {issue.priority}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Assignee</label>
              <select
                value={issue.assignee || ''}
                onChange={(e) => handleAssigneeChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Unassigned</option>
                {teamMembers.map(member => (
                  <option key={member} value={member}>{member}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Story Points</label>
              <div className="px-3 py-2 bg-gray-100 rounded-lg text-sm">
                {issue.storyPoints || '-'}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Description</h2>
            <p className="text-gray-600 whitespace-pre-wrap">
              {issue.description || 'No description provided'}
            </p>
          </div>

          {/* Labels */}
          {issue.labels && issue.labels.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">Labels</h2>
              <div className="flex flex-wrap gap-2">
                {issue.labels.map((label, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Comments */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <MessageSquare size={20} />
                Comments ({issue.comments?.length || 0})
              </h2>
              <button
                onClick={() => setShowAddComment(!showAddComment)}
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                <Plus size={16} />
                Add Comment
              </button>
            </div>

            {showAddComment && (
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 mb-2"
                  placeholder="Add a comment..."
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => {
                      setShowAddComment(false)
                      setCommentText('')
                    }}
                    className="px-3 py-1 text-gray-600 hover:text-gray-800 text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddComment}
                    className="px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm"
                  >
                    Comment
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {issue.comments && issue.comments.length > 0 ? (
                issue.comments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                      {getInitials(comment.author)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-800">{comment.author}</span>
                        <span className="text-xs text-gray-500">{formatTimestamp(comment.timestamp)}</span>
                      </div>
                      <p className="text-gray-600">{comment.text}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No comments yet</p>
              )}
            </div>
          </div>

          {/* Activity Feed */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Activity size={20} />
              Activity
            </h2>
            <div className="space-y-3">
              {issue.activities && issue.activities.map((activity) => (
                <div key={activity.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs flex-shrink-0">
                    {getInitials(activity.user)}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">{activity.user}</span>
                      {' '}
                      {activity.type === 'created' && 'created this issue'}
                      {activity.type === 'assigned' && `assigned this to ${activity.to}`}
                      {activity.type === 'commented' && 'added a comment'}
                      {activity.type === 'status_changed' && `changed status from ${activity.from} to ${activity.to}`}
                      {activity.type === 'updated' && 'updated this issue'}
                      {' '}
                      <span className="text-gray-400">{formatTimestamp(activity.timestamp)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IssueDetail

