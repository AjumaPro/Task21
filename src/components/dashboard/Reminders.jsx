import { Video } from 'lucide-react'

const Reminders = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Reminders</h2>
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Meeting with Arc Company</h3>
        <p className="text-gray-600">Time: 02.00 pm - 04.00 pm</p>
      </div>
      <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
        <Video size={20} />
        Start Meeting
      </button>
    </div>
  )
}

export default Reminders

