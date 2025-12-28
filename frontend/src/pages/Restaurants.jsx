import { useState, useEffect } from 'react'
import axios from 'axios'

const categories = ['가성비', '맛', '한 번쯤 가보면 좋은 곳', '배달로 자주 시키는 곳']

function Restaurants() {
  const [restaurants, setRestaurants] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRestaurants()
  }, [selectedCategory])

  const fetchRestaurants = async () => {
    try {
      const url = selectedCategory
        ? `/api/restaurants?category=${selectedCategory}`
        : '/api/restaurants'
      const response = await axios.get(url)
      setRestaurants(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching restaurants:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div>
      <h1 className="page-title">식당 정보</h1>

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
        {restaurants.length === 0 ? (
          <p>등록된 식당이 없습니다.</p>
        ) : (
          restaurants.map(restaurant => (
            <div key={restaurant._id} className="card">
              <h3>{restaurant.name}</h3>
              <p className="category-badge">{restaurant.category}</p>
              {restaurant.description && <p>{restaurant.description}</p>}
              {restaurant.location && <p>위치: {restaurant.location}</p>}
              {restaurant.priceRange && <p>가격대: {restaurant.priceRange}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Restaurants
