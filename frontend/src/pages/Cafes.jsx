import { useState, useEffect } from 'react'
import axios from 'axios'

const types = ['교내', '교외']
const categories = ['공부하기 좋은 곳', '놀기 좋은 곳', '시간 떼우기 좋은 곳', '기타']

function Cafes() {
  const [cafes, setCafes] = useState([])
  const [selectedType, setSelectedType] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCafes()
  }, [selectedType, selectedCategory])

  const fetchCafes = async () => {
    try {
      let url = '/api/cafes?'
      if (selectedType) url += `type=${selectedType}&`
      if (selectedCategory) url += `category=${selectedCategory}`
      const response = await axios.get(url)
      setCafes(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching cafes:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div>
      <h1 className="page-title">카페 정보</h1>

      <div className="category-filter">
        <div>
          <strong>위치:</strong>
          <button
            className={`category-btn ${selectedType === '' ? 'active' : ''}`}
            onClick={() => setSelectedType('')}
          >
            전체
          </button>
          {types.map(type => (
            <button
              key={type}
              className={`category-btn ${selectedType === type ? 'active' : ''}`}
              onClick={() => setSelectedType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        {selectedType === '교외' && (
          <div>
            <strong>카테고리:</strong>
            <button
              className={`category-btn ${selectedCategory === '' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('')}
            >
              전체
            </button>
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="card-grid">
        {cafes.length === 0 ? (
          <p>등록된 카페가 없습니다.</p>
        ) : (
          cafes.map(cafe => (
            <div key={cafe._id} className="card">
              <h3>{cafe.name}</h3>
              <p className="category-badge">{cafe.type}</p>
              {cafe.category && <p className="category-badge">{cafe.category}</p>}
              {cafe.description && <p>{cafe.description}</p>}
              {cafe.location && <p>위치: {cafe.location}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Cafes
