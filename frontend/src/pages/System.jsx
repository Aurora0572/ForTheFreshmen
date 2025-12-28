import { useState, useEffect } from 'react'
import axios from 'axios'
import './System.css'

function System() {
  const [courseInfo, setCourseInfo] = useState(null)
  const [guide, setGuide] = useState(null)

  useEffect(() => {
    fetchSystemInfo()
  }, [])

  const fetchSystemInfo = async () => {
    try {
      const [courseRes, guideRes] = await Promise.all([
        axios.get('/api/system/course-registration'),
        axios.get('/api/system/guide')
      ])
      setCourseInfo(courseRes.data)
      setGuide(guideRes.data)
    } catch (error) {
      console.error('Error fetching system info:', error)
    }
  }

  return (
    <div className="system-page">
      <h1 className="page-title">시스템 안내</h1>

      <section className="systems-section">
        <h2 className="section-title">학교 주요 시스템</h2>
        <p className="section-description">강남대학교의 다양한 온라인 시스템을 소개합니다. 각 시스템을 잘 활용하면 학교생활이 훨씬 편리해집니다!</p>

        <div className="system-grid">
          <div className="system-card">
            <h3>종합정보시스템</h3>
            <p className="system-subtitle">말그대로 여러분들에 대한 종합적인 정보를 담고 있습니다!</p>
            <ul className="feature-list">
              <li>강의평가 (중간, 기말 시즌에 진행)</li>
              <li>전공신청/변경신청 (복전 신청이나 전과 신청)</li>
              <li>수강신청결과확인</li>
              <li>성적확인</li>
              <li>기숙사 신청</li>
              <li>등록금 관련</li>
            </ul>
          </div>

          <div className="system-card">
            <h3>참인재시스템</h3>
            <ul className="feature-list">
              <li>i-로드맵 (예비수강신청을 위한 장바구니 시스템 맞습니다!)</li>
              <li>비교과 프로그램 (인학이나 학교 행사 후 만족도 조사, 마일리지 적립)</li>
              <li>역량 및 특성진단 평가</li>
            </ul>
          </div>

          <div className="system-card">
            <h3>이러닝캠퍼스</h3>
            <p className="system-subtitle">정말정말 자주 사용합니다!</p>
            <p className="system-note">(모바일 - 코스모스 앱)</p>
            <ul className="feature-list">
              <li>온라인 강의 시청</li>
              <li>과제 제출</li>
              <li>공지 확인</li>
            </ul>
          </div>

          <div className="system-card">
            <h2>수강신청</h2>
            <p className="system-subtitle">진짜... 젤 중요하죠</p>
            <p className="system-note">수강신청기간, 예비수강신청기간에만 열립니다!</p>
            <p className="notice">(공지 정도는 확인 가능해요)</p>
            {courseInfo && (
              <>
                <p>{courseInfo.info}</p>
                {courseInfo.links && courseInfo.links.map((link, index) => (
                  <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="system-link">
                    {link.name}
                  </a>
                ))}
              </>
            )}
          </div>

          <div className="system-card">
            <h3>대학일자리플러스센터</h3>
            <p className="system-subtitle">맞춤형 프로그램 신청용인가봐요!!</p>
            <p className="notice">(나름 학교에서 이런저런 프로그램, 상담 많이 합니다!)</p>
          </div>

          <div className="system-card">
            <h3>중앙도서관</h3>
            <ul className="feature-list">
              <li>책 대출 현황</li>
              <li>열람석 예약</li>
              <li>외부 논문 사이트 연결 가능</li>
            </ul>
            <p className="notice important">나중에 과제하실 때 따로 돈들여서 외부사이트 가입하지 마시고 학교로그인 하시면 거의 다 열람 가능하니 참고하세요!</p>
          </div>

          <div className="system-card">
            <h3>메일</h3>
            <p>나중에 학교 메일 가입하시면 됩니다!</p>
            <p className="notice">여러 사이트의 유료 버전을 무료로, 혹은 반값으로 이용하실 수 있습니다!</p>
          </div>
        </div>
      </section>

      <section className="additional-info">
        <div className="system-card">
          <h2>신입생 톡방</h2>
          <p>학과별 신입생 단체 카톡방에서 다양한 정보를 공유하세요!</p>
          <p className="notice">톡방 링크는 학생회를 통해 안내됩니다.</p>
        </div>

        <div className="system-card">
          <h2>홈페이지 사용 가이드</h2>
          {guide && (
            <>
              <p>{guide.description}</p>
              <h3>주요 기능</h3>
              <ul>
                {guide.features && guide.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </div>
  )
}

export default System
