# Task 21 - Project Management Application

A modern, responsive project management platform built with React and Tailwind CSS, featuring advanced Jira-like capabilities.

## Features

- 📊 **Advanced Dashboard** - Comprehensive analytics, metrics, and real-time insights
- 📈 **Project Analytics** - Interactive charts showing issues by type, priority, and creation trends
- 🎯 **Kanban Board** - Drag-and-drop board with swimlanes, filters, and bulk operations
- 📋 **Backlog Management** - Prioritized backlog with sprint planning capabilities
- 🏃 **Sprint Planning** - Create sprints, track burndown charts, and monitor velocity
- 🎫 **Issue Management** - Create issues with types, priorities, story points, labels, and assignments
- 💬 **Comments & Activity Feed** - Track all changes and discussions on issues
- 👥 **Team Collaboration** - Track team member tasks and status
- ⏱️ **Time Tracking** - Log time spent on issues with detailed tracking
- 📎 **Attachments & Subtasks** - Add files and break down issues into subtasks
- 👀 **Watchers** - Follow issues to stay updated
- 🔔 **Notifications** - Real-time notifications for important events
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🔍 **Advanced Search & Filters** - Powerful search and filtering capabilities
- 📊 **Burndown Charts** - Track sprint progress with ideal vs actual burndown
- 🎨 **Epic Management** - Group related issues into epics

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Recharts** - Chart library
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── dashboard/
│   │   ├── OverviewCards.jsx
│   │   ├── ProjectAnalytics.jsx
│   │   ├── AdvancedAnalytics.jsx
│   │   ├── VelocityChart.jsx
│   │   ├── Reminders.jsx
│   │   ├── TeamCollaboration.jsx
│   │   ├── ProjectProgress.jsx
│   │   ├── ProjectList.jsx
│   │   └── TimeTracker.jsx
│   ├── boards/
│   │   └── KanbanBoard.jsx
│   ├── backlog/
│   │   └── Backlog.jsx
│   ├── sprints/
│   │   └── Sprints.jsx
│   ├── issues/
│   │   ├── IssueModal.jsx
│   │   ├── IssueCard.jsx
│   │   └── IssueDetail.jsx
│   ├── Sidebar.jsx
│   ├── Header.jsx
│   ├── Dashboard.jsx
│   └── NotificationCenter.jsx
├── context/
│   └── AppContext.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Features in Detail

### Advanced Dashboard
- Real-time metrics: Total Issues, Completed, In Progress, Overdue
- Advanced analytics with charts for issues by type and priority
- Sprint burndown charts with velocity tracking
- Quick stats and overview cards

### Kanban Board
- Drag-and-drop functionality to move issues between columns
- Status columns: To Do, In Progress, In Review, Done
- Advanced filters: All, My Issues, Unassigned, In Sprint
- Search functionality
- Issue cards with priority indicators, story points, and comments

### Backlog Management
- Prioritized backlog view sorted by priority
- Create issues directly from backlog
- Sprint creation from backlog
- Filters: All, Unassigned, High Priority
- Drag-to-reorder capabilities

### Sprint Planning
- Create and manage sprints with goals and dates
- Active sprint dashboard with:
  - Progress percentage
  - Story points tracking (total/completed)
  - Issue count and assignment stats
  - Sprint goal display
- Burndown charts showing ideal vs actual velocity
- Sprint retrospective capabilities

### Issue Management
- Create issues with comprehensive metadata:
  - Types: Task, Bug, Story, Epic
  - Priority levels: Critical, High, Medium, Low
  - Assignee selection
  - Story points estimation
  - Labels/tags
  - Sprint assignment
  - Epic grouping
  - Due dates
- Issue detail view with:
  - Full issue information
  - Comments and discussions
  - Activity feed
  - Status change tracking
  - Assignee management
  - Subtasks support
  - Time tracking
  - Attachments
  - Watchers

### Advanced Features
- **Notifications System** - Real-time toast notifications for actions
- **Bulk Operations** - Update multiple issues at once
- **Advanced Search** - Search across all issue fields
- **Saved Views** - Save and reuse filter configurations
- **Activity Logging** - Complete audit trail of all changes
- **Time Tracking** - Log hours spent on issues
- **Dependencies** - Link related issues
- **Watchers** - Follow issues to stay updated

## Responsive Design

The application is fully responsive and adapts to different screen sizes:
- **Desktop**: Full sidebar and multi-column layout
- **Tablet**: Collapsible sidebar with optimized layout
- **Mobile**: Stacked layout with mobile-friendly navigation

## License

MIT

