import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from '../models/Restaurant.js';

dotenv.config();

const restaurants = [
  {
    name: '알촌',
    category: '가성비',
    description: '맵찔이를 위한 순한 알밥부터 스파이시 러버들을 위한 진매 알밥까지! 5천원도 안되는 가격에 식사할 수 있어요 :)',
    location: 'https://naver.me/5jJN9dqE',
    priceRange: '5,000원 미만',
    menu: ['순한 알밥', '진매 알밥'],
    rating: 4.5,
    tags: ['알밥', '가성비', '혼밥']
  },
  {
    name: '봉구스 밥버거',
    category: '가성비',
    description: '간단하게 한 끼 식사할 때 좋은 봉구스 밥버거입니다! 별 다른 설명은 필요 없다구요! 학교 근처라면 어디든 간다!',
    location: 'https://naver.me/G28wg8Uu',
    priceRange: '5,000~8,000원',
    menu: ['밥버거'],
    rating: 4.3,
    tags: ['밥버거', '간단식사', '배달']
  },
  {
    name: '돈불석쇠불고기',
    category: '가성비',
    description: '누가봐도 맛집처럼 구석에 자리잡힌 돈불! 가격도 가격, 맛도 맛 어느하나 안빠지는 돈불! 강남대를 다니면서 돈불을 안가본다? 4년을 헛되이 보낸거라능!',
    location: 'https://naver.me/x0XZVI55',
    priceRange: '8,000~12,000원',
    menu: ['석쇠불고기', '돈까스'],
    rating: 4.8,
    tags: ['불고기', '돈까스', '맛집', '필수방문']
  },
  {
    name: '더진국수육국밥',
    category: '가성비',
    description: '24시간 당신을 환영하는 더진! 국밥과 수육, 순대, 냉면의 향연. 간단하게 식사하기도, 친구들과 새벽까지 마시기도 좋아요!',
    location: 'https://naver.me/F88o9Ywy',
    priceRange: '8,000~15,000원',
    menu: ['국밥', '수육', '순대', '냉면'],
    rating: 4.4,
    contact: '24시간 영업',
    tags: ['국밥', '수육', '24시간', '새벽식사', '술안주']
  },
  {
    name: '강포식당',
    category: '가성비',
    description: '한식이 먹고싶어?? 당장 달려가! 8,000원의 백반정식! 싼데… 맛있고… 양까지 많아..? 꼭 가봐야죠!!',
    location: 'https://naver.me/GHYqWKVX',
    priceRange: '8,000원',
    menu: ['백반정식', '한식'],
    rating: 4.6,
    tags: ['한식', '백반', '가성비', '푸짐함']
  },
  {
    name: '분식백화점',
    category: '가성비',
    description: '떡볶이가 먹고싶은데… 떡볶이만 먹긴 아쉽다고? 여러가지 맛의 떡볶이/라볶이와 쫄면들! 깨알같은 파스타와 튀김들의 침투까지~ 근데 가장 비싼 메뉴가 11,000원도 안넘어가..? 테이블이 좁아서 불편한 건 감수할만 하다고!',
    location: 'https://naver.me/G7C4eeJ3',
    priceRange: '5,000~11,000원',
    menu: ['떡볶이', '라볶이', '쫄면', '파스타', '튀김'],
    rating: 4.5,
    tags: ['떡볶이', '분식', '다양한메뉴']
  }
];

const seedRestaurants = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // 기존 가성비 카테고리 식당 삭제 (중복 방지)
    await Restaurant.deleteMany({ category: '가성비' });
    console.log('기존 가성비 식당 데이터 삭제 완료');

    // 새 데이터 추가
    await Restaurant.insertMany(restaurants);
    console.log('6개 식당 데이터 추가 완료!');

    console.log('\n추가된 식당:');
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
