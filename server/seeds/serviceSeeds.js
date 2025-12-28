import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Service from '../models/Service.js';

dotenv.config();

const services = [
  {
    type: '순환버스',
    title: '달구지 (캠퍼스 순환버스)',
    description: '강남대 캠퍼스 내 순환버스 달구지입니다. 유비칸차량관제 앱으로 실시간 위치를 확인할 수 있습니다.',
    schedule: '학기 중 운행 (방학 중 운행 안함)',
    location: '캠퍼스 전역',
    contact: '유비칸차량관제 앱 이용',
    details: {
      appName: '유비칸차량관제',
      loginId: 'yiknu01',
      loginPassword: 'yiknu01',
      features: [
        '노선 선택 시 현재 차량 위치 확인 가능',
        '약 2분의 오차 시간 발생',
        '우측 하단 지도 표시로 전체 차량 확인 가능',
        '방학 중에는 응답없음으로 표시됨'
      ],
      usage: [
        '1. 유비칸차량관제 앱 다운로드',
        '2. ID: yiknu01, PW: yiknu01 입력 후 로그인',
        '3. 노선 선택하여 차량 위치 확인',
        '4. 필요시 우측 하단 지도 표시로 전체 차량 확인'
      ]
    },
    links: [
      'Google Play Store 또는 App Store에서 "유비칸차량관제" 검색'
    ]
  }
];

const seedServices = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // 기존 순환버스 서비스 데이터 삭제 (중복 방지)
    await Service.deleteMany({ type: '순환버스' });
    console.log('기존 순환버스 서비스 데이터 삭제 완료');

    // 새 데이터 추가
    await Service.insertMany(services);
    console.log(`${services.length}개 서비스 데이터 추가 완료!`);

    console.log('\n추가된 서비스:');
    services.forEach((s, i) => {
      console.log(`${i + 1}. ${s.title}`);
      console.log(`   - 타입: ${s.type}`);
      console.log(`   - 앱: ${s.details.appName}`);
      console.log(`   - 로그인: ${s.details.loginId} / ${s.details.loginPassword}`);
    });

    mongoose.connection.close();
    console.log('\nMongoDB 연결 종료');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedServices();
