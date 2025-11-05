import { useState } from 'react'
import { Plus, Filter, Search, Play, Calendar, User } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import IssueModal from '../issues/IssueModal'
import IssueCard from '../issues/IssueCard'
import IssueDetail from '../issues/IssueDetail'

const Backlog = () => {
  const { issues, addSprint, sprints } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSprintModal, setShowSprintModal] = useState(false)
  const [sprintName, setSprintName] = useState('')
  const [sprintGoal, setSprintGoal] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const backlogIssues = issues.filter(issue => !issue.sprint)

  const filteredIssues = backlogIssues.filter(issue => {
    const matchesFilter = filter === 'all' || 
      (filter === 'unassigned' && !issue.assignee) ||
      (filter === 'high' && (issue.priority === 'High' || issue.priority === 'Critical'))
    
    const matchesSearch = !searchQuery || 
      issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.description?.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const handleCreateSprint = () => {
    if (sprintName && startDate && endDate) {
      addSprint({
        name: sprintName,
        goal: sprintGoal,
        startDate,
        endDate,
        status: 'Planning'
      })
      setShowSprintModal(false)
      setSprintName('')
      setSprintGoal('')
      setStartDate('')
      setEndDate('')
    }
  }

  const getIssuesByPriority = () => {
    const priorityOrder = { Critical: 1, High: 2, Medium: 3, Low: 4 }
    return [...filteredIssues].sort((a, b) => {
      return (priorityOrder[a.priority] || 5) - (priorityOrder[b.priority] || 5)
    })
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Backlog</h1>
            <p className="text-gray-600">Manage and prioritize your backlog items</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowSprintModal(true)}
              className="flex items-center gap-2 bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <Play size={20} />
              Create Sprint
            </button>
            <button
              onClick={() => {
                setSelectedIssue(null)
                setIsModalOpen(true)
              }}
              className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <Plus size={20} />
              Create Issue
            </button>
          </div>
        </div>

        {/* Active Sprints */}
        {sprints.filter(s => s.status === 'Active').length > 0 && (
          <div className="mb-4 p-4 bg-primary-50 rounded-lg border border-primary-200">
            <div className="flex items-center gap-2 mb-2">
              <Play className="text-primary-600" size={20} />
              <h3 className="font-semibold text-primary-800">Active Sprints</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {sprints.filter(s => s.status === 'Active').map(sprint => (
                <div key={sprint.id} className="px-3 py-1 bg-white rounded border border-primary-300">
                  <span className="text-sm font-medium text-primary-700">{sprint.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filters and Search */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search backlog..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unassigned')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'unassigned' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              Unassigned
            </button>
            <button
              onClick={() => setFilter('high')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'high' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              High Priority
            </button>
          </div>
        </div>
      </div>

      {/* Backlog List */}
      <div className="space-y-3">
        {getIssuesByPriority().length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500">No issues in backlog</p>
          </div>
        ) : (
          getIssuesByPriority().map((issue) => (
            <div
              key={issue.id}
              onClick={() => {
                setSelectedIssue(issue)
                setIsDetailOpen(true)
              }}
            >
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-medium text-gray-600">{issue.id}</span>
                      <span className={`text-xs px-2 py-1 rounded border ${
                        issue.type === 'Bug' ? 'bg-red-100 text-red-700 border-red-300' :
                        issue.type === 'Story' ? 'bg-blue-100 text-blue-700 border-blue-300' :
                        'bg-gray-100 text-gray-700 border-gray-300'
                      }`}>
                        {issue.type}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        issue.priority === 'Critical' ? 'bg-red-100 text-red-700' :
                        issue.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                        issue.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {issue.priority}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-1">{issue.title}</h3>
                    {issue.description && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{issue.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      {issue.assignee && (
                        <div className="flex items-center gap-1">
                          <User size={14} />
                          <span>{issue.assignee}</span>
                        </div>
                      )}
                      {issue.storyPoints && (
                        <span>{issue.storyPoints} Story Points</span>
                      )}
                      {issue.dueDate && (
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{new Date(issue.dueDate).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Sprint Creation Modal */}
      {showSprintModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Create Sprint</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sprint Name *</label>
                <input
                  type="text"
                  value={sprintName}
                  onChange={(e) => setSprintName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="e.g., Sprint 1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sprint Goal</label>
                <textarea
                  value={sprintGoal}
                  onChange={(e) => setSprintGoal(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="What do you want to achieve?"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date *</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Date *</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowSprintModal(false)
                    setSprintName('')
                    setSprintGoal('')
                    setStartDate('')
                    setEndDate('')
                  }}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateSprint}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Create Sprint
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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

export default Backlog

