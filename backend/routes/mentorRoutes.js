const express = require("express");

const router = express.Router();

const validate = require("../middlewares/validateMiddleware")

const { createMentorSchema, updateMentorSchema} = require("../validations/mentorValidation")
// =====================================================
// Controllers
// =====================================================

const {
    createMentorProfile,
    getMyMentorProfile,
    updateMentorProfile,
    getMentorById,
    getAllMentors,
} = require("../controllers/mentorController");

// =====================================================
// Middleware
// =====================================================

const {
    protect,
    authorize,
} = require("../middlewares/authMiddleware");


router.post(
    "/",
    protect,
    validate(createMentorSchema),
    authorize("mentor"),
    createMentorProfile
);


// -----------------------------------------------------
// Get All Mentors
// GET /api/mentor
// -----------------------------------------------------

router.get(
    "/",
    protect,
    getAllMentors
);


// -----------------------------------------------------
// Get My Mentor Profile
// GET /api/mentor/me
// -----------------------------------------------------

router.get(
    "/profile",
    protect,
    authorize("mentor"),
    getMyMentorProfile
);


// -----------------------------------------------------
// Update My Mentor Profile
// PUT /api/mentor/me
// -----------------------------------------------------

router.put(
    "/profile",
    protect,
    validate(updateMentorSchema),
    authorize("mentor"),
    updateMentorProfile
);


// -----------------------------------------------------
// Get Mentor By ID
// GET /api/mentor/:id
// -----------------------------------------------------

router.get(
    "/:id",
    protect,
    getMentorById
);


// =====================================================
// Export Router
// =====================================================

module.exports = router;