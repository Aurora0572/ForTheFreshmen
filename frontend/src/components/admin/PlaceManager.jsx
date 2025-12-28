import { useState, useEffect } from 'react'
import axios from 'axios'
import './Manager.css'

function PlaceManager() {
  const [items, setItems] = useState([])
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    type: '힐링존',
    location: '',
    description: '',
    facilities: ''
  })

  const types = ['힐링존', '흡연장', '도서관', '스터디룸']

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const response = await axios.get('/api/places')
      setItems(response.data)
    } catch (error) {
      console.error('Error fetching places:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('token')

    try {
      if (editingItem) {
        await axios.put(`/api/places/${editingItem._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      } else {
        await axios.post('/api/places', formData, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
      fetchItems()
      resetForm()
      alert(editingItem ? '수정되었습니다' : '추가되었습니다')
    } catch (error) {
      console.error('Error saving place:', error)
      alert('오류가 발생했습니다: ' + (error.response?.data?.message || error.message))
    }
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      type: item.type,
      location: item.location,
      description: item.description || '',
      facilities: item.facilities || ''
    })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return

    const token = localStorage.getItem('token')
    try {
      await axios.delete(`/api/places/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchItems()
      alert('삭제되었습니다')
    } catch (error) {
      console.error('Error deleting place:', error)
      alert('삭제 실패: ' + (error.response?.data?.message || error.message))
    }
  }

  const resetForm = () => {
    setEditingItem(null)
    setFormData({
      name: '',
      type: '힐링존',
      location: '',
      description: '',
      facilities: ''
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
      <h2>{editingItem ? '장소 수정' : '장소 추가'}</h2>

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

        <div className="form-group">
          <label>위치 *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            placeholder="예: 학생회관 2층"
          />
        </div>

        <div className="form-group">
          <label>시설/편의시설</label>
          <input
            type="text"
            name="facilities"
            value={formData.facilities}
            onChange={handleChange}
            placeholder="예: 콘센트, Wi-Fi, 소파"
          />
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
        <h3>장소 목록 ({items.length}개)</h3>
        <div className="items-grid">
          {items.map(item => (
            <div key={item._id} className="item-card">
              <div className="item-header">
                <h4>{item.name}</h4>
                <span className="item-category">{item.type}</span>
              </div>
              <p className="item-location">📍 {item.location}</p>
              {item.facilities && <p className="item-facilities">🛠️ {item.facilities}</p>}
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

export default PlaceManager
