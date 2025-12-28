import { useState, useEffect } from 'react'
import axios from 'axios'

const placeTypes = ['힐링존', '흡연장', '도서관', '스터디룸']

function Places() {
  const [places, setPlaces] = useState([])
  const [selectedType, setSelectedType] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPlaces()
  }, [selectedType])

  const fetchPlaces = async () => {
    try {
      const url = selectedType
        ? `/api/places?type=${selectedType}`
        : '/api/places'
      const response = await axios.get(url)
      setPlaces(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching places:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div>
      <h1 className="page-title">교내 장소</h1>

      <div className="category-filter">
        <button
          className={`category-btn ${selectedType === '' ? 'active' : ''}`}
          onClick={() => setSelectedType('')}
        >
          전체
        </button>
        {placeTypes.map(type => (
          <button
            key={type}
            className={`category-btn ${selectedType === type ? 'active' : ''}`}
            onClick={() => setSelectedType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {places.length === 0 ? (
          <p>등록된 장소가 없습니다.</p>
        ) : (
          places.map(place => (
            <div key={place._id} className="card">
              <h3>{place.name}</h3>
              <p className="category-badge">{place.type}</p>
              {place.building && <p>건물: {place.building}</p>}
              {place.floor && <p>층: {place.floor}</p>}
              {place.location && <p>위치: {place.location}</p>}
              {place.description && <p>{place.description}</p>}
              {place.openingHours && <p>운영시간: {place.openingHours}</p>}
              {place.capacity && <p>수용인원: {place.capacity}명</p>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Places
