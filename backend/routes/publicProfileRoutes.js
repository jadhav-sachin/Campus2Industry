const express = require("express");

const router = express.Router();

const {
  protect,
} = require("../middlewares/authMiddleware.js");

const {
  getPublicStudentProfile,
  getPublicClientProfile,
  getPublicMentorProfile,
} = require("../controllers/publicProfileController.js");

// =====================================================
// PUBLIC STUDENT PROFILE
// =====================================================

router.get(
  "/student/:studentId",
  protect,
  getPublicStudentProfile
);

// =====================================================
// PUBLIC CLIENT PROFILE
// =====================================================

router.get(
  "/client/:clientId",
  protect,
  getPublicClientProfile
);

// =====================================================
// PUBLIC MENTOR PROFILE
// =====================================================

router.get(
  "/mentor/:mentorId",
  protect,
  getPublicMentorProfile
);

module.exports = router;