import './Home.css'

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>강남대학교 신입생을 위한 가이드</h1>
        <p>새내기 여러분, 환영합니다!</p>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>학사일정</h3>
          <p>중요한 학사 일정을 한눈에 확인하세요</p>
        </div>
        <div className="feature-card">
          <h3>맛집 정보</h3>
          <p>학교 주변 식당, 술집, 카페 정보</p>
        </div>
        <div className="feature-card">
          <h3>학교 서비스</h3>
          <p>순환버스, 기숙사, 헬스장, 장학금 정보</p>
        </div>
        <div className="feature-card">
          <h3>동아리</h3>
          <p>중앙동아리와 학부/과동아리 정보</p>
        </div>
        <div className="feature-card">
          <h3>교내 장소</h3>
          <p>힐링존, 도서관, 스터디룸 위치</p>
        </div>
        <div className="feature-card">
          <h3>시스템</h3>
          <p>수강신청, 톡방, 사용 가이드</p>
        </div>
      </div>
    </div>
  )
}

export default Home
