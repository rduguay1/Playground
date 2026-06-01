import { useState, useEffect } from 'react'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import FilterBar from './components/FilterBar'
import { Plus } from 'lucide-react'

const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Health', 'Other']
const PRIORITIES = ['Low', 'Medium', 'High']

function App() {
  const [tasks, setTasks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    status: 'All',
    priority: 'All'
  })

  // Load tasks from local storage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('todoTasks')
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  // Save tasks to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTasks([...tasks, newTask])
    setShowForm(false)
  }

  const updateTask = (id, updatedData) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, ...updatedData } : task
    ))
    setEditingTask(null)
    setShowForm(false)
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const openEditForm = (task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingTask(null)
  }

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         task.description.toLowerCase().includes(filters.search.toLowerCase())
    const matchesCategory = filters.category === 'All' || task.category === filters.category
    const matchesStatus = filters.status === 'All' || 
                         (filters.status === 'Completed' && task.completed) ||
                         (filters.status === 'Active' && !task.completed)
    const matchesPriority = filters.priority === 'All' || task.priority === filters.priority
    
    return matchesSearch && matchesCategory && matchesStatus && matchesPriority
  })

  // Sort tasks by priority and due date
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const priorityOrder = { 'High': 0, 'Medium': 1, 'Low': 2 }
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    }
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate) - new Date(b.dueDate)
    }
    return 0
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              My Tasks
            </h1>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              <Plus size={20} />
              <span className="hidden sm:inline">Add Task</span>
            </button>
          </div>

          <FilterBar 
            filters={filters}
            setFilters={setFilters}
            categories={CATEGORIES}
            priorities={PRIORITIES}
          />

          <TaskList 
            tasks={sortedTasks}
            onToggleComplete={toggleComplete}
            onEdit={openEditForm}
            onDelete={deleteTask}
          />

          {showForm && (
            <TaskForm
              task={editingTask}
              onSubmit={editingTask ? updateTask : addTask}
              onCancel={closeForm}
              categories={CATEGORIES}
              priorities={PRIORITIES}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default App
