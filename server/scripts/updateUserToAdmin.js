import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

// .env 파일 로드
dotenv.config();

const updateUserToAdmin = async () => {
  try {
    // MongoDB 연결
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/forthefreshmen');

    console.log('MongoDB 연결 성공');

    // 학번으로 사용자 찾기
    const studentId = '202404030';
    const user = await User.findOne({ studentId });

    if (!user) {
      console.log(`학번 ${studentId}에 해당하는 사용자를 찾을 수 없습니다.`);
      process.exit(1);
    }

    console.log(`사용자 발견: ${user.name} (${user.email})`);
    console.log(`현재 역할: ${user.role}`);

    // Admin으로 역할 변경
    user.role = 'Admin';
    await user.save();

    console.log(`✅ ${user.name}님의 역할이 Admin으로 변경되었습니다!`);
    console.log(`새로운 역할: ${user.role}`);

    // 연결 종료
    await mongoose.connection.close();
    console.log('MongoDB 연결 종료');
    process.exit(0);
  } catch (error) {
    console.error('오류 발생:', error);
    process.exit(1);
  }
};

updateUserToAdmin();
