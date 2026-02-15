'use client'

import { Task, TaskStatus } from '@/types'
import { Droppable } from 'react-beautiful-dnd'
import TaskCard from './TaskCard'

interface TaskColumnProps {
  title: string
  status: TaskStatus
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}

export default function TaskColumn({ title, status, tasks, onEdit, onDelete }: TaskColumnProps) {
  const getColumnColor = () => {
    switch (status) {
      case 'todo':
        return 'border-yellow-300 bg-yellow-50'
      case 'doing':
        return 'border-blue-300 bg-blue-50'
      case 'done':
        return 'border-green-300 bg-green-50'
    }
  }

  const getHeaderColor = () => {
    switch (status) {
      case 'todo':
        return 'bg-yellow-500'
      case 'doing':
        return 'bg-blue-500'
      case 'done':
        return 'bg-green-500'
    }
  }

  return (
    <div className={`rounded-xl border-2 ${getColumnColor()} overflow-hidden`}>
      <div className={`${getHeaderColor()} px-4 py-3 flex items-center justify-between`}>
        <h2 className="font-semibold text-white text-lg">{title}</h2>
        <span className="bg-white/30 text-white text-sm font-medium px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`p-4 space-y-3 min-h-[calc(100vh-300px)] transition-colors ${
              snapshot.isDraggingOver ? 'bg-primary-50' : ''
            }`}
          >
            {tasks.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <p className="text-sm">No tasks yet</p>
              </div>
            ) : (
              tasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}
