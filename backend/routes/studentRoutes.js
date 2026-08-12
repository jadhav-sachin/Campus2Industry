const express = require("express");

const router = express.Router();

const {
    protect,
    authorize,
} = require("../middlewares/authMiddleware.js");

const validate = require(
    "../middlewares/validateMiddleware.js"
);

const {
    createStudentSchema,
    updateStudentSchema,
} = require(
    "../validations/studentValidation.js"
);

const {
    createProfile,
    getProfile,
    getProfileById,
    updateProfile,
} = require(
    "../controllers/studentController.js"
);


// ==========================================
// CREATE OWN PROFILE
// ==========================================

router.post(
    "/profile",
    protect,
    authorize("student"),
    validate(createStudentSchema),
    createProfile
);


// ==========================================
// GET OWN PROFILE
// ==========================================

router.get(
    "/profile",
    protect,
    authorize("student"),
    getProfile
);


// ==========================================
// GET STUDENT PROFILE BY ID
// ==========================================

router.get(
    "/profile/:id",
    protect,
    getProfileById
);


// ==========================================
// UPDATE OWN PROFILE
// ==========================================

router.put(
    "/profile",
    protect,
    authorize("student"),
    validate(updateStudentSchema),
    updateProfile
);


module.exports = router;