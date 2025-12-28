import { useState, useEffect } from 'react'
import axios from 'axios'
import './Calendar.css'

function Calendar() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await axios.get('/api/calendar')
      setEvents(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching events:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">로딩 중...</div>
  }

  return (
    <div className="calendar-page">
      <h1 className="page-title">학사일정</h1>

      <div className="events-list">
        {events.length === 0 ? (
          <p className="no-events">등록된 일정이 없습니다.</p>
        ) : (
          events.map(event => (
            <div key={event._id} className="event-card">
              <div className="event-date">
                {new Date(event.startDate).toLocaleDateString('ko-KR')}
                {event.endDate && ` - ${new Date(event.endDate).toLocaleDateString('ko-KR')}`}
              </div>
              <h3>{event.title}</h3>
              {event.description && <p>{event.description}</p>}
              {event.isImportant && <span className="important-badge">중요</span>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Calendar
