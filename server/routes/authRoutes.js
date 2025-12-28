import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect, executive } from '../middleware/auth.js';

const router = express.Router();

// JWT 토큰 생성 함수
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

// 회원가입
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, studentId, department } = req.body;

    // 필수 필드 확인
    if (!name || !email || !password || !studentId || !department) {
      return res.status(400).json({ message: '모든 필수 항목을 입력해주세요' });
    }

    // 비밀번호 길이 검증
    if (password.length > 15) {
      return res.status(400).json({ message: '비밀번호는 최대 15자까지 가능합니다' });
    }

    // 기존 사용자 확인 (이메일)
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: '이미 등록된 이메일입니다' });
    }

    // 학번 중복 확인
    const existingStudent = await User.findOne({ studentId });
    if (existingStudent) {
      return res.status(400).json({ message: '이미 등록된 학번입니다' });
    }

    // 새 사용자 생성
    const user = await User.create({
      name,
      email,
      password,
      studentId,
      department
    });

    // 토큰 생성
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: '회원가입이 완료되었습니다',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        studentId: user.studentId,
        department: user.department,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: '회원가입 중 오류가 발생했습니다' });
  }
});

// 로그인
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 필수 필드 확인
    if (!email || !password) {
      return res.status(400).json({ message: '이메일과 비밀번호를 입력해주세요' });
    }

    // 사용자 확인 (비밀번호 포함)
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({ message: '이메일 또는 비밀번호가 올바르지 않습니다' });
    }

    // 비밀번호 확인
    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({ message: '이메일 또는 비밀번호가 올바르지 않습니다' });
    }

    // 계정 활성화 확인
    if (!user.isActive) {
      return res.status(401).json({ message: '비활성화된 계정입니다' });
    }

    // 토큰 생성
    const token = generateToken(user._id);

    res.json({
      success: true,
      message: '로그인되었습니다',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        studentId: user.studentId,
        department: user.department,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: '로그인 중 오류가 발생했습니다' });
  }
});

// 현재 사용자 정보 조회
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        studentId: user.studentId,
        department: user.department,
        role: user.role,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: '사용자 정보 조회 중 오류가 발생했습니다' });
  }
});

// 비밀번호 변경
router.put('/change-password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: '현재 비밀번호와 새 비밀번호를 입력해주세요' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: '새 비밀번호는 최소 6자 이상이어야 합니다' });
    }

    const user = await User.findById(req.user.id).select('+password');

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: '현재 비밀번호가 올바르지 않습니다' });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: '비밀번호가 변경되었습니다'
    });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ message: '비밀번호 변경 중 오류가 발생했습니다' });
  }
});

// 로그아웃 (프론트엔드에서 토큰 삭제)
router.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: '로그아웃되었습니다'
  });
});

// === Admin Routes ===

// 모든 사용자 조회 (Admin & Executive only)
router.get('/users', protect, executive, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({
      success: true,
      users
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: '사용자 목록 조회 중 오류가 발생했습니다' });
  }
});

// 사용자 역할 변경 (Admin & Executive only)
router.put('/users/:id/role', protect, executive, async (req, res) => {
  try {
    const { role } = req.body;

    if (!['Member', 'Executive', 'Admin'].includes(role)) {
      return res.status(400).json({ message: '유효하지 않은 역할입니다' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: '사용자를 찾을 수 없습니다' });
    }

    res.json({
      success: true,
      message: '역할이 변경되었습니다',
      user
    });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({ message: '역할 변경 중 오류가 발생했습니다' });
  }
});

// 사용자 삭제 (Admin & Executive only)
router.delete('/users/:id', protect, executive, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: '사용자를 찾을 수 없습니다' });
    }

    res.json({
      success: true,
      message: '사용자가 삭제되었습니다'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: '사용자 삭제 중 오류가 발생했습니다' });
  }
});

export default router;
