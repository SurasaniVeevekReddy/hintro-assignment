import { render, screen, fireEvent } from '@testing-library/react'
import TaskModal from '@/components/TaskModal'
import '@testing-library/jest-dom'

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  X: () => <div>X Icon</div>,
  Plus: () => <div>Plus Icon</div>,
}))

describe('TaskModal Component', () => {
  const mockOnClose = jest.fn()
  const mockOnSave = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders create mode correctly', () => {
    render(<TaskModal task={null} onClose={mockOnClose} onSave={mockOnSave} />)
    
    expect(screen.getByText('Create New Task')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter task title')).toBeInTheDocument()
  })

  test('validates required title field', () => {
    render(<TaskModal task={null} onClose={mockOnClose} onSave={mockOnSave} />)
    
    const submitButton = screen.getByText('Create Task')
    fireEvent.click(submitButton)
    
    expect(screen.getByText('Title is required')).toBeInTheDocument()
    expect(mockOnSave).not.toHaveBeenCalled()
  })

  test('submits form with valid data', () => {
    render(<TaskModal task={null} onClose={mockOnClose} onSave={mockOnSave} />)
    
    const titleInput = screen.getByPlaceholderText('Enter task title')
    fireEvent.change(titleInput, { target: { value: 'New Task' } })
    
    const submitButton = screen.getByText('Create Task')
    fireEvent.click(submitButton)
    
    expect(mockOnSave).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'New Task',
      })
    )
  })
})
