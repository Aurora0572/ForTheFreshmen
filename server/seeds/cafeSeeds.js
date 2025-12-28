import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Cafe from '../models/Cafe.js';

dotenv.config();

const cafes = [
  // 교내 카페
  {
    name: '블룸즈버리 (샬롬관)',
    type: '교내',
    category: '교내카페',
    description: '샬롬관 B1에 위치한 블룸즈버리. 천은관에 비해 비교적 넓습니다!',
    location: '샬롬관 B1',
    features: ['교내', '넓은 공간'],
    rating: 4.3,
    tags: ['교내카페', '샬롬관', '넓음']
  },
  {
    name: '블룸즈버리 (천은관)',
    type: '교내',
    category: '교내카페',
    description: '천은관 B1에 위치한 블룸즈버리.',
    location: '천은관 B1',
    features: ['교내', '접근성'],
    rating: 4.2,
    tags: ['교내카페', '천은관']
  },

  // 교외 카페 - 공부하기 좋은 곳
  {
    name: '에이바우트',
    type: '교외',
    category: '공부하기 좋은 곳',
    description: '대부분의 학생들이 공부하러 이용해서 매우 조용함! 1인석이 많아서 혼카공하러가기 안성맞춤. 안쪽에 있는 좌석에서는 시험기간에 데이트 겸 카공하기도 좋아요~',
    location: '강남대역 경전철 맞은편',
    features: ['조용함', '1인석 많음', '카공', '혼공'],
    rating: 4.7,
    openingHours: '매일 운영',
    tags: ['카공', '혼공', '조용함', '1인석']
  },

  // 교외 카페 - 놀기 좋은 곳
  {
    name: '블랙탑',
    type: '교외',
    category: '놀기 좋은 곳',
    description: '유사 고양이카페! 강남대 입구에서 한 블럭 아래 우측에 있어요! 일반 고양이 카페와는 다르게 카페 안에 많은 고양이들과 레브라도 리트리버 한 마리가 상주! 시간제한 없이 1인 1음료 시 고양이와 보드게임, 각종 만화들은 무제한으로 즐길 수 있는 카페. 조용해서 카공으로도 좋아요 :)',
    location: '강남대 입구 한 블럭 아래 우측',
    features: ['고양이', '강아지', '보드게임', '만화', '시간제한 없음'],
    rating: 4.8,
    openingHours: '1인 1음료',
    tags: ['고양이카페', '애견카페', '보드게임', '만화', '힐링']
  },

  // 교외 카페 - 시간 떨우기 좋은 곳
  {
    name: '스타벅스',
    type: '교외',
    category: '시간 떼우기 좋은 곳',
    description: '카공하기에 안성맞춤이라기엔 좀 시끌벅적… 막 놀러가기엔..! 테이블에 비해 사람이 많은… 친구들과 시간 때우러 가기 딱 좋아요!',
    location: '강남대역 경전철 맞은편',
    features: ['프랜차이즈', '접근성 좋음'],
    rating: 4.2,
    tags: ['스타벅스', '프랜차이즈', '시간때우기']
  },
  {
    name: '백억커피',
    type: '교외',
    category: '시간 떼우기 좋은 곳',
    description: '시네마 간식들(특히 팝콘!)이 맛있는 카페. 간혹 카공하러 가기도 하지만 테이블이 막 많진 않아서 눈치게임 필수! 지나가다가 테이크 아웃 하기도 좋아요! 팝콘 말고도 맛있는 간식들이 많으니 한 번쯤 가보세요~',
    location: '강남대역 2블럭 아래 좌측',
    priceRange: '5,000~8,000원',
    features: ['팝콘', '시네마간식', '테이크아웃'],
    rating: 4.5,
    tags: ['팝콘', '간식', '테이크아웃', '시네마간식']
  }
];

const seedCafes = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // 기존 카페 데이터 모두 삭제 (중복 방지)
    await Cafe.deleteMany({});
    console.log('기존 카페 데이터 삭제 완료');

    // 새 데이터 추가
    await Cafe.insertMany(cafes);
    console.log(`${cafes.length}개 카페 데이터 추가 완료!`);

    console.log('\n추가된 카페:');
    console.log('\n[교내 카페]');
    cafes.filter(c => c.type === '교내').forEach((c, i) => {
      console.log(`${i + 1}. ${c.name} - ${c.location}`);
    });

    console.log('\n[교외 카페 - 공부하기 좋은 곳]');
    cafes.filter(c => c.category === '공부하기 좋은 곳').forEach((c, i) => {
      console.log(`${i + 1}. ${c.name} - ${c.location}`);
    });

    console.log('\n[교외 카페 - 놀기 좋은 곳]');
    cafes.filter(c => c.category === '놀기 좋은 곳').forEach((c, i) => {
      console.log(`${i + 1}. ${c.name} - ${c.location}`);
    });

    console.log('\n[교외 카페 - 시간 떼우기 좋은 곳]');
    cafes.filter(c => c.category === '시간 떼우기 좋은 곳').forEach((c, i) => {
      console.log(`${i + 1}. ${c.name} - ${c.location}`);
    });

    mongoose.connection.close();
    console.log('\nMongoDB 연결 종료');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedCafes();
