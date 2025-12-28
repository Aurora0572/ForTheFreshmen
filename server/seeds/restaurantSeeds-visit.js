import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from '../models/Restaurant.js';

dotenv.config();

const restaurants = [
  {
    name: '피자스쿨',
    category: '한 번쯤 가보면 좋은 곳',
    description: '이거 어디서 나는 피자냄새야?? 강남대를 쭉 내려가다보면 나는 피자냄새의 주범! 생각보다 테이블 개수가 적지 않네?? 가끔가다 피자 생각날 때 친구랑 한판 순삭하러 가보자구!',
    location: 'https://naver.me/5UEWQchl',
    priceRange: '10,000~20,000원',
    menu: ['피자', '치킨', '파스타'],
    rating: 4.4,
    tags: ['피자', '치킨', '친구모임', '피자냄새']
  }
];

const seedRestaurants = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // 기존 "한 번쯤 가보면 좋은 곳" 카테고리 식당 삭제 (중복 방지)
    await Restaurant.deleteMany({ category: '한 번쯤 가보면 좋은 곳' });
    console.log('기존 "한 번쯤 가보면 좋은 곳" 카테고리 식당 데이터 삭제 완료');

    // 새 데이터 추가
    await Restaurant.insertMany(restaurants);
    console.log(`${restaurants.length}개 식당 데이터 추가 완료!`);

    console.log('\n추가된 식당 (한 번쯤 가보면 좋은 곳):');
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
