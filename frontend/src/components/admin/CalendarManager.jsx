import { useState, useEffect } from 'react'
import axios from 'axios'
import './Manager.css'

function CalendarManager() {
  const [items, setItems] = useState([])
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    startDate: '',
    endDate: '',
    description: '',
    category: '학사일정'
  })

  const categories = ['학사일정', '축제', '시험']

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const response = await axios.get('/api/calendar')
      setItems(response.data)
    } catch (error) {
      console.error('Error fetching calendar events:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('token')

    try {
      if (editingItem) {
        await axios.put(`/api/calendar/${editingItem._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      } else {
        await axios.post('/api/calendar', formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      fetchItems()
      resetForm()
      alert(editingItem ? '수정되었습니다' : '추가되었습니다')
    } catch (error) {
      console.error('Error saving calendar event:', error)
      alert('오류가 발생했습니다: ' + (error.response?.data?.message || error.message))
    }
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormData({
      title: item.title,
      startDate: item.startDate ? item.startDate.split('T')[0] : '',
      endDate: item.endDate ? item.endDate.split('T')[0] : '',
      description: item.description || '',
      category: item.category
    })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return

    const token = localStorage.getItem('token')
    try {
      await axios.delete(`/api/calendar/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchItems()
      alert('삭제되었습니다')
    } catch (error) {
      console.error('Error deleting calendar event:', error)
      alert('삭제 실패: ' + (error.response?.data?.message || error.message))
    }
  }

  const resetForm = () => {
    setEditingItem(null)
    setFormData({
      title: '',
      startDate: '',
      endDate: '',
      description: '',
      category: '학사일정'
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="manager-container">
      <h2>{editingItem ? '일정 수정' : '일정 추가'}</h2>

      <form className="manager-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>제목 *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>카테고리 *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>시작일 *</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>종료일 *</label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>설명</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingItem ? '수정' : '추가'}
          </button>
          {editingItem && (
            <button type="button" className="btn-secondary" onClick={resetForm}>
              취소
            </button>
          )}
        </div>
      </form>

      <div className="items-list">
        <h3>일정 목록 ({items.length}개)</h3>
        <div className="items-grid">
          {items.map(item => (
            <div key={item._id} className="item-card">
              <div className="item-header">
                <h4>{item.title}</h4>
                <span className="item-category">{item.category}</span>
              </div>
              <p className="item-schedule">
                📅 {formatDate(item.startDate)} ~ {formatDate(item.endDate)}
              </p>
              {item.description && <p className="item-description">{item.description}</p>}
              <div className="item-actions">
                <button className="btn-edit" onClick={() => handleEdit(item)}>
                  수정
                </button>
                <button className="btn-delete" onClick={() => handleDelete(item._id)}>
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CalendarManager
