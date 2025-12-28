# ForTheFreshmen
강남대학교 신입생들을 위한 웹사이트

## 프로젝트 소개

강남대학교 새내기들이 학교 생활에 필요한 정보를 쉽게 얻을 수 있도록 만든 신입생 전용 홈페이지입니다.

### 주요 기능

1. **회원 인증** - JWT 기반 로그인/회원가입 (Member, Executive, Admin 역할)
2. **학사일정** - PDF/한글 파일을 읽어 캘린더로 변환
3. **식당 리스트** - 가성비, 맛, 한 번쯤 가보면 좋은 곳, 배달로 자주 시키는 곳
4. **술집 리스트** - 가성비, 맛, 술이 맛있는 곳, 분위기 좋은 곳
5. **카페 리스트** - 교내/교외 카페 정보 (공부하기 좋은 곳, 놀기 좋은 곳, 시간 떼우기 좋은 곳, 기타)
6. **학교 서비스** - 순환버스(달구지), 기숙사, 헬스장, 장학금 정보
7. **동아리** - 동아리 정보 찾는 법, 중앙동아리, 학부/과동아리 리스트
8. **교내 장소** - 힐링존, 흡연장, 도서관, 스터디룸
9. **시스템** - 수강신청, 신입생 톡방, 홈페이지 설명

## 기술 스택

### Frontend
- React 18
- React Router v6
- Axios
- Vite

### Backend
- Node.js
- Express
- MongoDB (Mongoose)
- JWT (인증)
- bcryptjs (비밀번호 암호화)
- Multer (파일 업로드)

## 프로젝트 구조

```
ForTheFreshmen/
├── frontend/                # React 프론트엔드
│   ├── public/
│   ├── src/
│   │   ├── components/      # 재사용 가능한 컴포넌트
│   │   │   └── Navbar.jsx
│   │   ├── context/         # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── pages/           # 페이지 컴포넌트
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Calendar.jsx
│   │   │   ├── Restaurants.jsx
│   │   │   ├── Bars.jsx
│   │   │   ├── Cafes.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Clubs.jsx
│   │   │   ├── Places.jsx
│   │   │   └── System.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── server/                  # Node.js 백엔드
    ├── models/              # MongoDB 스키마
    │   ├── User.js
    │   ├── Restaurant.js
    │   ├── Bar.js
    │   ├── Cafe.js
    │   ├── Service.js
    │   ├── Club.js
    │   ├── Place.js
    │   └── Calendar.js
    ├── middleware/          # 미들웨어
    │   └── auth.js
    ├── routes/              # API 라우트
    │   ├── authRoutes.js
    │   ├── restaurantRoutes.js
    │   ├── barRoutes.js
    │   ├── cafeRoutes.js
    │   ├── serviceRoutes.js
    │   ├── clubRoutes.js
    │   ├── placeRoutes.js
    │   ├── calendarRoutes.js
    │   └── systemRoutes.js
    ├── uploads/             # 업로드된 파일
    ├── .env                 # 환경 변수
    ├── .env.example         # 환경 변수 예시
    ├── server.js            # 서버 진입점
    └── package.json
```

## 설치 및 실행

### 1. 저장소 클론

```bash
git clone https://github.com/your-username/ForTheFreshmen.git
cd ForTheFreshmen
```

### 2. Backend 설정

```bash
cd server
npm install
```

`.env` 파일이 이미 설정되어 있습니다. 필요시 수정하세요.

### 3. Frontend 설정

```bash
cd ../frontend
npm install
```

### 4. 실행

**Backend 서버 실행:**
```bash
cd server
npm run dev
```
서버는 http://localhost:5000 에서 실행됩니다.

**Frontend 개발 서버 실행:**
```bash
cd frontend
npm run dev
```
프론트엔드는 http://localhost:3000 에서 실행됩니다.

## API 엔드포인트

