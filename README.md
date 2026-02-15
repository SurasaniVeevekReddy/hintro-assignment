# Task Board Application

A modern, feature-rich task management application built with Next.js, React, TypeScript, and Tailwind CSS. This application provides a beautiful kanban-style board with drag-and-drop functionality, complete task management, and activity tracking.

![Task Board](https://img.shields.io/badge/Next.js-14.1-black?style=flat&logo=next.js)
![React](https://img.shields.io/badge/React-18.2-blue?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat&logo=tailwind-css)

## 🎯 Features

### Authentication
- **Static Login System** with hardcoded credentials
  - Email: `intern@demo.com`
  - Password: `intern123`
- **Remember Me** functionality using localStorage
- **Protected Routes** - redirects unauthorized users to login
- **Logout** capability with confirmation
- Beautiful, modern login UI with gradient background

### Task Management
- **Three Fixed Columns**: Todo, Doing, Done
- **Comprehensive Task Properties**:
  - Title (required)
  - Description (optional)
  - Priority (low, medium, high)
  - Due Date (optional)
  - Multiple Tags
  - Created timestamp
- **Full CRUD Operations**:
  - Create new tasks
  - Edit existing tasks
  - Delete tasks with confirmation
  - Move tasks between columns

### Drag & Drop
- **Smooth drag-and-drop** functionality using `react-beautiful-dnd`
- Visual feedback during dragging
- Works across all columns
- Automatic state updates

### Search, Filter & Sort
- **Search**: Find tasks by title (real-time)
- **Filter**: Filter by priority (all, low, medium, high)
- **Sort**: Sort by due date (empty dates appear last)
- All operations work together seamlessly

### Activity Log
- **Real-time tracking** of all task actions:
  - Task created
  - Task edited
  - Task moved between columns
  - Task deleted
- **Timestamp** for each activity
- **Sliding panel** interface
- Keeps last 50 activities

### Data Persistence
- **localStorage** integration for data persistence
- Board state survives page refreshes
- Safe handling of missing/corrupt data
- **Reset Board** option with confirmation

### UI/UX
- **Responsive Design** - works on mobile, tablet, and desktop
- **Modern UI** with Tailwind CSS
- **Color-coded priorities** (red: high, orange: medium, green: low)
- **Overdue indicators** for tasks past due date
- **Empty states** for better user experience
- **Loading states** for smooth transitions
- **Toast-style notifications** via activity log

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Extract the ZIP file** or clone the repository

2. **Navigate to the project directory**:
   ```bash
   cd task-board-app
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   or
   ```bash
   yarn dev
   ```

5. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

6. **Login with demo credentials**:
   - Email: `intern@demo.com`
   - Password: `intern123`

### Building for Production

```bash
npm run build
npm start
```

## 🧪 Running Tests

The project includes comprehensive tests for utilities and components.

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Test Coverage
- ✅ Storage utilities (localStorage operations)
- ✅ Task filtering by priority
- ✅ Task sorting by due date
- ✅ Task search functionality
- ✅ TaskModal component validation
- ✅ ActivityLogPanel rendering

## 📁 Project Structure

```
task-board-app/
├── app/
│   ├── board/
│   │   └── page.tsx          # Main task board page
│   ├── login/
│   │   └── page.tsx          # Login page
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home redirect page
├── components/
│   ├── ActivityLogPanel.tsx  # Activity log sidebar
│   ├── Header.tsx             # Board header with controls
│   ├── TaskCard.tsx           # Individual task card
│   ├── TaskColumn.tsx         # Kanban column
│   └── TaskModal.tsx          # Create/Edit task modal
├── types/
│   └── index.ts               # TypeScript type definitions
├── utils/
│   └── storage.ts             # Storage utilities
├── __tests__/
│   ├── ActivityLogPanel.test.tsx
│   ├── TaskModal.test.tsx
│   └── utils.test.ts
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🏗️ Technical Implementation

### State Management
- **React Hooks** (useState, useEffect) for component state
- **localStorage** for persistent storage
- **Centralized state** in main Board component
- **Prop drilling** for component communication (suitable for app size)

### Component Architecture
- **Modular components** with single responsibility
- **Reusable components** (TaskCard, TaskColumn)
- **Type-safe props** with TypeScript interfaces
- **Client components** for interactivity

### Form Validation
- **Required field validation** (title)
- **Real-time error display**
- **Enter key support** for tag addition
- **Trim whitespace** from inputs

### Code Quality
- **TypeScript** for type safety
- **ESLint** for code linting
- **Consistent formatting**
- **Descriptive variable names**
- **Clear component structure**

## 🎨 Design Decisions

### Why Next.js?
- Modern React framework with great developer experience
- Built-in routing system
- Easy deployment
- Server and client components
- Optimized production builds

### Why Tailwind CSS?
- Rapid UI development
- Consistent design system
- Small bundle size
- Responsive utilities
- Easy customization

### Why react-beautiful-dnd?
- Smooth drag-and-drop animations
- Accessible by default
- Battle-tested library
- Great TypeScript support

### Why localStorage?
- Simple client-side persistence
- No backend needed
- Instant read/write
- Good browser support
- Meets assignment requirements

## 🚀 Deployment

This application can be deployed to various platforms:

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `.next` folder

### Static Export
```bash
# Add to next.config.js:
# output: 'export'

npm run build
```

## 🔐 Security Notes

- This is a demo application with hardcoded credentials
- In production, use proper authentication (JWT, OAuth, etc.)
- Implement server-side validation
- Use environment variables for sensitive data
- Add HTTPS in production

## 📝 Future Enhancements

Potential features for future versions:
- Backend API integration
- User registration and authentication
- Task assignments to team members
- File attachments
- Task comments
- Email notifications
- Task templates
- Dark mode
- Export/Import tasks
- Subtasks
- Calendar view
- Time tracking

## 🐛 Known Issues

- Drag-and-drop may not work on some mobile browsers (known react-beautiful-dnd limitation)
- localStorage has size limitations (~5-10MB per domain)

## 📄 License

This project is created for educational purposes as part of a frontend internship assignment.

## 👤 Author

Created as part of Frontend Internship Assignment

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- react-beautiful-dnd for drag-and-drop functionality
- Lucide React for beautiful icons

---

**Demo Credentials**
- Email: `intern@demo.com`
- Password: `intern123`

For any questions or issues, please refer to the documentation above or check the inline code comments.
