import { storage, generateId, sortTasksByDueDate, filterTasksByPriority, searchTasks } from '@/utils/storage'
import { Task, BoardState } from '@/types'

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {}

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString()
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {
      store = {}
    },
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

describe('Storage Utilities', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  test('should generate unique IDs', () => {
    const id1 = generateId()
    const id2 = generateId()
    
    expect(id1).toBeTruthy()
    expect(id2).toBeTruthy()
    expect(id1).not.toBe(id2)
  })

  test('should save and retrieve data from localStorage', () => {
    const testData: BoardState = {
      tasks: [
        {
          id: '1',
          title: 'Test Task',
          description: 'Test Description',
          priority: 'medium',
          status: 'todo',
          tags: ['test'],
          createdAt: new Date().toISOString(),
        },
      ],
      activityLog: [],
    }

    storage.set(testData)
    const retrieved = storage.get()

    expect(retrieved.tasks).toHaveLength(1)
    expect(retrieved.tasks[0].title).toBe('Test Task')
  })

  test('should return empty data when storage is empty', () => {
    const data = storage.get()
    
    expect(data.tasks).toEqual([])
    expect(data.activityLog).toEqual([])
  })
})

describe('Task Filtering and Sorting', () => {
  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'High Priority Task',
      priority: 'high',
      status: 'todo',
      tags: [],
      createdAt: '2024-01-01',
      dueDate: '2024-12-31',
    },
    {
      id: '2',
      title: 'Low Priority Task',
      priority: 'low',
      status: 'todo',
      tags: [],
      createdAt: '2024-01-02',
      dueDate: '2024-06-01',
    },
    {
      id: '3',
      title: 'No Due Date Task',
      priority: 'medium',
      status: 'todo',
      tags: [],
      createdAt: '2024-01-03',
    },
  ]

  test('should filter tasks by priority', () => {
    const highPriority = filterTasksByPriority(mockTasks, 'high')
    expect(highPriority).toHaveLength(1)
    expect(highPriority[0].priority).toBe('high')

    const allTasks = filterTasksByPriority(mockTasks, 'all')
    expect(allTasks).toHaveLength(3)
  })

  test('should sort tasks by due date with empty dates last', () => {
    const sorted = sortTasksByDueDate(mockTasks)
    
    expect(sorted[0].dueDate).toBe('2024-06-01')
    expect(sorted[1].dueDate).toBe('2024-12-31')
    expect(sorted[2].dueDate).toBeUndefined()
  })

  test('should search tasks by title', () => {
    const results = searchTasks(mockTasks, 'high')
    expect(results).toHaveLength(1)
    expect(results[0].title).toContain('High')

    const emptySearch = searchTasks(mockTasks, '')
    expect(emptySearch).toHaveLength(3)
  })
})
