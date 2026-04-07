import { useState } from 'react'
import './App.css'

interface Todo {
  id: string
  content: string
  completed: boolean
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState('')

  const addTodo = () => {
    if (!newTodo.trim()) return
    const todo: Todo = {
      id: Date.now().toString(),
      content: newTodo,
      completed: false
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

  return (
    <div className="container">
      <h1 className="title">Todo Listesi</h1>
      <div className="input-section">
        <input
          type="text"
          className="todo-input"
          placeholder="Yeni görev..."
          value={newTodo}
          onChange={e => setNewTodo(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
        />
        <button className="add-btn" onClick={addTodo}>Ekle</button>
      </div>
      <div className="todos-list">
        {todos.map(todo => (
          <div key={todo.id} className={`todo-card ${todo.completed ? 'completed' : ''}`}>
            <div className="todo-content" onClick={() => toggleTodo(todo.id)}>
              <span className="checkbox">{todo.completed ? '✓' : ''}</span>
              <span className="text">{todo.content}</span>
            </div>
            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Sil</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App