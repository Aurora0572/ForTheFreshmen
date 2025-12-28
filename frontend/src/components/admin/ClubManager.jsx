import { useState, useEffect } from 'react'
import axios from 'axios'
import './Manager.css'

function ClubManager() {
  const [items, setItems] = useState([])
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    type: '중앙동아리',
    category: '',
    description: '',
    contact: '',
    recruitmentPeriod: ''
  })

  const types = ['중앙동아리', '학부동아리', '과동아리']

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const response = await axios.get('/api/clubs')
      setItems(response.data)
    } catch (error) {
      console.error('Error fetching clubs:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('token')

    try {
      if (editingItem) {
        await axios.put(`/api/clubs/${editingItem._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      } else {
        await axios.post('/api/clubs', formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      fetchItems()
      resetForm()
      alert(editingItem ? '수정되었습니다' : '추가되었습니다')
    } catch (error) {
      console.error('Error saving club:', error)
      alert('오류가 발생했습니다: ' + (error.response?.data?.message || error.message))
    }
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      type: item.type,
      category: item.category || '',
      description: item.description || '',
      contact: item.contact || '',
      recruitmentPeriod: item.recruitmentPeriod || ''
    })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return

    const token = localStorage.getItem('token')
    try {
      await axios.delete(`/api/clubs/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchItems()
      alert('삭제되었습니다')
    } catch (error) {
      console.error('Error deleting club:', error)
      alert('삭제 실패: ' + (error.response?.data?.message || error.message))
    }
  }

  const resetForm = () => {
    setEditingItem(null)
    setFormData({
      name: '',
      type: '중앙동아리',
      category: '',
      description: '',
      contact: '',
      recruitmentPeriod: ''
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="manager-container">
      <h2>{editingItem ? '동아리 수정' : '동아리 추가'}</h2>

      <form className="manager-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>이름 *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>유형 *</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>카테고리</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="예: 음악, 스포츠, 학술 등"
            />
          </div>

          <div className="form-group">
            <label>모집기간</label>
            <input
              type="text"
              name="recruitmentPeriod"
              value={formData.recruitmentPeriod}
              onChange={handleChange}
              placeholder="예: 매 학기 초 2주간"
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

        <div className="form-group">
          <label>연락처</label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="예: Instagram @club_name"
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
        <h3>동아리 목록 ({items.length}개)</h3>
        <div className="items-grid">
          {items.map(item => (
            <div key={item._id} className="item-card">
              <div className="item-header">
                <h4>{item.name}</h4>
                <span className="item-category">{item.type}</span>
              </div>
              {item.category && <p className="item-location">🏷️ {item.category}</p>}
              {item.recruitmentPeriod && <p className="item-schedule">📅 {item.recruitmentPeriod}</p>}
              {item.description && <p className="item-description">{item.description}</p>}
              {item.contact && <p className="item-contact">📞 {item.contact}</p>}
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

export default ClubManager
