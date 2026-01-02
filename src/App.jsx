import { useState, useEffect } from 'react'
import { Sun, Moon, CheckCircle2, ListTodo, Trophy, LayoutGrid } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'
import Filters from './components/Filters'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved || 'light'
  })
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  const addTodo = (text, date, time, priority) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      date,
      time,
      priority
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ))
  }

  const priorityWeights = { high: 3, medium: 2, low: 1 }

  const filteredTodos = todos
    .filter(todo => {
      if (filter === 'active') return !todo.completed
      if (filter === 'completed') return todo.completed
      return true
    })
    .sort((a, b) => {
      // Sort by completion first (uncompleted first)
      if (a.completed !== b.completed) return a.completed ? 1 : -1

      // Then by priority
      if (a.priority !== b.priority) {
        return priorityWeights[b.priority] - priorityWeights[a.priority]
      }

      // Then by date
      const dateA = a.date || '9999-12-31'
      const dateB = b.date || '9999-12-31'
      if (dateA !== dateB) return dateA.localeCompare(dateB)

      // Then by time
      const timeA = a.time || '23:59'
      const timeB = b.time || '23:59'
      return timeA.localeCompare(timeB)
    })

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
    percent: todos.length > 0 ? Math.round((todos.filter(t => t.completed).length / todos.length) * 100) : 0
  }

  return (
    <div className="app-container">
      <header style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
          >
            <div style={{ backgroundColor: 'var(--primary)', padding: '0.6rem', borderRadius: '14px', color: 'white' }}>
              <ListTodo size={28} />
            </div>
            <h1>Taskly</h1>
          </motion.div>
          <button onClick={toggleTheme} className="glass-card" style={{ padding: '0.75rem', borderRadius: '16px' }}>
            {theme === 'light' ? <Moon size={22} color="var(--text-primary)" /> : <Sun size={22} color="var(--text-primary)" />}
          </button>
        </div>
        <p className="subtitle">Manage your workflow with precision and style.</p>
      </header>

      {/* Progress Dashboard */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{ marginBottom: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center' }}
      >
        <div>
          <p style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Active</p>
          <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>{stats.active}</p>
        </div>
        <div style={{ borderLeft: '1px solid var(--glass-border)', borderRight: '1px solid var(--glass-border)' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Completed</p>
          <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--success)' }}>{stats.completed}</p>
        </div>
        <div>
          <p style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Progress</p>
          <p style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)' }}>{stats.percent}%</p>
        </div>

        <div style={{ gridColumn: 'span 3', height: '6px', backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: '10px', marginTop: '0.5rem', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${stats.percent}%` }}
            style={{ height: '100%', backgroundColor: 'var(--primary)', boxShadow: '0 0 10px var(--primary-glow)' }}
          />
        </div>
      </motion.section>

      <main className="glass-card">
        <TodoInput onAdd={addTodo} />

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Tasks</h2>
          <Filters current={filter} onFilterChange={setFilter} />
        </div>

        <ul style={{ padding: 0, marginTop: '1rem' }}>
          <AnimatePresence mode="popLayout">
            {filteredTodos.length > 0 ? (
              filteredTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))
            ) : (
              <motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ textAlign: 'center', padding: '4rem 2rem', listStyle: 'none' }}
              >
                <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem', opacity: 0.3 }}>
                  <LayoutGrid size={64} style={{ margin: '0 auto' }} />
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: '500' }}>
                  {filter === 'all'
                    ? 'Your list is empty. Time to clear your mind!'
                    : `No ${filter} tasks to show.`}
                </p>
              </motion.li>
            )}
          </AnimatePresence>
        </ul>
      </main>

      <footer style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <Trophy size={14} /> Completed tasks stay at the bottom
      </footer>
    </div>
  )
}

export default App
