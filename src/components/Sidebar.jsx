import { 
  LayoutDashboard, 
  ClipboardList, 
  Calendar, 
  BarChart3, 
  Users, 
  Settings, 
  HelpCircle, 
  LogOut,
  Smartphone,
  Columns,
  List,
  Play
} from 'lucide-react'

const Sidebar = ({ isOpen, onToggle, currentPage, setCurrentPage }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
    { icon: Columns, label: 'Kanban Board', id: 'kanban' },
    { icon: List, label: 'Backlog', id: 'backlog' },
    { icon: Play, label: 'Sprints', id: 'sprints' },
    { icon: ClipboardList, label: 'Tasks', id: 'tasks', badge: '12+' },
    { icon: Calendar, label: 'Calendar', id: 'calendar' },
    { icon: BarChart3, label: 'Analytics', id: 'analytics' },
    { icon: Users, label: 'Team', id: 'team' },
  ]

  const generalItems = [
    { icon: Settings, label: 'Settings', id: 'settings' },
    { icon: HelpCircle, label: 'Help', id: 'help' },
    { icon: LogOut, label: 'Logout', id: 'logout' },
  ]

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'} fixed lg:relative h-full z-50 transform ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
          <div className="w-5 h-5 border-2 border-white rounded-sm relative">
            <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white rounded-sm"></div>
          </div>
        </div>
        {isOpen && <span className="text-xl font-semibold text-gray-800">Task 21</span>}
      </div>

      {/* Menu Section */}
      <div className="flex-1 px-4">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
          {isOpen && 'Menu'}
        </div>
        <nav className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            return (
              <div
                key={index}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={20} />
                {isOpen && (
                  <>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="bg-primary-600 text-white text-xs px-2 py-0.5 rounded">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </div>
            )
          })}
        </nav>

        {/* General Section */}
        <div className="mt-8">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">
            {isOpen && 'General'}
          </div>
          <nav className="space-y-1">
            {generalItems.map((item, index) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              return (
                <div
                  key={index}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer text-gray-600 hover:bg-gray-50 transition-colors ${
                    isActive ? 'bg-primary-50 text-primary-600 border-l-4 border-primary-600' : ''
                  }`}
                >
                  <Icon size={20} />
                  {isOpen && <span>{item.label}</span>}
                </div>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Mobile App Download Card */}
      {isOpen && (
        <div className="mx-4 mb-4 bg-primary-800 rounded-lg p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Smartphone size={20} />
            <h3 className="font-semibold">Download our Mobile App</h3>
          </div>
          <p className="text-sm text-primary-200 mb-3">Get easy in another way.</p>
          <button className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg text-sm font-medium transition-colors">
            Download
          </button>
        </div>
      )}
      </div>
    </>
  )
}

export default Sidebar

