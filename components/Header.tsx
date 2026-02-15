'use client'

import { useRouter } from 'next/navigation'
import { Search, Filter, LogOut, Calendar, History, RotateCcw } from 'lucide-react'

interface HeaderProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
  priorityFilter: string
  setPriorityFilter: (priority: string) => void
  sortByDate: boolean
  setSortByDate: (sort: boolean) => void
  onResetBoard: () => void
  onToggleActivityLog: () => void
  showActivityLog: boolean
}

export default function Header({
  searchQuery,
  setSearchQuery,
  priorityFilter,
  setPriorityFilter,
  sortByDate,
  setSortByDate,
  onResetBoard,
  onToggleActivityLog,
  showActivityLog,
}: HeaderProps) {
  const router = useRouter()

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('isAuthenticated')
      router.push('/login')
    }
  }

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks..."
                className="w-full md:w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-600" />
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              >
                <option value="all">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <button
              onClick={() => setSortByDate(!sortByDate)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                sortByDate
                  ? 'bg-primary-100 text-primary-700 border border-primary-300'
                  : 'bg-slate-100 text-slate-700 border border-slate-300'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span className="text-sm">Sort by Date</span>
            </button>

            <button
              onClick={onToggleActivityLog}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                showActivityLog
                  ? 'bg-primary-100 text-primary-700 border border-primary-300'
                  : 'bg-slate-100 text-slate-700 border border-slate-300'
              }`}
            >
              <History className="w-4 h-4" />
              <span className="text-sm hidden md:inline">Activity</span>
            </button>

            <button
              onClick={onResetBoard}
              className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition border border-slate-300"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-sm hidden md:inline">Reset</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition border border-red-300"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
