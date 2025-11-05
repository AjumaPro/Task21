import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

// Initial mock data
const initialIssues = [
  {
    id: 'ISSUE-1',
    title: 'Develop API Endpoints',
    description: 'Create REST API endpoints for user authentication',
    type: 'Task',
    priority: 'High',
    status: 'In Progress',
    assignee: 'Edwin Adenike',
    reporter: 'Totok Michael',
    labels: ['Backend', 'API'],
    storyPoints: 5,
    sprint: 'Sprint 1',
    epic: null,
    dueDate: '2024-11-26',
    createdAt: '2024-11-20',
    comments: [
      { id: 1, author: 'Edwin Adenike', text: 'Working on authentication endpoints', timestamp: '2024-11-21T10:00:00' }
    ],
    activities: [
      { id: 1, type: 'created', user: 'Totok Michael', timestamp: '2024-11-20T09:00:00' },
      { id: 2, type: 'assigned', user: 'Totok Michael', to: 'Edwin Adenike', timestamp: '2024-11-20T09:30:00' }
    ]
  },
  {
    id: 'ISSUE-2',
    title: 'Fix Login Bug',
    description: 'Users unable to login with email',
    type: 'Bug',
    priority: 'Critical',
    status: 'To Do',
    assignee: 'Isaac Oluwatemilorun',
    reporter: 'Totok Michael',
    labels: ['Frontend', 'Bug'],
    storyPoints: 3,
    sprint: 'Sprint 1',
    epic: null,
    dueDate: '2024-11-24',
    createdAt: '2024-11-22',
    comments: [],
    activities: [
      { id: 1, type: 'created', user: 'Totok Michael', timestamp: '2024-11-22T14:00:00' }
    ]
  },
  {
    id: 'ISSUE-3',
    title: 'Onboarding Flow',
    description: 'Create user onboarding experience',
    type: 'Story',
    priority: 'Medium',
    status: 'Done',
    assignee: 'Alexandra Deff',
    reporter: 'Totok Michael',
    labels: ['Frontend', 'UX'],
    storyPoints: 8,
    sprint: 'Sprint 1',
    epic: 'User Experience',
    dueDate: '2024-11-28',
    createdAt: '2024-11-18',
    comments: [
      { id: 1, author: 'Alexandra Deff', text: 'Completed the onboarding flow', timestamp: '2024-11-27T16:00:00' }
    ],
    activities: [
      { id: 1, type: 'created', user: 'Totok Michael', timestamp: '2024-11-18T10:00:00' },
      { id: 2, type: 'completed', user: 'Alexandra Deff', timestamp: '2024-11-27T16:00:00' }
    ]
  },
  {
    id: 'ISSUE-4',
    title: 'Build Dashboard',
    description: 'Create project management dashboard',
    type: 'Story',
    priority: 'High',
    status: 'In Progress',
    assignee: 'David Oshodi',
    reporter: 'Totok Michael',
    labels: ['Frontend', 'Dashboard'],
    storyPoints: 13,
    sprint: 'Sprint 1',
    epic: null,
    dueDate: '2024-11-30',
    createdAt: '2024-11-19',
    comments: [],
    activities: [
      { id: 1, type: 'created', user: 'Totok Michael', timestamp: '2024-11-19T11:00:00' }
    ]
  },
  {
    id: 'ISSUE-5',
    title: 'Optimize Page Load',
    description: 'Improve page load performance',
    type: 'Task',
    priority: 'Medium',
    status: 'To Do',
    assignee: null,
    reporter: 'Totok Michael',
    labels: ['Performance'],
    storyPoints: 5,
    sprint: null,
    epic: null,
    dueDate: '2024-12-05',
    createdAt: '2024-11-23',
    comments: [],
    activities: [
      { id: 1, type: 'created', user: 'Totok Michael', timestamp: '2024-11-23T09:00:00' }
    ]
  },
]

const initialReminders = [
  {
    id: 'reminder-1',
    title: 'Meeting with Arc Company',
    time: '02:00 PM - 04:00 PM',
    date: new Date().toISOString().split('T')[0],
    description: 'Quarterly review meeting'
  }
]

const initialSprints = [
  {
    id: 'sprint-1',
    name: 'Sprint 1',
    goal: 'Launch MVP features',
    startDate: '2024-11-18',
    endDate: '2024-12-01',
    status: 'Active'
  }
]

const initialEpics = [
  {
    id: 'epic-1',
    name: 'User Experience',
    description: 'Improve overall user experience',
    color: '#3B82F6'
  }
]

const teamMembers = [
  'Alexandra Deff',
  'Edwin Adenike',
  'Isaac Oluwatemilorun',
  'David Oshodi',
  'Totok Michael'
]