### 인증 (Authentication)
- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인
- `GET /api/auth/me` - 현재 사용자 정보 조회 (인증 필요)
- `PUT /api/auth/change-password` - 비밀번호 변경 (인증 필요)
- `POST /api/auth/logout` - 로그아웃

**사용자 역할 (Role)**
- `Member` - 일반 회원
- `Executive` - 운영진
- `Admin` - 관리자

### 식당 (Restaurants)
- `GET /api/restaurants` - 모든 식당 조회
- `GET /api/restaurants?category=가성비` - 카테고리별 조회
- `GET /api/restaurants/:id` - 특정 식당 조회
- `POST /api/restaurants` - 새 식당 추가
- `PUT /api/restaurants/:id` - 식당 정보 수정
- `DELETE /api/restaurants/:id` - 식당 삭제

### 술집 (Bars)
- `GET /api/bars` - 모든 술집 조회
- `GET /api/bars?category=가성비` - 카테고리별 조회
- `GET /api/bars/:id` - 특정 술집 조회
- `POST /api/bars` - 새 술집 추가
- `PUT /api/bars/:id` - 술집 정보 수정
- `DELETE /api/bars/:id` - 술집 삭제

### 카페 (Cafes)
- `GET /api/cafes` - 모든 카페 조회
- `GET /api/cafes?type=교내&category=공부하기 좋은 곳` - 필터링 조회
- `GET /api/cafes/:id` - 특정 카페 조회
- `POST /api/cafes` - 새 카페 추가
- `PUT /api/cafes/:id` - 카페 정보 수정
- `DELETE /api/cafes/:id` - 카페 삭제

### 서비스 (Services)
- `GET /api/services` - 모든 서비스 조회
- `GET /api/services?type=순환버스` - 타입별 조회
- `GET /api/services/:id` - 특정 서비스 조회
- `POST /api/services` - 새 서비스 추가
- `PUT /api/services/:id` - 서비스 정보 수정
- `DELETE /api/services/:id` - 서비스 삭제

### 동아리 (Clubs)
- `GET /api/clubs` - 모든 동아리 조회
- `GET /api/clubs?type=중앙동아리` - 타입별 조회
- `GET /api/clubs/:id` - 특정 동아리 조회
- `POST /api/clubs` - 새 동아리 추가
- `PUT /api/clubs/:id` - 동아리 정보 수정
- `DELETE /api/clubs/:id` - 동아리 삭제

### 장소 (Places)
- `GET /api/places` - 모든 장소 조회
- `GET /api/places?type=도서관` - 타입별 조회
- `GET /api/places/:id` - 특정 장소 조회
- `POST /api/places` - 새 장소 추가
- `PUT /api/places/:id` - 장소 정보 수정
- `DELETE /api/places/:id` - 장소 삭제

### 학사일정 (Calendar)
- `GET /api/calendar` - 모든 일정 조회
- `GET /api/calendar?startDate=2024-01-01&endDate=2024-12-31` - 기간별 조회
- `GET /api/calendar/:id` - 특정 일정 조회
- `POST /api/calendar` - 새 일정 추가
- `POST /api/calendar/upload` - PDF/한글 파일 업로드
- `PUT /api/calendar/:id` - 일정 수정
- `DELETE /api/calendar/:id` - 일정 삭제

### 시스템 (System)
- `GET /api/system/course-registration` - 수강신청 정보
- `GET /api/system/chat-rooms` - 신입생 톡방 정보
- `GET /api/system/guide` - 홈페이지 가이드

## 개발 계획

- [ ] PDF 파싱 기능 구현
- [ ] 한글 파일(.hwp) 파싱 기능 구현
- [ ] 이미지 업로드 기능 추가
- [ ] 사용자 인증 시스템
- [ ] 관리자 페이지
- [ ] 반응형 디자인 개선
- [ ] 검색 기능
- [ ] 즐겨찾기 기능

## 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 라이센스

이 프로젝트는 MIT 라이센스를 따릅니다.

## 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해주세요.
