import { useState } from 'react'
import { Plus, Search, Mail, Phone, MapPin, Calendar, Briefcase, Award, TrendingUp, CheckCircle, Clock, XCircle, UserPlus, Edit, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const Team = () => {
  const { teamMembers, issues } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddMember, setShowAddMember] = useState(false)
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Developer' })

  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  const getMemberStats = (memberName) => {
    const memberIssues = issues.filter(i => i.assignee === memberName)
    const completed = memberIssues.filter(i => i.status === 'Done').length
    const inProgress = memberIssues.filter(i => i.status === 'In Progress').length
    const pending = memberIssues.filter(i => i.status === 'To Do').length
    const total = memberIssues.length
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0
    const storyPoints = memberIssues.reduce((sum, i) => sum + (i.storyPoints || 0), 0)

    return {
      total,
      completed,
      inProgress,
      pending,
      completionRate,
      storyPoints
    }
  }

  const filteredMembers = teamMembers.filter(member =>
    member.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAddMember = () => {
    if (newMember.name.trim()) {
      // In a real app, this would call a function to add member to context
      setShowAddMember(false)
      setNewMember({ name: '', email: '', role: 'Developer' })
    }
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Team</h1>
            <p className="text-gray-600">Manage your team members and track their performance</p>
          </div>
          <button
            onClick={() => setShowAddMember(true)}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <UserPlus size={20} />
            Add Team Member
          </button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search team members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredMembers.map((member, index) => {
          const stats = getMemberStats(member)
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              {/* Member Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold text-lg">
                    {getInitials(member)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{member}</h3>
                    <p className="text-sm text-gray-500">Developer</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Edit size={16} className="text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-xl font-bold text-gray-800">{stats.total}</div>
                  <div className="text-xs text-gray-500">Total</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-xl font-bold text-green-600">{stats.completed}</div>
                  <div className="text-xs text-green-600">Done</div>
                </div>
                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                  <div className="text-xl font-bold text-yellow-600">{stats.inProgress}</div>
                  <div className="text-xs text-yellow-600">Active</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Completion Rate</span>
                  <span className="text-sm font-semibold text-gray-800">{stats.completionRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all"
                    style={{ width: `${stats.completionRate}%` }}
                  />
                </div>
              </div>

              {/* Story Points */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Story Points</span>
                <span className="font-semibold text-gray-800">{stats.storyPoints} SP</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Team Performance Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Team Performance Overview</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Member</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Role</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Total Issues</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Completed</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">In Progress</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Story Points</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Completion Rate</th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member, index) => {
                const stats = getMemberStats(member)
                return (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold text-sm">
                          {getInitials(member)}
                        </div>
                        <span className="font-medium text-gray-800">{member}</span>
                      </div>
                    </td>
                    <td className="text-center py-3 px-4 text-gray-600">Developer</td>
                    <td className="text-center py-3 px-4 text-gray-700">{stats.total}</td>
                    <td className="text-center py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                        <CheckCircle size={14} />
                        {stats.completed}
                      </span>
                    </td>
                    <td className="text-center py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-yellow-600 font-medium">
                        <Clock size={14} />
                        {stats.inProgress}
                      </span>
                    </td>
                    <td className="text-center py-3 px-4 text-gray-700 font-medium">{stats.storyPoints} SP</td>
                    <td className="text-center py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full"
                            style={{ width: `${stats.completionRate}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{stats.completionRate}%</span>
                      </div>
                    </td>
                    <td className="text-center py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                          <Mail size={16} className="text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                          <Edit size={16} className="text-gray-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Team Member</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                <input
                  type="text"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter member name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="member@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  value={newMember.role}
                  onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="Developer">Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="Manager">Manager</option>
                  <option value="QA">QA Engineer</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowAddMember(false)
                    setNewMember({ name: '', email: '', role: 'Developer' })
                  }}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddMember}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Add Member
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Team

