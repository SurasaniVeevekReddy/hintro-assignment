import { BoardState, Task, ActivityLog } from '@/types'

const STORAGE_KEY = 'taskBoardData'

export const storage = {
  get: (): BoardState => {
    if (typeof window === 'undefined') {
      return { tasks: [], activityLog: [] }
    }
    
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (data) {
        return JSON.parse(data)
      }
    } catch (error) {
      console.error('Error reading from localStorage:', error)
    }
    
    return { tasks: [], activityLog: [] }
  },

  set: (data: BoardState): void => {
    if (typeof window === 'undefined') return
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('Error writing to localStorage:', error)
    }
  },

  clear: (): void => {
    if (typeof window === 'undefined') return
    
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('Error clearing localStorage:', error)
    }
  },
}

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export const sortTasksByDueDate = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0
    if (!a.dueDate) return 1
    if (!b.dueDate) return -1
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  })
}

export const filterTasksByPriority = (tasks: Task[], priority: string): Task[] => {
  if (priority === 'all') return tasks
  return tasks.filter(task => task.priority === priority)
}

export const searchTasks = (tasks: Task[], query: string): Task[] => {
  if (!query.trim()) return tasks
  const lowerQuery = query.toLowerCase()
  return tasks.filter(task => 
    task.title.toLowerCase().includes(lowerQuery)
  )
}

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

export const isOverdue = (dueDate?: string): boolean => {
  if (!dueDate) return false
  return new Date(dueDate) < new Date()
}
