import { useState } from 'react'
import { Search, HelpCircle, Book, MessageCircle, FileText, Video, Mail, ExternalLink } from 'lucide-react'

const Help = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All Topics', icon: Book },
    { id: 'getting-started', label: 'Getting Started', icon: HelpCircle },
    { id: 'issues', label: 'Issues & Tasks', icon: FileText },
    { id: 'sprints', label: 'Sprints', icon: MessageCircle },
    { id: 'calendar', label: 'Calendar', icon: Video },
    { id: 'team', label: 'Team Management', icon: Mail }
  ]

  const helpArticles = [
    {
      id: 1,
      title: 'Getting Started with Task 21',
      category: 'getting-started',
      description: 'Learn the basics of Task 21 and how to navigate the platform',
      content: 'Task 21 is a comprehensive project management platform designed to help teams collaborate effectively...'
    },
    {
      id: 2,
      title: 'Creating and Managing Issues',
      category: 'issues',
      description: 'Step-by-step guide to creating, assigning, and tracking issues',
      content: 'Issues are the building blocks of your project. Learn how to create, assign, and track them effectively...'
    },
    {
      id: 3,
      title: 'Setting Up Sprints',
      category: 'sprints',
      description: 'How to plan and execute sprints for agile development',
      content: 'Sprints help you organize work into manageable time-boxed periods. Here\'s how to set them up...'
    },
    {
      id: 4,
      title: 'Using the Calendar View',
      category: 'calendar',
      description: 'View all your tasks and deadlines in calendar format',
      content: 'The calendar view provides a visual representation of all your scheduled tasks and deadlines...'
    },
    {
      id: 5,
      title: 'Team Collaboration Features',
      category: 'team',
      description: 'Collaborate with your team members effectively',
      content: 'Task 21 offers several features to help teams collaborate: comments, mentions, assignments...'
    },
    {
      id: 6,
      title: 'Kanban Board Guide',
      category: 'issues',
      description: 'Master the Kanban board for visual task management',
      content: 'The Kanban board allows you to visualize your workflow by dragging and dropping issues...'
    },
    {
      id: 7,
      title: 'Understanding Analytics',
      category: 'getting-started',
      description: 'Make data-driven decisions with analytics',
      content: 'Analytics provide insights into your team\'s performance and project progress...'
    },
    {
      id: 8,
      title: 'Priority Levels Explained',
      category: 'issues',
      description: 'How to effectively use priority levels',
      content: 'Priority levels help you focus on what matters most. Learn when to use each level...'
    }
  ]

  const faqs = [
    {
      question: 'How do I create a new issue?',
      answer: 'Click the "Create Issue" button in the Kanban board, Backlog, or Calendar view. Fill in the required fields and click "Create Issue".'
    },
    {
      question: 'Can I assign multiple people to an issue?',
      answer: 'Currently, each issue can have one assignee. However, you can add watchers to keep multiple team members informed.'
    },
    {
      question: 'How do sprints work?',
      answer: 'Sprints are time-boxed periods (typically 1-4 weeks) where teams work on a set of issues. Create a sprint, add issues to it, and track progress with burndown charts.'
    },
    {
      question: 'What are story points?',
      answer: 'Story points are a unit of measure for estimating the effort required to complete an issue. They help teams plan and track velocity.'
    },
    {
      question: 'How do I export my data?',
      answer: 'Go to Settings > Data Management and click "Export Data" to download your issues, sprints, and other data in JSON format.'
    },
    {
      question: 'Can I integrate with other tools?',
      answer: 'Yes! Task 21 supports integrations with GitHub, Slack, and Google Calendar. Go to Settings > Integrations to connect.'
    }
  ]

  const filteredArticles = helpArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Help Center</h1>
        <p className="text-gray-600">Find answers and learn how to use Task 21</p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for help articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-lg"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-3">
          {categories.map(category => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{category.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Help Articles */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Help Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredArticles.map(article => (
            <div
              key={article.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Book className="text-primary-600" size={20} />
                </div>
                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                  {categories.find(c => c.id === article.category)?.label}
                </span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">{article.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{article.description}</p>
              <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1">
                Read More
                <ExternalLink size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <HelpCircle className="text-primary-600" size={16} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">Still need help?</h2>
            <p className="text-primary-100">Our support team is here to assist you</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white text-primary-600 rounded-lg hover:bg-gray-100 font-medium transition-colors">
              <Mail size={18} />
              Email Support
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-white rounded-lg hover:bg-primary-900 font-medium transition-colors">
              <MessageCircle size={18} />
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Help

