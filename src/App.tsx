import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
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

// Icons as Material Symbols
const Icon = ({ name, className = '' }: { name: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
)

// Loading Screen Component
const LoadingScreen = () => (
  <div className="loading-screen">
    <header className="navbar">
      <div className="navbar-brand">
        <span className="logo">Odak</span>
        <nav className="navbar-links">
          <Link to="/" className="nav-link active">Bugün</Link>
          <Link to="/" className="nav-link">Planlanmış</Link>
        </nav>
      </div>
      <div className="navbar-actions">
        <button className="btn-primary">
          <Icon name="add" />
          Yeni Görev
        </button>
        <div className="navbar-icons">
          <button className="icon-btn" aria-label="Ayarlar"><Icon name="settings" /></button>
          <button className="icon-btn" aria-label="Profil"><Icon name="account_circle" /></button>
        </div>
      </div>
    </header>

    <main className="main-content">
      <div className="skeleton-header">
        <div className="skeleton-title"></div>
        <p className="skeleton-subtitle">Görevler yükleniyor...</p>
      </div>

      <div className="skeleton-grid">
        <div className="skeleton-card skeleton-card-large">
          <div className="skeleton-card-content">
            <div className="skeleton-line skeleton-line-long"></div>
            <div className="skeleton-line skeleton-line-medium"></div>
          </div>
          <div className="skeleton-badge"></div>
        </div>
        <div className="skeleton-card">
          <div className="skeleton-checkbox"></div>
          <div className="skeleton-line skeleton-line-full"></div>
        </div>
        <div className="skeleton-card">
          <div className="skeleton-checkbox"></div>
          <div className="skeleton-line skeleton-line-full"></div>
        </div>
      </div>
    </main>
  </div>
)

// Error Screen Component
const ErrorScreen = () => (
  <div className="error-screen">
    <header className="navbar">
      <div className="navbar-brand">
        <span className="logo">Odak</span>
      </div>
      <div className="navbar-actions">
        <button className="icon-btn" aria-label="Ayarlar"><Icon name="settings" /></button>
      </div>
    </header>

    <main className="main-content">
      <div className="error-card">
        <div className="error-icon">
          <Icon name="warning" />
        </div>
        <h1>Bir hata oluştu</h1>
        <p>İşleminizi tamamlarken beklenmedik bir sorunla karşılaştık. Lütfen tekrar deneyin veya teknik destek ekibiyle iletişime geçin.</p>
        <div className="error-details">
          <div className="error-details-header">
            <Icon name="code" />
            <span>Teknik Detaylar</span>
          </div>
          <code>
            Error ID: ERR_ODK_8829_SYNC<br />
            Status: 500 Internal Server Error<br />
            Timestamp: 2024-10-24T14:42:01Z
          </code>
        </div>
        <div className="error-actions">
          <button className="btn-primary">Tekrar Dene</button>
          <button className="btn-secondary">Ana Sayfaya Dön</button>
        </div>
      </div>
      <p className="support-link">
        Sorun devam ediyor mu? <a href="#">Destek ile iletişime geçin</a>
      </p>
    </main>
  </div>
)

// Empty State Screen Component
const EmptyStateScreen = () => (
  <div className="empty-state-screen">
    <header className="navbar">
      <div className="navbar-brand">
        <span className="logo">Odak</span>
        <nav className="navbar-links">
          <Link to="/" className="nav-link active">Bugün</Link>
          <Link to="/" className="nav-link">Planlanmış</Link>
        </nav>
      </div>
      <div className="navbar-actions">
        <button className="btn-primary">
          <Icon name="add" />
          Yeni Görev
        </button>
        <div className="navbar-icons">
          <button className="icon-btn" aria-label="Ayarlar"><Icon name="settings" /></button>
          <button className="icon-btn" aria-label="Profil"><Icon name="account_circle" /></button>
        </div>
      </div>
    </header>

    <main className="main-content empty-main">
      <div className="empty-state-card">
        <div className="empty-icon">
          <Icon name="inbox" />
        </div>
        <h2>Henüz görev yok</h2>
        <p>Yeni bir görev ekleyerek başlayın</p>
        <button className="btn-primary">
          <Icon name="add" />
          İlk Görevini Ekle
        </button>
      </div>
    </main>
  </div>
)

// Task Form Modal Component
const TaskForm = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Omit<Todo, 'id' | 'completed'>) => void
  initialData?: Todo
}) => {
  const [content, setContent] = useState(initialData?.content || '')
  const [priority, setPriority] = useState<'yuksek' | 'orta' | 'dusuk'>(initialData?.priority || 'orta')
  const [dueDate, setDueDate] = useState(initialData?.dueDate || '')
  const [category, setCategory] = useState(initialData?.category || '')
  const [description, setDescription] = useState(initialData?.description || '')

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    onSubmit({ content, priority, dueDate, category, description })
    setContent('')
    setPriority('orta')
    setDueDate('')
    setCategory('')
    setDescription('')
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initialData ? 'Görevi Düzenle' : 'Yeni Görev'}</h2>
          <button className="modal-close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label>Görev Adı</label>
            <input
              type="text"
              placeholder="Görev adını girin..."
              value={content}
              onChange={e => setContent(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Açıklama</label>
            <textarea
              placeholder="Görev açıklamasını girin..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={3}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Öncelik</label>
              <select value={priority} onChange={e => setPriority(e.target.value as typeof priority)}>
                <option value="yuksek">Yüksek</option>
                <option value="orta">Orta</option>
                <option value="dusuk">Düşük</option>
              </select>
            </div>
            <div className="form-group">
              <label>Bitiş Tarihi</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Kategori</label>
            <input
              type="text"
              placeholder="Kategori girin..."
              value={category}
              onChange={e => setCategory(e.target.value)}
            />
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              İptal
            </button>
            <button type="submit" className="btn-primary">
              {initialData ? 'Güncelle' : 'Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Settings Screen Component
const SettingsScreen = () => {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [desktopNotifications, setDesktopNotifications] = useState(false)

  return (
    <div className="settings-screen">
      <header className="navbar">
        <div className="navbar-brand">
          <span className="logo">Odak</span>
          <nav className="navbar-links">
            <Link to="/" className="nav-link">Bugün</Link>
            <Link to="/" className="nav-link">Planlanmış</Link>
          </nav>
        </div>
        <div className="navbar-actions">
          <button className="btn-primary">
            <Icon name="add" />
            Yeni Görev
          </button>
          <div className="navbar-icons">
            <button className="icon-btn active"><Icon name="settings" /></button>
            <button className="icon-btn" aria-label="Profil"><Icon name="account_circle" /></button>
          </div>
        </div>
      </header>

      <main className="settings-main">
        <header className="settings-header">
          <h1>Ayarlar</h1>
          <p>Kişisel çalışma alanınızı ve tercihlerini yönetin.</p>
        </header>

        <div className="settings-grid">
          {/* Profile Section */}
          <section className="settings-card settings-card-large">
            <div className="card-header">
              <h2>Profil</h2>
              <button className="btn-link">Düzenle</button>
            </div>
            <div className="profile-content">
              <div className="profile-avatar">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDuEm9kYjWGxB37ofsF4zdVFJIxqsjtkEehBix0JzO3A1GQ_5RY51B-qq8BHGlbTAAD0GQEN-DOhQVOM4KP7u8nGv9xMQZIOngP8Y95BDMhWkaGnGnG8scAXNbsmMLSH5g-j1bpRH4nZbCXgLA09NCRtyTU7OQifLOsNdf35F8wByBtel7K-kyQR-XUZi2fJTO1rWik1h9NHqVY55oySsJZASAUiSWcYI8upL-LMNKc8J6K4uSUVtQepfmEcTomRbqMDdpW_MEsl0" alt="Profil" />
                <button className="avatar-edit">
                  <Icon name="photo_camera" />
                </button>
              </div>
              <div className="profile-info">
                <p className="profile-name">Can Berk</p>
                <p className="profile-email">can.berk@odak.io</p>
                <p className="profile-title">Kıdemli Üretkenlik Uzmanı</p>
              </div>
            </div>
          </section>

          {/* Theme Selection */}
          <section className="settings-card settings-card-small">
            <h2>Tema</h2>
            <div className="theme-options">
              <label className="theme-option active">
                <Icon name="dark_mode" />
                <span>Koyu</span>
                <div className="theme-check"></div>
              </label>
              <label className="theme-option">
                <Icon name="light_mode" />
                <span>Açık</span>
                <div className="theme-check"></div>
              </label>
            </div>
          </section>

          {/* Notifications */}
          <section className="settings-card">
            <div className="card-header-icon">
              <Icon name="notifications_active" />
              <h2>Bildirimler</h2>
            </div>
            <div className="notification-options">
              <div className="notification-item">
                <div>
                  <p className="notification-title">E-posta Bildirimleri</p>
                  <p className="notification-desc">Haftalık özetler ve önemli güncellemeler.</p>
                </div>
                <button
                  className={`toggle ${emailNotifications ? 'active' : ''}`}
                  onClick={() => setEmailNotifications(!emailNotifications)}
                >
                  <div className="toggle-handle"></div>
                </button>
              </div>
              <div className="notification-item">
                <div>
                  <p className="notification-title">Masaüstü Anlık</p>
                  <p className="notification-desc">Yeni görev atandığında anında uyar.</p>
                </div>
                <button
                  className={`toggle ${desktopNotifications ? 'active' : ''}`}
                  onClick={() => setDesktopNotifications(!desktopNotifications)}
                >
                  <div className="toggle-handle"></div>
                </button>
              </div>
            </div>
          </section>

          {/* Account & Security */}
          <section className="settings-card">
            <div className="card-header-icon">
              <Icon name="security" />
              <h2>Hesap ve Güvenlik</h2>
            </div>
            <div className="security-options">
              <button className="security-btn">
                <Icon name="password" />
                <span>Şifre Değiştir</span>
                <Icon name="chevron_right" />
              </button>
              <button className="security-btn">
                <Icon name="fingerprint" />
                <span>İki Faktörlü Doğrulama</span>
                <Icon name="chevron_right" />
              </button>
            </div>
          </section>

          {/* Privacy */}
          <section className="settings-card settings-card-full">
            <div className="privacy-content">
              <div className="privacy-icon">
                <Icon name="privacy_tip" />
              </div>
              <div>
                <h2>Gizlilik Tercihleri</h2>
                <p>Verilerinizin nasıl paylaşıldığını ve saklandığını kontrol edin.</p>
              </div>
            </div>
            <div className="privacy-actions">
              <button className="btn-secondary">Verilerimi İndir</button>
              <button className="btn-danger">Hesabı Sil</button>
            </div>
          </section>
        </div>
      </main>

      <footer className="settings-footer">
        <p>© 2024 Odak Orchestrator</p>
        <div className="footer-links">
          <a href="#">Durum</a>
          <a href="#">İstatistikler</a>
          <a href="#">Gizlilik</a>
        </div>
      </footer>
    </div>
  )
}

// Main Task List Component
const TaskList = () => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState<FilterType>('tum')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  const filteredTodos = todos.filter(todo => {
    if (filter === 'aktif') return !todo.completed
    if (filter === 'tamamlanmis') return todo.completed
    const matchesSearch = searchQuery === '' ||
      todo.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (todo.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
    return matchesSearch
  })

  const openCreateForm = () => {
    setEditingTodo(null)
    setIsFormOpen(true)
  }

  const openEditForm = (todo: Todo) => {
    setEditingTodo(todo)
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setIsFormOpen(false)
    setEditingTodo(null)
  }

  const handleSubmit = (data: Omit<Todo, 'id' | 'completed'>) => {
    if (editingTodo) {
      setTodos(todos.map(todo =>
        todo.id === editingTodo.id
          ? { ...todo, ...data }
          : todo
      ))
    } else {
      const todo: Todo = {
        id: Date.now().toString(),
        completed: false,
        content: data.content,
        priority: data.priority,
        dueDate: data.dueDate,
        category: data.category,
        description: data.description
      }
      setTodos([todo, ...todos])
    }
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const getPriorityClass = (priority?: string) => {
    switch (priority) {
      case 'yuksek': return 'priority-high'
      case 'orta': return 'priority-medium'
      case 'dusuk': return 'priority-low'
      default: return ''
    }
  }

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="task-list-screen">
      <header className="navbar">
        <div className="navbar-brand">
          <span className="logo">Odak</span>
          <nav className="navbar-links">
            <button className="nav-link active">Bugün</button>
            <button className="nav-link">Planlanmış</button>
          </nav>
        </div>
        <div className="navbar-actions">
          <button className="btn-primary" onClick={openCreateForm}>
            <Icon name="add" />
            Yeni Görev
          </button>
          <div className="navbar-icons">
            <Link to="/ayarlar" className="icon-btn"><Icon name="settings" /></Link>
            <button className="icon-btn" aria-label="Profil"><Icon name="account_circle" /></button>
          </div>
        </div>
      </header>

      <main className="main-content">
        <header className="content-header">
          <div className="header-top">
            <div>
              <h1>Bugün</h1>
              <p className="task-summary">{activeCount} aktif görev, {completedCount} tamamlanmış</p>
            </div>
          </div>
          <div className="search-bar">
            <Icon name="search" className="search-icon" />
            <input
              type="text"
              placeholder="Görevleri ara..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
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
        </header>

        {filteredTodos.length === 0 ? (
          <div className="empty-tasks">
            <div className="empty-icon"><Icon name="inbox" /></div>
            <h3>Henüz görev yok</h3>
            <p>Yeni bir görev ekleyerek başlayın</p>
            <button className="btn-primary" onClick={openCreateForm}>
              <Icon name="add" />
              İlk Görevini Ekle
            </button>
          </div>
        ) : (
          <div className="task-grid">
            {filteredTodos.map(todo => (
              <div key={todo.id} className={`task-card ${todo.completed ? 'completed' : ''}`}>
                <div className="task-main" onClick={() => toggleTodo(todo.id)}>
                  <div className={`task-checkbox ${todo.completed ? 'checked' : ''}`}>
                    {todo.completed && <Icon name="check" />}
                  </div>
                  <div className="task-content">
                    <h3>{todo.content}</h3>
                    {todo.description && <p className="task-description">{todo.description}</p>}
                    <div className="task-meta">
                      {todo.priority && (
                        <span className={`priority-badge ${getPriorityClass(todo.priority)}`}>
                          {todo.priority === 'yuksek' ? 'Yüksek' : todo.priority === 'orta' ? 'Orta' : 'Düşük'}
                        </span>
                      )}
                      {todo.dueDate && (
                        <span className="due-date">
                          <Icon name="event" />
                          {todo.dueDate}
                        </span>
                      )}
                      {todo.category && (
                        <span className="category">{todo.category}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="task-actions">
                  <button className="task-action-btn" onClick={() => openEditForm(todo)}>
                    <Icon name="edit" />
                  </button>
                  <button className="task-action-btn delete" onClick={() => deleteTodo(todo.id)}>
                    <Icon name="delete" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <TaskForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        initialData={editingTodo || undefined}
      />
    </div>
  )
}

// Main App Component
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/ayarlar" element={<SettingsScreen />} />
        <Route path="/yukleniyor" element={<LoadingScreen />} />
        <Route path="/hata" element={<ErrorScreen />} />
        <Route path="/bos" element={<EmptyStateScreen />} />
      </Routes>
    </BrowserRouter>
  )
}
