import { useState, useEffect } from 'react'
import { AppProvider } from './context/AppContext'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import KanbanBoard from './components/boards/KanbanBoard'
import Backlog from './components/backlog/Backlog'
import Sprints from './components/sprints/Sprints'
import Calendar from './components/calendar/Calendar'
import Analytics from './components/analytics/Analytics'
import Team from './components/team/Team'
import Settings from './components/settings/Settings'
import Help from './components/help/Help'
import Packages from './components/packages/Packages'
import Billing from './components/billing/Billing'
import Tasks from './components/tasks/Tasks'
import Login from './components/auth/Login'
import SignUp from './components/auth/SignUp'
import NotificationCenter from './components/NotificationCenter'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [authMode, setAuthMode] = useState('login') // login, signup
  const [user, setUser] = useState(null)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false)
      } else {
        setSidebarOpen(true)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    setCurrentPage('dashboard')
  }

  const handleSignUp = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    setCurrentPage('dashboard')
  }

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      setIsAuthenticated(false)
      setUser(null)
      setCurrentPage('dashboard')
    }
  }

  // Show auth pages if not authenticated
  if (!isAuthenticated) {
    if (authMode === 'login') {
      return <Login onLogin={handleLogin} />
    }
    return <SignUp onSignUp={handleSignUp} />
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'kanban':
        return <KanbanBoard />
      case 'backlog':
        return <Backlog />
      case 'sprints':
        return <Sprints />
      case 'calendar':
        return <Calendar />
      case 'analytics':
        return <Analytics />
      case 'team':
        return <Team />
      case 'tasks':
        return <Tasks />
      case 'settings':
        return <Settings setCurrentPage={setCurrentPage} />
      case 'help':
        return <Help />
      case 'packages':
        return <Packages />
      case 'billing':
        return <Billing />
      case 'logout':
        handleLogout()
        return <Dashboard />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar 
          isOpen={sidebarOpen} 
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
        <div className="flex-1 flex flex-col overflow-hidden transition-all duration-300">
          <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6">
            {renderPage()}
          </main>
        </div>
        <NotificationCenter />
      </div>
    </AppProvider>
  )
}

export default App
