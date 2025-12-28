import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from '../models/Restaurant.js';

dotenv.config();

const restaurants = [
  {
    name: '가장맛있는 족발',
    category: '맛',
    description: '대학생활에 고기는 빠질 수 없다! 일반 족발, 불족발, 보쌈, 반반족발 등 맛있는 족발을 다양하게 먹을 수 있어요! 식사 후 영수증에 도장찍어 2차로 교촌하면 점보팩이나 하이볼이 서비스',
    location: 'https://naver.me/xl0mcKic',
    priceRange: '15,000~25,000원',
    menu: ['일반 족발', '불족발', '보쌈', '반반족발'],
    rating: 4.7,
    tags: ['족발', '보쌈', '고기', '교촌제휴']
  },
  {
    name: '금복식당',
    category: '맛',
    description: '생긴지 얼마 안된 다크호스! 맛있는 국수 + 수육집! 얼큰 1단계는 마라탕 1.5~2단계 정도! 얼큰 2단계는 불닭, 얼큰 3단계 국물까지 완판 시에 3만원 쿠폰이 주어져요! 수육 곁들임도 맛있고, 만두도 맛있는 집인데 가격도 비싸지 않아서 좋아요~',
    location: 'https://naver.me/5Bwh7wpx',
    priceRange: '8,000~15,000원',
    menu: ['국수', '수육', '만두', '얼큰국수'],
    rating: 4.8,
    tags: ['국수', '수육', '맵기챌린지', '신생맛집']
  },
  {
    name: '호식당',
    category: '맛',
    description: '항상 나오는 강남대 대표 일식 맛집! 연어/새우/대창 등등 덮밥과 다양한 튀김이 올라간 카레까지! 점심시간에 가면 항상 웨이팅이 있어요!',
    location: 'https://naver.me/Fcml3E7a',
    priceRange: '9,000~15,000원',
    menu: ['연어덮밥', '새우덮밥', '대창덮밥', '카레'],
    rating: 4.9,
    tags: ['일식', '덮밥', '웨이팅맛집', '강남대대표']
  },
  {
    name: '연정',
    category: '맛',
    description: '가격대는 비싸지만 맛있는 초밥집! 연정 특선 초밥이 정말 맛있어요! 발사믹 샐러드는 기본에, 맛있는 사케까지 먹을 수 있는 연정입니다~',
    location: 'https://naver.me/5Q3jBPwE',
    priceRange: '20,000~40,000원',
    menu: ['특선 초밥', '발사믹 샐러드', '사케'],
    rating: 4.8,
    tags: ['일식', '초밥', '고급', '사케']
  },
  {
    name: '핵밥',
    category: '맛',
    description: '타 가게보다 메뉴가 다양, 식당도 넓은 핵밥! 혼밥석도 마련돼있어 가게가 넓어도 외롭지 않아요! 생긴지 얼마 안돼 깔끔하고 꽤괜한 식당입니다~',
    location: 'https://naver.me/x1mTtAz0',
    priceRange: '8,000~12,000원',
    menu: ['덮밥', '정식'],
    rating: 4.5,
    tags: ['혼밥', '다양한메뉴', '깔끔', '넓은공간']
  },
  {
    name: '한성 양꼬치',
    category: '맛',
    description: '일식만 알려주면 서운하다! 중식은?? 기본 양꼬치부터 마라맛나는 얼큰 양꼬치까지! 마라탕에 옥수수면을 넣은듯한 온면과 여러 중식 메뉴들도! 모두 정말 맛있고 무엇보다 연태고량주로 만든 하이볼이 기가 막혀요~',
    location: 'https://naver.me/FRLTpJJa',
    priceRange: '12,000~25,000원',
    menu: ['양꼬치', '얼큰 양꼬치', '마라탕', '온면', '연태고량주 하이볼'],
    rating: 4.7,
    tags: ['중식', '양꼬치', '마라탕', '하이볼']
  },
  {
    name: '쏘어',
    category: '맛',
    description: '이번엔 양식차례! 데이트하러 가기 좋은 쏘어! 대학가치곤 가격대가 있는 만큼 맛있는 양식집! 다양한 파스타와 볶음밥/리조또 등등 메뉴 고르다가 시간 다 갈듯…?',
    location: 'https://naver.me/FdC6JtDY',
    priceRange: '15,000~25,000원',
    menu: ['파스타', '볶음밥', '리조또'],
    rating: 4.6,
    tags: ['양식', '파스타', '데이트', '분위기']
  }
];

const seedRestaurants = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // 기존 맛 카테고리 식당 삭제 (중복 방지)
    await Restaurant.deleteMany({ category: '맛' });
    console.log('기존 맛 카테고리 식당 데이터 삭제 완료');

    // 새 데이터 추가
    await Restaurant.insertMany(restaurants);
    console.log('7개 식당 데이터 추가 완료!');

    console.log('\n추가된 식당 (맛 카테고리):');
    restaurants.forEach((r, i) => {
      console.log(`${i + 1}. ${r.name} - ${r.priceRange}`);
    });

    mongoose.connection.close();
    console.log('\nMongoDB 연결 종료');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedRestaurants();
