import { useState } from 'react'
import { Play, Calendar, Users, Target, Plus, CheckCircle, Clock } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import IssueCard from '../issues/IssueCard'
import IssueModal from '../issues/IssueModal'
import IssueDetail from '../issues/IssueDetail'

const Sprints = () => {
  const { sprints, issues, updateIssue, addSprint } = useApp()
  const [selectedSprint, setSelectedSprint] = useState(null)
  const [showSprintModal, setShowSprintModal] = useState(false)
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [sprintName, setSprintName] = useState('')
  const [sprintGoal, setSprintGoal] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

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

  const getSprintIssues = (sprintName) => {
    return issues.filter(issue => issue.sprint === sprintName)
  }

  const calculateSprintProgress = (sprint) => {
    const sprintIssues = getSprintIssues(sprint.name)
    if (sprintIssues.length === 0) return 0
    const completed = sprintIssues.filter(i => i.status === 'Done').length
    return Math.round((completed / sprintIssues.length) * 100)
  }

  const calculateStoryPoints = (sprintName) => {
    const sprintIssues = getSprintIssues(sprintName)
    const total = sprintIssues.reduce((sum, issue) => sum + (issue.storyPoints || 0), 0)
    const completed = sprintIssues
      .filter(i => i.status === 'Done')
      .reduce((sum, issue) => sum + (issue.storyPoints || 0), 0)
    return { total, completed }
  }

  const activeSprint = sprints.find(s => s.status === 'Active')
  const otherSprints = sprints.filter(s => s.status !== 'Active')

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Sprints</h1>
            <p className="text-gray-600">Plan and manage your sprints</p>
          </div>
          <button
            onClick={() => setShowSprintModal(true)}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus size={20} />
            Create Sprint
          </button>
        </div>
      </div>

      {/* Active Sprint */}
      {activeSprint && (
        <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Play className="text-primary-600" size={24} />
                <h2 className="text-2xl font-bold text-gray-800">{activeSprint.name}</h2>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  Active
                </span>
              </div>
              {activeSprint.goal && (
                <p className="text-gray-600 mb-2">{activeSprint.goal}</p>
              )}
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  <span>
                    {new Date(activeSprint.startDate).toLocaleDateString()} - {new Date(activeSprint.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Users size={16} />
                  <span>{getSprintIssues(activeSprint.name).filter(i => i.assignee).length} assigned</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Progress</span>
              <span className="text-sm font-medium text-gray-700">
                {calculateSprintProgress(activeSprint)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary-600 h-3 rounded-full transition-all"
                style={{ width: `${calculateSprintProgress(activeSprint)}%` }}
              />
            </div>
          </div>

          {/* Story Points */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Total Story Points</div>
              <div className="text-2xl font-bold text-gray-800">
                {calculateStoryPoints(activeSprint.name).total}
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Completed</div>
              <div className="text-2xl font-bold text-gray-800">
                {calculateStoryPoints(activeSprint.name).completed}
              </div>
            </div>
          </div>

          {/* Sprint Issues */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Issues ({getSprintIssues(activeSprint.name).length})
              </h3>
              <button
                onClick={() => {
                  setSelectedIssue(null)
                  setIsIssueModalOpen(true)
                }}
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                <Plus size={16} />
                Add Issue
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {getSprintIssues(activeSprint.name).map((issue) => (
                <IssueCard
                  key={issue.id}
                  issue={issue}
                  onClick={() => {
                    setSelectedIssue(issue)
                    setIsDetailOpen(true)
                  }}
                />
              ))}
              {getSprintIssues(activeSprint.name).length === 0 && (
                <div className="col-span-full text-center py-8 text-gray-500">
                  No issues in this sprint
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Other Sprints */}
      {otherSprints.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Other Sprints</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherSprints.map((sprint) => (
              <div
                key={sprint.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => setSelectedSprint(sprint)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-800">{sprint.name}</h3>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    sprint.status === 'Planning' ? 'bg-blue-100 text-blue-700' :
                    sprint.status === 'Active' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {sprint.status}
                  </span>
                </div>
                {sprint.goal && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{sprint.goal}</p>
                )}
                <div className="text-xs text-gray-500 mb-3">
                  {new Date(sprint.startDate).toLocaleDateString()} - {new Date(sprint.endDate).toLocaleDateString()}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    {getSprintIssues(sprint.name).length} issues
                  </span>
                  <span className="text-sm font-medium text-gray-800">
                    {calculateSprintProgress(sprint)}% done
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
        isOpen={isIssueModalOpen}
        onClose={() => {
          setIsIssueModalOpen(false)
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

export default Sprints

