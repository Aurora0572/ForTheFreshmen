import { useState, useEffect } from 'react'
import axios from 'axios'

const clubTypes = ['중앙동아리', '학부동아리', '과동아리']

function Clubs() {
  const [clubs, setClubs] = useState([])
  const [selectedType, setSelectedType] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchClubs()
  }, [selectedType])

  const fetchClubs = async () => {
    try {
      const url = selectedType
        ? `/api/clubs?type=${selectedType}`
        : '/api/clubs'
      const response = await axios.get(url)
      setClubs(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching clubs:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div>
      <h1 className="page-title">동아리 정보</h1>

      <div className="info-box">
        <h3>동아리 정보 찾는 법</h3>
        <p>강남대학교 학생포털 → 학생생활 → 동아리 메뉴에서 확인할 수 있습니다.</p>
      </div>

      <div className="category-filter">
        <button
          className={`category-btn ${selectedType === '' ? 'active' : ''}`}
          onClick={() => setSelectedType('')}
        >
          전체
        </button>
        {clubTypes.map(type => (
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
        {clubs.length === 0 ? (
          <p>등록된 동아리가 없습니다.</p>
        ) : (
          clubs.map(club => (
            <div key={club._id} className="card">
              <h3>{club.name}</h3>
              <p className="category-badge">{club.type}</p>
              {club.category && <p>분야: {club.category}</p>}
              {club.description && <p>{club.description}</p>}
              {club.contact && <p>문의: {club.contact}</p>}
              {club.sns && (
                <div className="sns-links">
                  {club.sns.instagram && <a href={club.sns.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
                  {club.sns.facebook && <a href={club.sns.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Clubs
