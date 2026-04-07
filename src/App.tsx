import { useState } from 'react'
import './App.css'

type Priority = 'low' | 'medium' | 'high'

interface Todo {
  id: string
  content: string
  completed: boolean
  priority: Priority
  createdAt: Date
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')

  const addTodo = () => {
    if (!newTodo.trim()) return
    const todo: Todo = {
      id: Date.now().toString(),
      content: newTodo,
      completed: false,
      priority,
      createdAt: new Date()
    }
    setTodos([todo, ...todos])
    setNewTodo('')
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const completedCount = todos.filter(t => t.completed).length
  const pendingCount = todos.filter(t => !t.completed).length
  const highPriorityCount = todos.filter(t => t.priority === 'high' && !t.completed).length

  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <div className="logo">The Silent Orchestrator</div>
        <h1 className="title">Görevler</h1>
      </header>

      {/* Input Section */}
      <section className="input-section">
        <div className="todo-input-wrapper">
          <input
            type="text"
            className="todo-input"
            placeholder="Yeni görev..."
            value={newTodo}
            onChange={e => setNewTodo(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTodo()}
            aria-label="Görev içeriği"
          />
        </div>
        <button className="add-btn" onClick={addTodo}>Ekle</button>
      </section>

      {/* Priority Quick Select */}
      <div className="priority-select" style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem' }}>
        {(['low', 'medium', 'high'] as Priority[]).map(p => (
          <button
            key={p}
            className={`priority-chip ${p} ${priority === p ? 'active' : ''}`}
            onClick={() => setPriority(p)}
            style={{ 
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              background: priority === p 
                ? p === 'low' ? '#10b981' : p === 'medium' ? '#f59e0b' : '#f43f5e'
                : 'var(--color-surface-container-high)',
              color: priority === p ? '#fff' : 'inherit'
            }}
          >
            {p === 'low' ? 'Düşük' : p === 'medium' ? 'Orta' : 'Yüksek'}
          </button>
        ))}
      </div>

      {/* Todos List */}
      <div className="todos-list">
        <div className="section-header">
          <h2 className="section-title">Aktif Görevler</h2>
          <span className="section-count">{pendingCount} görev</span>
        </div>

        {todos.filter(t => !t.completed).length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✓</div>
            <h3 className="empty-title">Henüz görev yok</h3>
            <p className="empty-text">Yukarıdan yeni bir görev ekleyin</p>
          </div>
        ) : (
          todos.filter(t => !t.completed).map(todo => (
            <div key={todo.id} className="todo-card">
              <div 
                className={`checkbox ${todo.completed ? 'checked' : ''}`}
                onClick={() => toggleTodo(todo.id)}
              >
                {todo.completed && '✓'}
              </div>
              <div className="todo-content" onClick={() => toggleTodo(todo.id)}>
                <span className="todo-text">{todo.content}</span>
              </div>
              <span 
                className="priority-chip"
                style={{
                  background: todo.priority === 'low' ? 'rgba(16, 185, 129, 0.1)' : todo.priority === 'medium' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(244, 63, 94, 0.1)',
                  color: todo.priority === 'low' ? '#10b981' : todo.priority === 'medium' ? '#f59e0b' : '#f43f5e'
                }}
              >
                {todo.priority === 'low' ? 'Düşük' : todo.priority === 'medium' ? 'Orta' : 'Yüksek'}
              </span>
              <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Sil</button>
            </div>
          ))
        )}
      </div>

      {/* Completed Section */}
      {todos.filter(t => t.completed).length > 0 && (
        <div className="todos-list" style={{ marginTop: '2rem' }}>
          <div className="section-header">
            <h2 className="section-title">Tamamlananlar</h2>
            <span className="section-count">{completedCount} görev</span>
          </div>

          {todos.filter(t => t.completed).map(todo => (
            <div key={todo.id} className="todo-card completed">
              <div 
                className={`checkbox checked`}
                onClick={() => toggleTodo(todo.id)}
              >
                ✓
              </div>
              <div className="todo-content" onClick={() => toggleTodo(todo.id)}>
                <span className="todo-text">{todo.content}</span>
              </div>
              <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Sil</button>
            </div>
          ))}
        </div>
      )}

      {/* Stats Bar */}
      {todos.length > 0 && (
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-value">{pendingCount}</span>
            <span className="stat-label">Bekleyen</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{completedCount}</span>
            <span className="stat-label">Tamamlanan</span>
          </div>
          <div className="stat-item">
            <span className="stat-value" style={{ color: highPriorityCount > 0 ? '#f43f5e' : 'inherit' }}>{highPriorityCount}</span>
            <span className="stat-label">Acil</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
