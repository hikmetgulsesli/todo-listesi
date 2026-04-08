import { useState, type FormEvent } from 'react'
import './App.css'

interface Todo {
  id: string
  content: string
  completed: boolean
  priority?: 'yuksek' | 'orta' | 'dusuk'
  dueDate?: string
  category?: string
  description?: string
}

type FilterType = 'tum' | 'aktif' | 'tamamlanmis'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState<FilterType>('tum')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)
  const [formData, setFormData] = useState({
    content: '',
    priority: 'orta' as 'yuksek' | 'orta' | 'dusuk',
    dueDate: '',
    category: '',
    description: ''
  })

  const filteredTodos = todos.filter(todo => {
    const matchesFilter =
      filter === 'tum' ||
      (filter === 'aktif' && !todo.completed) ||
      (filter === 'tamamlanmis' && todo.completed)
    const query = searchQuery.toLowerCase()
    const matchesSearch = query === '' ||
      todo.content.toLowerCase().includes(query) ||
      (todo.description?.toLowerCase().includes(query) ?? false)
    return matchesFilter && matchesSearch
  })

  const openCreateForm = () => {
    setEditingTodo(null)
    setFormData({
      content: '',
      priority: 'orta',
      dueDate: '',
      category: '',
      description: ''
    })
    setIsFormOpen(true)
  }

  const openEditForm = (todo: Todo) => {
    setEditingTodo(todo)
    setFormData({
      content: todo.content,
      priority: todo.priority || 'orta',
      dueDate: todo.dueDate || '',
      category: todo.category || '',
      description: todo.description || ''
    })
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setIsFormOpen(false)
    setEditingTodo(null)
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!formData.content.trim()) return

    if (editingTodo) {
      setTodos(todos.map(todo =>
        todo.id === editingTodo.id
          ? {
              ...todo,
              content: formData.content,
              priority: formData.priority,
              dueDate: formData.dueDate,
              category: formData.category,
              description: formData.description
            }
          : todo
      ))
    } else {
      const todo: Todo = {
        id: crypto.randomUUID(),
        content: formData.content,
        completed: false,
        priority: formData.priority,
        dueDate: formData.dueDate,
        category: formData.category,
        description: formData.description
      }
      setTodos([todo, ...todos])
    }
    closeForm()
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const getPriorityLabel = (priority?: string) => {
    switch (priority) {
      case 'yuksek': return 'YÜKSEK'
      case 'orta': return 'ORTA'
      case 'dusuk': return 'DÜŞÜK'
      default: return 'ORTA'
    }
  }

  const getPriorityClass = (priority?: string) => {
    switch (priority) {
      case 'yuksek': return 'priority-yuksek'
      case 'orta': return 'priority-orta'
      case 'dusuk': return 'priority-dusuk'
      default: return 'priority-orta'
    }
  }

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })
  }

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-left">
          <h1 className="logo">Odak</h1>
          <nav className="nav-links">
            <a className="nav-link active" href="#">Bugün</a>
            <a className="nav-link" href="#">Planlanmış</a>
          </nav>
        </div>
        <div className="header-search">
          <span className="material-symbols-outlined search-icon" aria-hidden="true">search</span>
          <input
            type="text"
            className="search-input"
            placeholder="Görevlerde ara..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
        </div>
        <div className="header-actions">
          <button className="btn-primary" onClick={openCreateForm}>
            Yeni Görev
          </button>
          <div className="header-icons">
            <button className="icon-btn" aria-label="Ayarlar"><span className="material-symbols-outlined" aria-hidden="true">settings</span></button>
            <button className="icon-btn" aria-label="Profil"><span className="material-symbols-outlined" aria-hidden="true">account_circle</span></button>
          </div>
        </div>
      </header>

      <div className="main-layout">
        <aside className="sidebar">
          <div className="sidebar-welcome">
            <div className="avatar"></div>
            <div>
              <p className="welcome-name">Hoş Geldin</p>
              <p className="welcome-subtitle">Odaklanma Zamanı</p>
            </div>
          </div>
          <nav className="sidebar-nav">
            <a className="sidebar-link active" href="#">
              <span className="material-symbols-outlined sidebar-icon" aria-hidden="true">list_alt</span>
              Tüm Görevler
            </a>
            <a className="sidebar-link" href="#">
              <span className="material-symbols-outlined sidebar-icon" aria-hidden="true">radio_button_checked</span>
              Aktif
            </a>
            <a className="sidebar-link" href="#">
              <span className="material-symbols-outlined sidebar-icon" aria-hidden="true">check_circle</span>
              Tamamlanmış
            </a>
          </nav>
          <button className="quick-add-btn" onClick={openCreateForm}>
            Hızlı Ekle
          </button>
          <div className="sidebar-footer">
            <a className="sidebar-footer-link" href="#">
              <span className="material-symbols-outlined sidebar-icon" aria-hidden="true">archive</span>
              Arşiv
            </a>
            <a className="sidebar-footer-link" href="#">
              <span className="material-symbols-outlined sidebar-icon" aria-hidden="true">delete</span>
              Çöp Kutusu
            </a>
          </div>
        </aside>

        <main className="main-content">
          <div className="content-header">
            <h1 className="page-title">Tüm Görevler</h1>
            <p className="page-subtitle">
              {todos.filter(t => !t.completed).length} aktif görevin var.
            </p>
            <div className="filter-tabs">
              <button
                className={`filter-tab ${filter === 'tum' ? 'active' : ''}`}
                onClick={() => setFilter('tum')}
              >
                Tümü
              </button>
              <button
                className={`filter-tab ${filter === 'aktif' ? 'active' : ''}`}
                onClick={() => setFilter('aktif')}
              >
                Aktif
              </button>
              <button
                className={`filter-tab ${filter === 'tamamlanmis' ? 'active' : ''}`}
                onClick={() => setFilter('tamamlanmis')}
              >
                Tamamlanmış
              </button>
            </div>
          </div>

          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-illustration">
                <div className="material-symbols-outlined empty-icon" aria-hidden="true">layers_clear</div>
              </div>
              <h2 className="empty-title">Henüz görev yok</h2>
              <p className="empty-description">
                Zihnindeki tüm işleri buraya dök, planlamaya ve odaklanmaya hemen başla.
              </p>
              <button className="btn-create-first" onClick={openCreateForm}>
                İlk Görevini Oluştur
              </button>
            </div>
          ) : (
            <div className="tasks-list">
              {filteredTodos.map(todo => (
                <div key={todo.id} className={`task-card ${todo.completed ? 'completed' : ''}`}>
                  <input
                    type="checkbox"
                    className="task-checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <div className="task-content">
                    <div className="task-header">
                      <h3 className="task-title">{todo.content}</h3>
                      {todo.priority && (
                        <span className={`task-priority ${getPriorityClass(todo.priority)}`}>
                          {getPriorityLabel(todo.priority)}
                        </span>
                      )}
                    </div>
                    {todo.description && (
                      <p className="task-description">{todo.description}</p>
                    )}
                    <div className="task-meta">
                      <div className="task-meta-left">
                        {todo.dueDate && (
                          <span className="task-meta-item">
                            <span className="material-symbols-outlined meta-icon" aria-hidden="true">calendar_today</span>
                            {formatDate(todo.dueDate)}
                          </span>
                        )}
                        {todo.category && (
                          <span className="task-meta-item">
                            <span className="material-symbols-outlined meta-icon" aria-hidden="true">category</span>
                            {todo.category}
                          </span>
                        )}
                      </div>
                      <div className="task-actions">
                        <button
                          className="material-symbols-outlined task-action-btn edit"
                          onClick={() => openEditForm(todo)}
                          aria-label="Düzenle"
                        >
                          edit
                        </button>
                        <button
                          className="material-symbols-outlined task-action-btn delete"
                          onClick={() => deleteTodo(todo.id)}
                          aria-label="Sil"
                        >
                          delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      <footer className="footer">
        <div className="footer-left">
          © 2024 Odak Orchestrator
        </div>
        <div className="footer-links">
          <a href="#">Durum</a>
          <a href="#">İstatistikler</a>
          <a href="#">Gizlilik</a>
        </div>
      </footer>

      <nav className="mobile-nav">
        <a href="#" className="mobile-nav-item active">
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">home</span>
          <span>Bugün</span>
        </a>
        <a href="#" className="mobile-nav-item">
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">calendar_month</span>
          <span>Plan</span>
        </a>
        <button className="material-symbols-outlined mobile-nav-add" onClick={openCreateForm} aria-label="Ekle">
          add
        </button>
        <a href="#" className="mobile-nav-item">
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">bar_chart</span>
          <span>Veri</span>
        </a>
        <a href="#" className="mobile-nav-item">
          <span className="material-symbols-outlined mobile-nav-icon" aria-hidden="true">person</span>
          <span>Profil</span>
        </a>
      </nav>

      {isFormOpen && (
        <div className="modal-overlay" onClick={closeForm} data-testid="modal-overlay">
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {editingTodo ? 'Görevi Düzenle' : 'Yeni Görev Oluştur'}
              </h2>
              <button className="material-symbols-outlined modal-close" onClick={closeForm} aria-label="Kapat">
                close
              </button>
            </div>
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Görev Adı</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Görev adını girin..."
                  value={formData.content}
                  onChange={e => setFormData({ ...formData, content: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Açıklama</label>
                <textarea
                  className="form-textarea"
                  placeholder="Görev açıklamasını girin..."
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Öncelik</label>
                  <select
                    className="form-select"
                    value={formData.priority}
                    onChange={e => setFormData({ ...formData, priority: e.target.value as 'yuksek' | 'orta' | 'dusuk' })}
                  >
                    <option value="yuksek">Yüksek</option>
                    <option value="orta">Orta</option>
                    <option value="dusuk">Düşük</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Bitiş Tarihi</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.dueDate}
                    onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Kategori</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Kategori girin..."
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={closeForm}>
                  İptal
                </button>
                <button type="submit" className="btn-submit">
                  {editingTodo ? 'Güncelle' : 'Oluştur'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App