import { useState, useEffect, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import './Admin.css'
import RestaurantManager from '../components/admin/RestaurantManager'
import BarManager from '../components/admin/BarManager'
import CafeManager from '../components/admin/CafeManager'
import ServiceManager from '../components/admin/ServiceManager'
import ClubManager from '../components/admin/ClubManager'
import PlaceManager from '../components/admin/PlaceManager'
import CalendarManager from '../components/admin/CalendarManager'
import UserManager from '../components/admin/UserManager'
import InquiryManager from '../components/admin/InquiryManager'

function Admin() {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('users')

  useEffect(() => {
    // Check if user is Admin or Executive
    if (!user || (user.role !== 'Admin' && user.role !== 'Executive')) {
      navigate('/')
    }
  }, [user, navigate])

  if (!user || (user.role !== 'Admin' && user.role !== 'Executive')) {
    return null
  }

  const tabs = [
    { id: 'users', label: '사용자 관리', component: UserManager },
    { id: 'inquiries', label: '문의 관리', component: InquiryManager },
    { id: 'restaurants', label: '식당', component: RestaurantManager },
    { id: 'bars', label: '술집', component: BarManager },
    { id: 'cafes', label: '카페', component: CafeManager },
    { id: 'services', label: '서비스', component: ServiceManager },
    { id: 'clubs', label: '동아리', component: ClubManager },
    { id: 'places', label: '장소', component: PlaceManager },
    { id: 'calendar', label: '학사일정', component: CalendarManager },
  ]

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1 className="page-title">관리자 패널</h1>
        <p className="admin-subtitle">
          {user.name}님 ({user.role})
        </p>
      </div>

      <div className="admin-container">
        <div className="admin-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="admin-content">
          {ActiveComponent && <ActiveComponent />}
        </div>
      </div>
    </div>
  )
}

export default Admin
