import { Plus, Upload, TrendingUp, TrendingDown, Clock, Users, Target, BarChart3, AlertTriangle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import OverviewCards from './dashboard/OverviewCards'
import ProjectAnalytics from './dashboard/ProjectAnalytics'
import Reminders from './dashboard/Reminders'
import TeamCollaboration from './dashboard/TeamCollaboration'
import ProjectProgress from './dashboard/ProjectProgress'
import ProjectList from './dashboard/ProjectList'
import TimeTracker from './dashboard/TimeTracker'
import AdvancedAnalytics from './dashboard/AdvancedAnalytics'
import VelocityChart from './dashboard/VelocityChart'

const Dashboard = () => {
  const { issues, sprints } = useApp()

  const totalIssues = issues.length
  const completedIssues = issues.filter(i => i.status === 'Done').length
  const inProgressIssues = issues.filter(i => i.status === 'In Progress').length
  const overdueIssues = issues.filter(i => {
    if (!i.dueDate) return false
    return new Date(i.dueDate) < new Date() && i.status !== 'Done'
  }).length

  const totalStoryPoints = issues.reduce((sum, issue) => sum + (issue.storyPoints || 0), 0)
  const completedStoryPoints = issues
    .filter(i => i.status === 'Done')
    .reduce((sum, issue) => sum + (issue.storyPoints || 0), 0)

  const activeSprint = sprints.find(s => s.status === 'Active')
  const sprintIssues = activeSprint ? issues.filter(i => i.sprint === activeSprint.name) : []

  return (
    <div className="max-w-7xl mx-auto">
      {/* Dashboard Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
            <p className="text-gray-600">Plan, prioritize, and accomplish your tasks with ease.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              <Plus size={20} />
              Add Project
            </button>
            <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 px-4 py-2 rounded-lg font-medium transition-colors">
              <Upload size={20} />
              Import Data
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Issues</p>
                <p className="text-2xl font-bold text-gray-800">{totalIssues}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{completedIssues}</p>
                <p className="text-xs text-gray-500">{totalIssues > 0 ? Math.round((completedIssues / totalIssues) * 100) : 0}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Target className="text-green-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-yellow-600">{inProgressIssues}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="text-yellow-600" size={24} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{overdueIssues}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="text-red-600" size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <OverviewCards />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Left Column - 2/3 width */}
        <div className="lg:col-span-2 space-y-6">
          <AdvancedAnalytics />
          <ProjectAnalytics />
          {activeSprint && <VelocityChart sprint={activeSprint} issues={sprintIssues} />}
          <Reminders />
          <TeamCollaboration />
        </div>

        {/* Right Column - 1/3 width */}
        <div className="space-y-6">
          <ProjectProgress />
          <ProjectList />
          <TimeTracker />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
