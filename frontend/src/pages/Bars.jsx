import { useState, useEffect } from 'react'
import axios from 'axios'

const categories = ['가성비', '맛', '술이 맛있는 곳', '분위기 좋은 곳']

function Bars() {
  const [bars, setBars] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBars()
  }, [selectedCategory])

  const fetchBars = async () => {
    try {
      const url = selectedCategory
        ? `/api/bars?category=${selectedCategory}`
        : '/api/bars'
      const response = await axios.get(url)
      setBars(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching bars:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div>
      <h1 className="page-title">술집 정보</h1>

      <div className="category-filter">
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

      <div className="card-grid">
        {bars.length === 0 ? (
          <p>등록된 술집이 없습니다.</p>
        ) : (
          bars.map(bar => (
            <div key={bar._id} className="card">
              <h3>{bar.name}</h3>
              <p className="category-badge">{bar.category}</p>
              {bar.description && <p>{bar.description}</p>}
              {bar.location && <p>위치: {bar.location}</p>}
              {bar.priceRange && <p>가격대: {bar.priceRange}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Bars
