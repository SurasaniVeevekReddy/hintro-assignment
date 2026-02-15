export type Priority = 'low' | 'medium' | 'high'
export type TaskStatus = 'todo' | 'doing' | 'done'

export interface Task {
  id: string
  title: string
  description?: string
  priority: Priority
  dueDate?: string
  tags: string[]
  status: TaskStatus
  createdAt: string
}

export interface ActivityLog {
  id: string
  action: 'created' | 'edited' | 'moved' | 'deleted'
  taskTitle: string
  timestamp: string
  details?: string
}

export interface BoardState {
  tasks: Task[]
  activityLog: ActivityLog[]
}
