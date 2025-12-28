import { useState, useEffect } from 'react'
import axios from 'axios'

const serviceTypes = ['순환버스', '기숙사', '헬스장', '장학금']

function Services() {
  const [services, setServices] = useState([])
  const [selectedType, setSelectedType] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchServices()
  }, [selectedType])

  const fetchServices = async () => {
    try {
      const url = selectedType
        ? `/api/services?type=${selectedType}`
        : '/api/services'
      const response = await axios.get(url)
      setServices(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching services:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div>
      <h1 className="page-title">학교 서비스</h1>

      <div className="category-filter">
        <button
          className={`category-btn ${selectedType === '' ? 'active' : ''}`}
          onClick={() => setSelectedType('')}
        >
          전체
        </button>
        {serviceTypes.map(type => (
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
        {services.length === 0 ? (
          <p>등록된 서비스가 없습니다.</p>
        ) : (
          services.map(service => (
            <div key={service._id} className="card">
              <h3>{service.title}</h3>
              <p className="category-badge">{service.type}</p>
              {service.description && <p>{service.description}</p>}
              {service.schedule && <p>운영시간: {service.schedule}</p>}
              {service.location && <p>위치: {service.location}</p>}
              {service.contact && <p>문의: {service.contact}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Services
