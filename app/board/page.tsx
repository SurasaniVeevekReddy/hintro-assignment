'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Task, ActivityLog, Priority, TaskStatus, BoardState } from '@/types'
import { storage, generateId, sortTasksByDueDate, filterTasksByPriority, searchTasks } from '@/utils/storage'
import { DragDropContext, DropResult } from 'react-beautiful-dnd'
import Header from '@/components/Header'
import TaskColumn from '@/components/TaskColumn'
import TaskModal from '@/components/TaskModal'
import ActivityLogPanel from '@/components/ActivityLogPanel'
import { Plus } from 'lucide-react'

export default function BoardPage() {
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([])
  const [activityLog, setActivityLog] = useState<ActivityLog[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [sortByDate, setSortByDate] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [showActivityLog, setShowActivityLog] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    if (isAuthenticated !== 'true') {
      router.push('/login')
      return
    }

    const data = storage.get()
    setTasks(data.tasks)
    setActivityLog(data.activityLog)
    setIsLoading(false)
  }, [router])

  useEffect(() => {
    if (!isLoading) {
      storage.set({ tasks, activityLog })
    }
  }, [tasks, activityLog, isLoading])

  const addActivity = (action: ActivityLog['action'], taskTitle: string, details?: string) => {
    const newActivity: ActivityLog = {
      id: generateId(),
      action,
      taskTitle,
      timestamp: new Date().toISOString(),
      details,
    }
    setActivityLog(prev => [newActivity, ...prev].slice(0, 50)) // Keep last 50 activities
  }

  const handleCreateTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'status'>) => {
    const newTask: Task = {
      ...taskData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      status: 'todo',
    }
    setTasks(prev => [...prev, newTask])
    addActivity('created', newTask.title)
    setIsModalOpen(false)
  }

  const handleUpdateTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'status'>) => {
    if (!editingTask) return
    
    const updatedTask: Task = {
      ...editingTask,
      ...taskData,
    }
    
    setTasks(prev => prev.map(task => task.id === editingTask.id ? updatedTask : task))
    addActivity('edited', updatedTask.title)
    setEditingTask(null)
    setIsModalOpen(false)
  }

  const handleDeleteTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId)
    if (task) {
      setTasks(prev => prev.filter(t => t.id !== taskId))
      addActivity('deleted', task.title)
    }
  }

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result

    if (!destination) return
    if (source.droppableId === destination.droppableId && source.index === destination.index) return

    const task = tasks.find(t => t.id === draggableId)
    if (!task) return

    const newStatus = destination.droppableId as TaskStatus
    
    if (task.status !== newStatus) {
      setTasks(prev => prev.map(t => 
        t.id === draggableId ? { ...t, status: newStatus } : t
      ))
      
      const statusNames = { todo: 'To Do', doing: 'Doing', done: 'Done' }
      addActivity('moved', task.title, `from ${statusNames[task.status]} to ${statusNames[newStatus]}`)
    }
  }

  const handleResetBoard = () => {
    if (window.confirm('Are you sure you want to reset the board? This will delete all tasks and activity logs.')) {
      setTasks([])
      setActivityLog([])
      storage.clear()
    }
  }

  const getFilteredTasks = (status: TaskStatus): Task[] => {
    let filtered = tasks.filter(task => task.status === status)
    
    if (searchQuery) {
      filtered = searchTasks(filtered, searchQuery)
    }
    
    if (priorityFilter !== 'all') {
      filtered = filterTasksByPriority(filtered, priorityFilter)
    }
    
    if (sortByDate) {
      filtered = sortTasksByDueDate(filtered)
    }
    
    return filtered
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        sortByDate={sortByDate}
        setSortByDate={setSortByDate}
        onResetBoard={handleResetBoard}
        onToggleActivityLog={() => setShowActivityLog(!showActivityLog)}
        showActivityLog={showActivityLog}
      />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Task Board</h1>
            <p className="text-slate-600 mt-1">
              {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} total
            </p>
          </div>
          <button
            onClick={() => {
              setEditingTask(null)
              setIsModalOpen(true)
            }}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg shadow-lg transition"
          >
            <Plus className="w-5 h-5" />
            Add Task
          </button>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TaskColumn
              title="To Do"
              status="todo"
              tasks={getFilteredTasks('todo')}
              onEdit={(task) => {
                setEditingTask(task)
                setIsModalOpen(true)
              }}
              onDelete={handleDeleteTask}
            />
            <TaskColumn
              title="Doing"
              status="doing"
              tasks={getFilteredTasks('doing')}
              onEdit={(task) => {
                setEditingTask(task)
                setIsModalOpen(true)
              }}
              onDelete={handleDeleteTask}
            />
            <TaskColumn
              title="Done"
              status="done"
              tasks={getFilteredTasks('done')}
              onEdit={(task) => {
                setEditingTask(task)
                setIsModalOpen(true)
              }}
              onDelete={handleDeleteTask}
            />
          </div>
        </DragDropContext>
      </div>

      {isModalOpen && (
        <TaskModal
          task={editingTask}
          onClose={() => {
            setIsModalOpen(false)
            setEditingTask(null)
          }}
          onSave={editingTask ? handleUpdateTask : handleCreateTask}
        />
      )}

      {showActivityLog && (
        <ActivityLogPanel
          activities={activityLog}
          onClose={() => setShowActivityLog(false)}
        />
      )}
    </div>
  )
}
