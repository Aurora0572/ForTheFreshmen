import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Bearer 토큰에서 토큰 추출
      token = req.headers.authorization.split(' ')[1];

      // 토큰 검증
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 사용자 정보를 요청에 추가 (비밀번호 제외)
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: '사용자를 찾을 수 없습니다' });
      }

      if (!req.user.isActive) {
        return res.status(401).json({ message: '비활성화된 계정입니다' });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: '인증 토큰이 유효하지 않습니다' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: '인증 토큰이 없습니다' });
  }
};

// 관리자 권한 확인
export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'Admin') {
    next();
  } else {
    res.status(403).json({ message: '관리자 권한이 필요합니다' });
  }
};

// 운영진 이상 권한 확인
export const executive = (req, res, next) => {
  if (req.user && (req.user.role === 'Executive' || req.user.role === 'Admin')) {
    next();
  } else {
    res.status(403).json({ message: '운영진 이상의 권한이 필요합니다' });
  }
};
