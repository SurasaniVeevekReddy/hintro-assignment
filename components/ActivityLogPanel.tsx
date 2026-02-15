'use client'

import { ActivityLog } from '@/types'
import { X, Plus, Edit2, Trash2, MoveRight } from 'lucide-react'
import { formatDate } from '@/utils/storage'

interface ActivityLogPanelProps {
  activities: ActivityLog[]
  onClose: () => void
}

export default function ActivityLogPanel({ activities, onClose }: ActivityLogPanelProps) {
  const getActivityIcon = (action: ActivityLog['action']) => {
    switch (action) {
      case 'created':
        return <Plus className="w-4 h-4 text-green-600" />
      case 'edited':
        return <Edit2 className="w-4 h-4 text-blue-600" />
      case 'moved':
        return <MoveRight className="w-4 h-4 text-orange-600" />
      case 'deleted':
        return <Trash2 className="w-4 h-4 text-red-600" />
    }
  }

  const getActivityColor = (action: ActivityLog['action']) => {
    switch (action) {
      case 'created':
        return 'bg-green-50 border-green-200'
      case 'edited':
        return 'bg-blue-50 border-blue-200'
      case 'moved':
        return 'bg-orange-50 border-orange-200'
      case 'deleted':
        return 'bg-red-50 border-red-200'
    }
  }

  const getActivityText = (activity: ActivityLog) => {
    switch (activity.action) {
      case 'created':
        return `Created "${activity.taskTitle}"`
      case 'edited':
        return `Edited "${activity.taskTitle}"`
      case 'moved':
        return `Moved "${activity.taskTitle}" ${activity.details || ''}`
      case 'deleted':
        return `Deleted "${activity.taskTitle}"`
    }
  }

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-white shadow-2xl border-l border-slate-200 z-50 flex flex-col">
      <div className="bg-slate-800 text-white px-6 py-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Activity Log</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-slate-700 rounded-lg transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {activities.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <MoveRight className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 font-medium">No activity yet</p>
            <p className="text-slate-500 text-sm mt-1">
              Your task activities will appear here
            </p>
          </div>
        ) : (
          activities.map((activity) => (
            <div
              key={activity.id}
              className={`border rounded-lg p-3 ${getActivityColor(activity.action)}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{getActivityIcon(activity.action)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">
                    {getActivityText(activity)}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {formatDate(activity.timestamp)} at{' '}
                    {new Date(activity.timestamp).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
