import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, Users, Tag } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import IssueModal from '../issues/IssueModal'
import IssueDetail from '../issues/IssueDetail'

const Calendar = () => {
  const { issues, reminders, addIssue } = useApp()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [viewMode, setViewMode] = useState('month') // month, week, day

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const getIssuesForDate = (date) => {
    if (!date) return []
    const dateStr = date.toISOString().split('T')[0]
    return issues.filter(issue => {
      if (issue.dueDate === dateStr) return true
      // Also check if issue was created on this date
      if (issue.createdAt && issue.createdAt.startsWith(dateStr)) return true
      return false
    })
  }

  const getRemindersForDate = (date) => {
    if (!date) return []
    const dateStr = date.toISOString().split('T')[0]
    return reminders.filter(reminder => reminder.date === dateStr)
  }

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + direction)
      return newDate
    })
  }

  const navigateToToday = () => {
    setCurrentDate(new Date())
    setSelectedDate(new Date())
  }

  const formatDate = (date) => {
    if (!date) return ''
    return date.toISOString().split('T')[0]
  }

  const isToday = (date) => {
    if (!date) return false
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isSelected = (date) => {
    if (!date || !selectedDate) return false
    return date.toDateString() === selectedDate.toDateString()
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500'
      case 'High': return 'bg-orange-500'
      case 'Medium': return 'bg-yellow-500'
      case 'Low': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const days = getDaysInMonth(currentDate)

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Calendar</h1>
            <p className="text-gray-600">View all your tasks and schedules in one place</p>
          </div>
          <div className="flex gap-3">
            <div className="flex gap-2 bg-white rounded-lg border border-gray-300 p-1">
              <button
                onClick={() => setViewMode('month')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  viewMode === 'month' ? 'bg-primary-600 text-white' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setViewMode('week')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  viewMode === 'week' ? 'bg-primary-600 text-white' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setViewMode('day')}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  viewMode === 'day' ? 'bg-primary-600 text-white' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Day
              </button>
            </div>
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

        {/* Calendar Navigation */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-2xl font-semibold text-gray-800 min-w-[200px]">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <button
            onClick={navigateToToday}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Today
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
          {weekDays.map(day => (
            <div key={day} className="p-3 text-center text-sm font-semibold text-gray-700">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {days.map((date, index) => {
            const dayIssues = getIssuesForDate(date)
            const reminders = getRemindersForDate(date)
            const isCurrentDay = isToday(date)
            const isSelectedDay = isSelected(date)

            return (
              <div
                key={index}
                onClick={() => date && setSelectedDate(date)}
                className={`min-h-[120px] border-r border-b border-gray-200 p-2 cursor-pointer transition-colors ${
                  !date ? 'bg-gray-50' : 'hover:bg-gray-50'
                } ${isCurrentDay ? 'bg-primary-50' : ''} ${isSelectedDay ? 'ring-2 ring-primary-500' : ''}`}
              >
                {date && (
                  <>
                    <div className={`text-sm font-medium mb-2 ${
                      isCurrentDay ? 'text-primary-600' : 'text-gray-700'
                    }`}>
                      {date.getDate()}
                    </div>

                    {/* Issues */}
                    <div className="space-y-1">
                      {dayIssues.slice(0, 3).map(issue => (
                        <div
                          key={issue.id}
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedIssue(issue)
                            setSelectedDate(date)
                            setIsDetailOpen(true)
                          }}
                          className="flex items-center gap-1 p-1 bg-white rounded text-xs hover:bg-gray-100 transition-colors border border-gray-200"
                        >
                          <div className={`w-1.5 h-1.5 rounded-full ${getPriorityColor(issue.priority)}`} />
                          <span className="truncate flex-1">{issue.title}</span>
                        </div>
                      ))}
                      {dayIssues.length > 3 && (
                        <div className="text-xs text-gray-500 px-1">
                          +{dayIssues.length - 3} more
                        </div>
                      )}
                    </div>

                    {/* Reminders */}
                    {reminders.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {reminders.map(reminder => (
                          <div
                            key={reminder.id}
                            className="flex items-center gap-1 p-1 bg-blue-50 rounded text-xs border border-blue-200"
                          >
                            <Clock size={10} className="text-blue-600" />
                            <span className="truncate text-blue-700">{reminder.title}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Selected Date Details */}
      {selectedDate && (
        <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </h3>

          <div className="space-y-4">
            {/* Issues Due */}
            {getIssuesForDate(selectedDate).length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Tag size={16} />
                  Issues Due ({getIssuesForDate(selectedDate).length})
                </h4>
                <div className="space-y-2">
                  {getIssuesForDate(selectedDate).map(issue => (
                    <div
                      key={issue.id}
                      onClick={() => {
                        setSelectedIssue(issue)
                        setIsDetailOpen(true)
                      }}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor(issue.priority)}`} />
                      <div className="flex-1">
                        <div className="font-medium text-gray-800">{issue.title}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                          {issue.assignee && (
                            <span className="flex items-center gap-1">
                              <Users size={12} />
                              {issue.assignee}
                            </span>
                          )}
                          {issue.storyPoints && (
                            <span>{issue.storyPoints} SP</span>
                          )}
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${
                        issue.status === 'Done' ? 'bg-green-100 text-green-700' :
                        issue.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {issue.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reminders */}
            {getRemindersForDate(selectedDate).length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Clock size={16} />
                  Reminders ({getRemindersForDate(selectedDate).length})
                </h4>
                <div className="space-y-2">
                  {getRemindersForDate(selectedDate).map(reminder => (
                    <div
                      key={reminder.id}
                      className="p-3 bg-blue-50 rounded-lg border border-blue-200"
                    >
                      <div className="font-medium text-blue-800">{reminder.title}</div>
                      <div className="text-sm text-blue-600 mt-1">{reminder.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* No items */}
            {getIssuesForDate(selectedDate).length === 0 && getRemindersForDate(selectedDate).length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <CalendarIcon size={48} className="mx-auto mb-2 text-gray-300" />
                <p>No tasks or reminders scheduled for this date</p>
              </div>
            )}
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

export default Calendar

