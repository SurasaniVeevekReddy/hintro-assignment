import { render, screen } from '@testing-library/react'
import ActivityLogPanel from '@/components/ActivityLogPanel'
import { ActivityLog } from '@/types'
import '@testing-library/jest-dom'

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  X: () => <div>X Icon</div>,
  Plus: () => <div>Plus Icon</div>,
  Edit2: () => <div>Edit Icon</div>,
  Trash2: () => <div>Trash Icon</div>,
  MoveRight: () => <div>Move Icon</div>,
}))

describe('ActivityLogPanel Component', () => {
  const mockOnClose = jest.fn()

  test('renders empty state when no activities', () => {
    render(<ActivityLogPanel activities={[]} onClose={mockOnClose} />)
    
    expect(screen.getByText('No activity yet')).toBeInTheDocument()
    expect(screen.getByText('Your task activities will appear here')).toBeInTheDocument()
  })

  test('renders activity list correctly', () => {
    const mockActivities: ActivityLog[] = [
      {
        id: '1',
        action: 'created',
        taskTitle: 'Test Task 1',
        timestamp: new Date().toISOString(),
      },
      {
        id: '2',
        action: 'edited',
        taskTitle: 'Test Task 2',
        timestamp: new Date().toISOString(),
      },
    ]

    render(<ActivityLogPanel activities={mockActivities} onClose={mockOnClose} />)
    
    expect(screen.getByText(/Created "Test Task 1"/)).toBeInTheDocument()
    expect(screen.getByText(/Edited "Test Task 2"/)).toBeInTheDocument()
  })
})
