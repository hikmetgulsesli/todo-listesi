import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('US-004: Task form create and edit', () => {
  beforeEach(() => {
    render(<App />)
  })

  describe('Create form', () => {
    it('should open create form when Yeni Görev button is clicked', () => {
      const newBtn = screen.getByText('Yeni Görev')
      fireEvent.click(newBtn)

      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()
      expect(screen.getByPlaceholderText('Görev adını girin...')).toBeInTheDocument()
      expect(screen.getByPlaceholderText('Görev açıklamasını girin...')).toBeInTheDocument()
      expect(screen.getByText('Oluştur')).toBeInTheDocument()
    })

    it('should open create form when Hızlı Ekle button is clicked', () => {
      const quickAddBtn = screen.getByText('Hızlı Ekle')
      fireEvent.click(quickAddBtn)

      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()
    })

    it('should open create form when İlk Görevini Oluştur button is clicked', () => {
      const createFirstBtn = screen.getByText('İlk Görevini Oluştur')
      fireEvent.click(createFirstBtn)

      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()
    })

    it('should create a task with only a name', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))

      const nameInput = screen.getByPlaceholderText('Görev adını girin...')
      fireEvent.change(nameInput, { target: { value: 'Proje sunumu hazırla' } })
      fireEvent.click(screen.getByText('Oluştur'))

      expect(screen.getByText('Proje sunumu hazırla')).toBeInTheDocument()
    })

    it('should create a task with all fields filled', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))

      fireEvent.change(screen.getByPlaceholderText('Görev adını girin...'), {
        target: { value: 'Q4 Proje Sunumu Hazırlığı' }
      })
      fireEvent.change(screen.getByPlaceholderText('Görev açıklamasını girin...'), {
        target: { value: 'Pazarlama stratejisi ve finansal projeksiyonları içeren detaylı sunum' }
      })
      fireEvent.change(screen.getByDisplayValue('Orta'), {
        target: { value: 'yuksek' }
      })
      fireEvent.change(screen.getByPlaceholderText('Kategori girin...'), {
        target: { value: 'İş' }
      })

      fireEvent.click(screen.getByText('Oluştur'))

      expect(screen.getByText('Q4 Proje Sunumu Hazırlığı')).toBeInTheDocument()
      expect(screen.getByText('Pazarlama stratejisi ve finansal projeksiyonları içeren detaylı sunum')).toBeInTheDocument()
      expect(screen.getByText('YÜKSEK')).toBeInTheDocument()
      expect(screen.getByText('İş')).toBeInTheDocument()
    })

    it('should not create a task with empty name', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))

      const nameInput = screen.getByPlaceholderText('Görev adını girin...')
      fireEvent.change(nameInput, { target: { value: '' } })
      fireEvent.click(screen.getByText('Oluştur'))

      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()
    })

    it('should not create a task with whitespace-only name', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))

      const nameInput = screen.getByPlaceholderText('Görev adını girin...')
      fireEvent.change(nameInput, { target: { value: '   ' } })
      fireEvent.click(screen.getByText('Oluştur'))

      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()
    })

    it('should close the modal after creating a task', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))

      fireEvent.change(screen.getByPlaceholderText('Görev adını girin...'), {
        target: { value: 'Yeni görev' }
      })
      fireEvent.click(screen.getByText('Oluştur'))

      expect(screen.queryByText('Yeni Görev Oluştur')).not.toBeInTheDocument()
    })

    it('should default priority to orta', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))

      const prioritySelect = screen.getByDisplayValue('Orta')
      expect(prioritySelect).toBeInTheDocument()
    })

    it('should default all fields to empty except priority', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))

      expect(screen.getByPlaceholderText('Görev adını girin...')).toHaveValue('')
      expect(screen.getByPlaceholderText('Görev açıklamasını girin...')).toHaveValue('')
      expect(screen.getByDisplayValue('Orta')).toBeInTheDocument()
      expect(screen.getByPlaceholderText('Kategori girin...')).toHaveValue('')
    })
  })

  describe('Edit form', () => {
    function createTask(name: string, priority?: string, category?: string, description?: string) {
      fireEvent.click(screen.getByText('Yeni Görev'))

      fireEvent.change(screen.getByPlaceholderText('Görev adını girin...'), {
        target: { value: name }
      })
      if (priority) {
        fireEvent.change(screen.getByDisplayValue('Orta'), {
          target: { value: priority }
        })
      }
      if (category) {
        fireEvent.change(screen.getByPlaceholderText('Kategori girin...'), {
          target: { value: category }
        })
      }
      if (description) {
        fireEvent.change(screen.getByPlaceholderText('Görev açıklamasını girin...'), {
          target: { value: description }
        })
      }
      fireEvent.click(screen.getByText('Oluştur'))
    }

    it('should open edit form when edit button is clicked', () => {
      createTask('Haftalık Bülten Yazımı')

      const editBtn = screen.getByLabelText('Düzenle')
      fireEvent.click(editBtn)

      expect(screen.getByText('Görevi Düzenle')).toBeInTheDocument()
      expect(screen.getByDisplayValue('Haftalık Bülten Yazımı')).toBeInTheDocument()
    })

    it('should pre-populate all fields when editing', () => {
      createTask('Müşteri Sözleşmesi Revizesi', 'yuksek', 'Hukuk', 'Gizlilik maddelerinin düzenlenmesi')

      const editBtn = screen.getByLabelText('Düzenle')
      fireEvent.click(editBtn)

      expect(screen.getByText('Görevi Düzenle')).toBeInTheDocument()
      expect(screen.getByDisplayValue('Müşteri Sözleşmesi Revizesi')).toBeInTheDocument()
      expect(screen.getByDisplayValue('Gizlilik maddelerinin düzenlenmesi')).toBeInTheDocument()
      expect(screen.getByDisplayValue('Yüksek')).toBeInTheDocument()
      expect(screen.getByDisplayValue('Hukuk')).toBeInTheDocument()
    })

    it('should update the task after editing', () => {
      createTask('Eski Görev Adı')

      const editBtn = screen.getByLabelText('Düzenle')
      fireEvent.click(editBtn)

      const nameInput = screen.getByDisplayValue('Eski Görev Adı')
      fireEvent.change(nameInput, { target: { value: 'Yeni Görev Adı' } })

      fireEvent.click(screen.getByText('Güncelle'))

      expect(screen.getByText('Yeni Görev Adı')).toBeInTheDocument()
      expect(screen.queryByText('Eski Görev Adı')).not.toBeInTheDocument()
    })

    it('should show Güncelle button when editing', () => {
      createTask('Test görev')

      const editBtn = screen.getByLabelText('Düzenle')
      fireEvent.click(editBtn)

      expect(screen.getByText('Güncelle')).toBeInTheDocument()
      expect(screen.queryByText('Oluştur')).not.toBeInTheDocument()
    })

    it('should close the modal after updating a task', () => {
      createTask('Test görev')

      const editBtn = screen.getByLabelText('Düzenle')
      fireEvent.click(editBtn)

      fireEvent.click(screen.getByText('Güncelle'))

      expect(screen.queryByText('Görevi Düzenle')).not.toBeInTheDocument()
    })

    it('should preserve other task properties when editing', () => {
      createTask('Proje planı', 'dusuk', 'Planlama', 'Detaylı proje planlaması')

      const editBtn = screen.getByLabelText('Düzenle')
      fireEvent.click(editBtn)

      const nameInput = screen.getByDisplayValue('Proje planı')
      fireEvent.change(nameInput, { target: { value: 'Güncellenmiş plan' } })

      fireEvent.click(screen.getByText('Güncelle'))

      expect(screen.getByText('Güncellenmiş plan')).toBeInTheDocument()
      expect(screen.getByText('DÜŞÜK')).toBeInTheDocument()
    })
  })

  describe('Form close behavior', () => {
    it('should close the form when close button is clicked', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))
      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()

      const closeBtn = screen.getByLabelText('Kapat')
      fireEvent.click(closeBtn)

      expect(screen.queryByText('Yeni Görev Oluştur')).not.toBeInTheDocument()
    })

    it('should close the form when overlay is clicked', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))
      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()

      const overlay = screen.getByTestId('modal-overlay')
      fireEvent.click(overlay)

      expect(screen.queryByText('Yeni Görev Oluştur')).not.toBeInTheDocument()
    })

    it('should close the form when İptal button is clicked', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))
      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()

      fireEvent.click(screen.getByText('İptal'))

      expect(screen.queryByText('Yeni Görev Oluştur')).not.toBeInTheDocument()
    })

    it('should not close the form when clicking inside the modal', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))
      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()

      const nameInput = screen.getByPlaceholderText('Görev adını girin...')
      fireEvent.click(nameInput)

      expect(screen.getByText('Yeni Görev Oluştur')).toBeInTheDocument()
    })
  })

  describe('Form priority selection', () => {
    it('should allow selecting Yüksek priority', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))

      const select = screen.getByDisplayValue('Orta')
      fireEvent.change(select, { target: { value: 'yuksek' } })

      expect(screen.getByDisplayValue('Yüksek')).toBeInTheDocument()
    })

    it('should allow selecting Düşük priority', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))

      const select = screen.getByDisplayValue('Orta')
      fireEvent.change(select, { target: { value: 'dusuk' } })

      expect(screen.getByDisplayValue('Düşük')).toBeInTheDocument()
    })
  })

  describe('Multiple tasks with form', () => {
    it('should create multiple tasks', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))
      fireEvent.change(screen.getByPlaceholderText('Görev adını girin...'), {
        target: { value: 'Birinci Görev' }
      })
      fireEvent.click(screen.getByText('Oluştur'))

      fireEvent.click(screen.getByText('Yeni Görev'))
      fireEvent.change(screen.getByPlaceholderText('Görev adını girin...'), {
        target: { value: 'İkinci Görev' }
      })
      fireEvent.click(screen.getByText('Oluştur'))

      expect(screen.getByText('Birinci Görev')).toBeInTheDocument()
      expect(screen.getByText('İkinci Görev')).toBeInTheDocument()
    })

    it('should reset form fields when opening create after edit', () => {
      fireEvent.click(screen.getByText('Yeni Görev'))
      fireEvent.change(screen.getByPlaceholderText('Görev adını girin...'), {
        target: { value: 'Test görev' }
      })
      fireEvent.click(screen.getByText('Oluştur'))

      const editBtn = screen.getByLabelText('Düzenle')
      fireEvent.click(editBtn)
      expect(screen.getByDisplayValue('Test görev')).toBeInTheDocument()
      fireEvent.click(screen.getByText('Güncelle'))

      fireEvent.click(screen.getByText('Yeni Görev'))
      expect(screen.getByPlaceholderText('Görev adını girin...')).toHaveValue('')
    })
  })
})
