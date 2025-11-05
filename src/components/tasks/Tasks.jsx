import { useState } from 'react'
import { Plus, Filter, Search, MoreVertical, Edit, Trash2, Eye, Calendar, User, Tag, Flag, ChevronDown, ChevronUp } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import IssueModal from '../issues/IssueModal'
import IssueDetail from '../issues/IssueDetail'

const Tasks = () => {
  const { issues, updateIssue, deleteIssue, bulkUpdateIssues } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('created') // created, priority, dueDate, status
  const [sortOrder, setSortOrder] = useState('desc') // asc, desc
  const [selectedIssues, setSelectedIssues] = useState([])
  const [showBulkActions, setShowBulkActions] = useState(false)

  const filters = [
    { id: 'all', label: 'All Tasks' },
    { id: 'my', label: 'My Tasks' },
    { id: 'todo', label: 'To Do' },
    { id: 'inprogress', label: 'In Progress' },
    { id: 'done', label: 'Done' },
    { id: 'high', label: 'High Priority' },
    { id: 'overdue', label: 'Overdue' }
  ]

  const filteredIssues = issues.filter(issue => {
    const matchesFilter = 
      filter === 'all' ||
      (filter === 'my' && issue.assignee === 'Totok Michael') ||
      (filter === 'todo' && issue.status === 'To Do') ||
      (filter === 'inprogress' && issue.status === 'In Progress') ||
      (filter === 'done' && issue.status === 'Done') ||
      (filter === 'high' && (issue.priority === 'High' || issue.priority === 'Critical')) ||
      (filter === 'overdue' && issue.dueDate && new Date(issue.dueDate) < new Date() && issue.status !== 'Done')
    
    const matchesSearch = !searchQuery || 
      issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.id.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const sortedIssues = [...filteredIssues].sort((a, b) => {
    let comparison = 0
    
    switch (sortBy) {
      case 'priority':
        const priorityOrder = { Critical: 1, High: 2, Medium: 3, Low: 4 }
        comparison = (priorityOrder[a.priority] || 5) - (priorityOrder[b.priority] || 5)
        break
      case 'dueDate':
        comparison = new Date(a.dueDate || '9999-12-31') - new Date(b.dueDate || '9999-12-31')
        break
      case 'status':
        const statusOrder = { 'To Do': 1, 'In Progress': 2, 'In Review': 3, 'Done': 4 }
        comparison = (statusOrder[a.status] || 5) - (statusOrder[b.status] || 5)
        break
      case 'created':
      default:
        comparison = new Date(a.createdAt) - new Date(b.createdAt)
        break
    }
    
    return sortOrder === 'asc' ? comparison : -comparison
  })

  const handleSelectIssue = (issueId) => {
    setSelectedIssues(prev => 
      prev.includes(issueId) 
        ? prev.filter(id => id !== issueId)
        : [...prev, issueId]
    )
  }

  const handleSelectAll = () => {
    if (selectedIssues.length === sortedIssues.length) {
      setSelectedIssues([])
    } else {
      setSelectedIssues(sortedIssues.map(issue => issue.id))
    }
  }

  const handleBulkUpdate = (updates) => {
    bulkUpdateIssues(selectedIssues, updates)
    setSelectedIssues([])
    setShowBulkActions(false)
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-red-100 text-red-700 border-red-300'
      case 'High': return 'bg-orange-100 text-orange-700 border-orange-300'
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300'
      case 'Low': return 'bg-blue-100 text-blue-700 border-blue-300'
      default: return 'bg-gray-100 text-gray-700 border-gray-300'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Done': return 'bg-green-100 text-green-700'
      case 'In Progress': return 'bg-yellow-100 text-yellow-700'
      case 'In Review': return 'bg-blue-100 text-blue-700'
      case 'To Do': return 'bg-gray-100 text-gray-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  const isOverdue = (dueDate) => {
    if (!dueDate) return false
    return new Date(dueDate) < new Date()
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Tasks</h1>
            <p className="text-gray-600">Manage and track all your tasks and issues</p>
          </div>
          <button
            onClick={() => {
              setSelectedIssue(null)
              setIsModalOpen(true)
            }}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus size={20} />
            Create Task
          </button>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === f.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedIssues.length > 0 && (
          <div className="mb-4 p-4 bg-primary-50 border border-primary-200 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-medium text-primary-800">
                {selectedIssues.length} task{selectedIssues.length > 1 ? 's' : ''} selected
              </span>
              <button
                onClick={() => {
                  setSelectedIssues([])
                  setShowBulkActions(false)
                }}
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                Clear
              </button>
            </div>
            <div className="flex gap-2">
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    handleBulkUpdate({ status: e.target.value })
                  }
                }}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Change Status</option>
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="In Review">In Review</option>
                <option value="Done">Done</option>
              </select>
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    handleBulkUpdate({ priority: e.target.value })
                  }
                }}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Change Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
              <button
                onClick={() => {
                  selectedIssues.forEach(id => deleteIssue(id))
                  setSelectedIssues([])
                }}
                className="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium"
              >
                Delete Selected
              </button>
            </div>
          </div>
        )}

        {/* Sort */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-sm text-gray-600">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="created">Created Date</option>
            <option value="priority">Priority</option>
            <option value="dueDate">Due Date</option>
            <option value="status">Status</option>
          </select>
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="p-1.5 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            {sortOrder === 'asc' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          <span className="text-sm text-gray-600 ml-auto">
            {sortedIssues.length} task{sortedIssues.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Tasks Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedIssues.length === sortedIssues.length && sortedIssues.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Task</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Priority</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Assignee</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Due Date</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Story Points</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedIssues.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-gray-500">
                    No tasks found
                  </td>
                </tr>
              ) : (
                sortedIssues.map((issue) => (
                  <tr
                    key={issue.id}
                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                      selectedIssues.includes(issue.id) ? 'bg-primary-50' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedIssues.includes(issue.id)}
                        onChange={() => handleSelectIssue(issue.id)}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <div
                          onClick={() => {
                            setSelectedIssue(issue)
                            setIsDetailOpen(true)
                          }}
                          className="font-medium text-gray-800 cursor-pointer hover:text-primary-600"
                        >
                          {issue.title}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{issue.id}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded border ${
                        issue.type === 'Bug' ? 'bg-red-100 text-red-700 border-red-300' :
                        issue.type === 'Story' ? 'bg-blue-100 text-blue-700 border-blue-300' :
                        issue.type === 'Epic' ? 'bg-purple-100 text-purple-700 border-purple-300' :
                        'bg-gray-100 text-gray-700 border-gray-300'
                      }`}>
                        {issue.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded border ${getPriorityColor(issue.priority)}`}>
                        {issue.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded ${getStatusColor(issue.status)}`}>
                        {issue.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {issue.assignee ? (
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-semibold">
                            {getInitials(issue.assignee)}
                          </div>
                          <span className="text-sm text-gray-700">{issue.assignee}</span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">Unassigned</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {issue.dueDate ? (
                        <div className={`text-sm ${isOverdue(issue.dueDate) && issue.status !== 'Done' ? 'text-red-600 font-medium' : 'text-gray-700'}`}>
                          {new Date(issue.dueDate).toLocaleDateString()}
                          {isOverdue(issue.dueDate) && issue.status !== 'Done' && (
                            <span className="ml-1 text-xs">⚠️</span>
                          )}
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {issue.storyPoints ? (
                        <span className="text-sm text-gray-700">{issue.storyPoints} SP</span>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedIssue(issue)
                            setIsDetailOpen(true)
                          }}
                          className="p-1.5 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
                          title="View Details"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedIssue(issue)
                            setIsModalOpen(true)
                          }}
                          className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${issue.id}?`)) {
                              deleteIssue(issue.id)
                            }
                          }}
                          className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Issue Modal */}
      <IssueModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedIssue(null)
        }}
        issue={selectedIssue}
      />

      {/* Issue Detail */}
      {selectedIssue && isDetailOpen && (
        <IssueDetail
          issue={selectedIssue}
          onClose={() => {
            setIsDetailOpen(false)
            setSelectedIssue(null)
          }}
        />
      )}
    </div>
  )
}

export default Tasks

