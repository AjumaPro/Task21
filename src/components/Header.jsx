import { Search, Bell, Mail, Menu } from 'lucide-react'

const Header = ({ onMenuToggle }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 -ml-2 text-gray-600 hover:text-gray-800"
        >
          <Menu size={24} />
        </button>

        {/* Search Bar */}
        <div className="flex items-center gap-2 lg:gap-4 flex-1 max-w-2xl ml-2 lg:ml-0">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search task"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            />
          </div>
          <div className="hidden sm:block px-3 py-1.5 bg-gray-100 rounded-lg text-sm text-gray-600">
            ⌘ F
          </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2 lg:gap-4">
          <Mail className="hidden sm:block text-gray-600 cursor-pointer hover:text-gray-800" size={20} />
          <Bell className="hidden sm:block text-gray-600 cursor-pointer hover:text-gray-800" size={20} />
          <div className="flex items-center gap-2 lg:gap-3">
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold text-sm lg:text-base">
              TM
            </div>
            <div className="hidden lg:block">
              <div className="text-sm font-medium text-gray-800">Totok Michael</div>
              <div className="text-xs text-gray-500">tmichael20@mail.com</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

