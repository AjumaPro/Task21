import { useState } from 'react'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { Plus, Filter, Search, MoreVertical } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import IssueModal from '../issues/IssueModal'
import IssueCard from '../issues/IssueCard'
import IssueDetail from '../issues/IssueDetail'

const KanbanBoard = () => {
  const { issues, updateIssue } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const columns = [
    { id: 'To Do', title: 'To Do', color: 'bg-gray-100' },
    { id: 'In Progress', title: 'In Progress', color: 'bg-yellow-100' },
    { id: 'In Review', title: 'In Review', color: 'bg-blue-100' },
    { id: 'Done', title: 'Done', color: 'bg-green-100' }
  ]

  const filteredIssues = issues.filter(issue => {
    const matchesFilter = filter === 'all' || 
      (filter === 'my' && issue.assignee === 'Totok Michael') ||
      (filter === 'unassigned' && !issue.assignee) ||
      (filter === 'sprint' && issue.sprint)
    
    const matchesSearch = !searchQuery || 
      issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.description?.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const getIssuesByStatus = (status) => {
    return filteredIssues.filter(issue => issue.status === status)
  }

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result

    if (!destination) return

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return
    }

    const newStatus = destination.droppableId
    updateIssue(draggableId, { 
      status: newStatus,
      activities: [
        ...(issues.find(i => i.id === draggableId)?.activities || []),
        {
          id: Date.now(),
          type: 'status_changed',
          user: 'Totok Michael',
          from: source.droppableId,
          to: newStatus,
          timestamp: new Date().toISOString()
        }
      ]
    })
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Kanban Board</h1>
            <p className="text-gray-600">Drag and drop issues to change their status</p>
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

        {/* Filters and Search */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search issues..."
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
              onClick={() => setFilter('my')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'my' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              My Issues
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
              onClick={() => setFilter('sprint')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'sprint' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              In Sprint
            </button>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map((column) => (
            <div key={column.id} className="flex flex-col">
              <div className={`${column.color} px-4 py-3 rounded-t-lg border-b border-gray-200`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">
                    {column.title}
                  </h3>
                  <span className="bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-600">
                    {getIssuesByStatus(column.id).length}
                  </span>
                </div>
              </div>
              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex-1 min-h-[400px] p-3 bg-gray-50 rounded-b-lg transition-colors ${
                      snapshot.isDraggingOver ? 'bg-gray-100' : ''
                    }`}
                  >
                    {getIssuesByStatus(column.id).map((issue, index) => (
                      <Draggable
                        key={issue.id}
                        draggableId={issue.id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`mb-3 ${snapshot.isDragging ? 'opacity-50' : ''}`}
                          >
                            <IssueCard
                              issue={issue}
                              onClick={() => {
                                setSelectedIssue(issue)
                                setIsDetailOpen(true)
                              }}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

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

export default KanbanBoard

