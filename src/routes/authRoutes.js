
const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getMe,
  uploadProfileImage,
  verifyInviteCode
} = require("../controllers/authController");

const {
  authenticateToken
} = require("../middleware/authMiddleware");

const {
  uploadProfileImage: profileImageUpload
} = require("../middleware/upload");

// 회원가입
router.post("/register", register);

// 로그인
router.post("/login", login);

// 내 정보
router.get("/me", authenticateToken, getMe);

// 프로필 사진 업로드
router.post(
  "/me/profile-image",
  authenticateToken,
  profileImageUpload,
  uploadProfileImage
);

// 학교 초대코드 검증
router.post("/verify-invite", verifyInviteCode);

module.exports = router;
