'use client'

import { Task } from '@/types'
import { Draggable } from 'react-beautiful-dnd'
import { Calendar, Edit2, Trash2, AlertCircle } from 'lucide-react'
import { formatDate, isOverdue } from '@/utils/storage'

interface TaskCardProps {
  task: Task
  index: number
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}

export default function TaskCard({ task, index, onEdit, onDelete }: TaskCardProps) {
  const getPriorityColor = () => {
    switch (task.priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300'
      case 'medium':
        return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'low':
        return 'bg-green-100 text-green-800 border-green-300'
    }
  }

  const getPriorityDot = () => {
    switch (task.priority) {
      case 'high':
        return 'bg-red-500'
      case 'medium':
        return 'bg-orange-500'
      case 'low':
        return 'bg-green-500'
    }
  }

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-lg shadow-md border border-slate-200 p-4 cursor-grab active:cursor-grabbing transition-all hover:shadow-lg ${
            snapshot.isDragging ? 'shadow-2xl ring-2 ring-primary-400' : ''
          }`}
        >
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-slate-800 flex-1 line-clamp-2">{task.title}</h3>
            <div className={`w-3 h-3 rounded-full ${getPriorityDot()} flex-shrink-0 ml-2 mt-1`}></div>
          </div>

          {task.description && (
            <p className="text-sm text-slate-600 mb-3 line-clamp-2">{task.description}</p>
          )}

          <div className="flex flex-wrap gap-2 mb-3">
            <span className={`text-xs px-2 py-1 rounded border ${getPriorityColor()}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
            {task.tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-700 border border-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {task.dueDate && (
            <div className={`flex items-center gap-1 text-xs mb-3 ${
              isOverdue(task.dueDate) && task.status !== 'done'
                ? 'text-red-600 font-medium'
                : 'text-slate-600'
            }`}>
              {isOverdue(task.dueDate) && task.status !== 'done' ? (
                <AlertCircle className="w-3 h-3" />
              ) : (
                <Calendar className="w-3 h-3" />
              )}
              <span>Due: {formatDate(task.dueDate)}</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-slate-200">
            <span className="text-xs text-slate-500">
              Created {formatDate(task.createdAt)}
            </span>
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onEdit(task)
                }}
                className="p-1 hover:bg-slate-100 rounded transition"
                title="Edit task"
              >
                <Edit2 className="w-4 h-4 text-slate-600" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  if (window.confirm('Are you sure you want to delete this task?')) {
                    onDelete(task.id)
                  }
                }}
                className="p-1 hover:bg-red-100 rounded transition"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  )
}