export const AppProvider = ({ children }) => {
  const [issues, setIssues] = useState(initialIssues)
  const [sprints, setSprints] = useState(initialSprints)
  const [epics, setEpics] = useState(initialEpics)
  const [reminders, setReminders] = useState(initialReminders)
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [notifications, setNotifications] = useState([])
  const [savedViews, setSavedViews] = useState([])

  const addNotification = useCallback((notification) => {
    const id = Date.now()
    setNotifications(prev => [...prev, { ...notification, id }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }, [])

  const addIssue = useCallback((issue) => {
    const newIssue = {
      ...issue,
      id: `ISSUE-${Date.now()}`,
      createdAt: new Date().toISOString(),
      comments: [],
      subtasks: [],
      watchers: [],
      timeSpent: 0,
      attachments: [],
      dependencies: [],
      activities: [
        { id: 1, type: 'created', user: 'Totok Michael', timestamp: new Date().toISOString() }
      ]
    }
    setIssues(prev => [...prev, newIssue])
    addNotification({
      type: 'success',
      message: `Issue ${newIssue.id} created successfully`,
      timestamp: new Date().toISOString()
    })
    return newIssue
  }, [addNotification])

  const addComment = useCallback((issueId, comment) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        const newComment = {
          id: Date.now(),
          author: 'Totok Michael',
          text: comment,
          timestamp: new Date().toISOString()
        }
        return {
          ...issue,
          comments: [...(issue.comments || []), newComment],
          activities: [...(issue.activities || []), {
            id: Date.now(),
            type: 'commented',
            user: 'Totok Michael',
            timestamp: new Date().toISOString()
          }]
        }
      }
      return issue
    }))
  }, [])

  const addSubtask = useCallback((issueId, subtask) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        const newSubtask = {
          id: `SUB-${Date.now()}`,
          title: subtask.title,
          status: subtask.status || 'To Do',
          assignee: subtask.assignee || null
        }
        return {
          ...issue,
          subtasks: [...(issue.subtasks || []), newSubtask]
        }
      }
      return issue
    }))
  }, [])

  const logTime = useCallback((issueId, hours, description) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        return {
          ...issue,
          timeSpent: (issue.timeSpent || 0) + hours,
          activities: [...(issue.activities || []), {
            id: Date.now(),
            type: 'time_logged',
            user: 'Totok Michael',
            hours,
            description,
            timestamp: new Date().toISOString()
          }]
        }
      }
      return issue
    }))
  }, [])

  const addWatcher = useCallback((issueId, watcher) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        const watchers = issue.watchers || []
        if (!watchers.includes(watcher)) {
          return {
            ...issue,
            watchers: [...watchers, watcher]
          }
        }
      }
      return issue
    }))
  }, [])

  const addAttachment = useCallback((issueId, attachment) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        return {
          ...issue,
          attachments: [...(issue.attachments || []), attachment]
        }
      }
      return issue
    }))
  }, [])

  const addSprint = useCallback((sprint) => {
    const newSprint = {
      ...sprint,
      id: `sprint-${Date.now()}`,
      status: 'Planning'
    }
    setSprints(prev => [...prev, newSprint])
    return newSprint
  }, [])

  const updateSprint = useCallback((sprintId, updates) => {
    setSprints(prev => prev.map(sprint => 
      sprint.id === sprintId ? { ...sprint, ...updates } : sprint
    ))
  }, [])

  const addEpic = useCallback((epic) => {
    const newEpic = {
      ...epic,
      id: `epic-${Date.now()}`
    }
    setEpics(prev => [...prev, newEpic])
    return newEpic
  }, [])

  const updateIssue = useCallback((issueId, updates) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        const updated = { ...issue, ...updates }
        // Add activity log
        const activity = {
          id: Date.now(),
          type: 'updated',
          user: 'Totok Michael',
          timestamp: new Date().toISOString(),
          changes: updates
        }
        updated.activities = [...(updated.activities || []), activity]
        return updated
      }
      return issue
    }))
  }, [])

  const deleteIssue = useCallback((issueId) => {
    setIssues(prev => prev.filter(issue => issue.id !== issueId))
    addNotification({
      type: 'info',
      message: `Issue ${issueId} deleted`,
      timestamp: new Date().toISOString()
    })
  }, [addNotification])

  const bulkUpdateIssues = useCallback((issueIds, updates) => {
    setIssues(prev => prev.map(issue => 
      issueIds.includes(issue.id) ? { ...issue, ...updates } : issue
    ))
    addNotification({
      type: 'success',
      message: `Updated ${issueIds.length} issues`,
      timestamp: new Date().toISOString()
    })
  }, [addNotification])

  const saveView = useCallback((view) => {
    setSavedViews(prev => [...prev, { ...view, id: Date.now() }])
  }, [])

  const addReminder = useCallback((reminder) => {
    const newReminder = {
      ...reminder,
      id: `reminder-${Date.now()}`
    }
    setReminders(prev => [...prev, newReminder])
    return newReminder
  }, [])

  const value = {
    issues,
    sprints,
    epics,
    reminders,
    teamMembers,
    selectedIssue,
    setSelectedIssue,
    notifications,
    savedViews,
    addIssue,
    updateIssue,
    deleteIssue,
    addComment,
    addSubtask,
    logTime,
    addWatcher,
    addAttachment,
    addSprint,
    updateSprint,
    addEpic,
    addReminder,
    addNotification,
    saveView,
    bulkUpdateIssues
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

