const asyncHandler = require("../utils/asyncHandler.js");

const studentService = require(
    "../services/studentServices.js"
);


// ==========================================
// CREATE PROFILE
// ==========================================

const createProfile = asyncHandler(
    async (req, res) => {

        const student =
            await studentService.createProfile(
                req.user.id,
                req.body
            );

        res.status(201).json({
            success: true,
            message:
                "Student profile created successfully",
            data: student,
        });

    }
);


// ==========================================
// GET OWN PROFILE
// ==========================================

const getProfile = asyncHandler(
    async (req, res) => {

        const student =
            await studentService.getProfile(
                req.user.id
            );

        res.status(200).json({
            success: true,
            message:
                "Student profile retrieved successfully",
            data: student,
        });

    }
);


// ==========================================
// GET STUDENT PROFILE BY ID
// ==========================================

const getProfileById = asyncHandler(
    async (req, res) => {

        const student =
            await studentService.getProfileById(
                req.params.id
            );

        res.status(200).json({
            success: true,
            message:
                "Student profile retrieved successfully",
            data: student,
        });

    }
);


// ==========================================
// UPDATE PROFILE
// ==========================================

const updateProfile = asyncHandler(
    async (req, res) => {

        const student =
            await studentService.updateProfile(
                req.user.id,
                req.body
            );

        res.status(200).json({
            success: true,
            message:
                "Student profile updated successfully",
            data: student,
        });

    }
);


module.exports = {
    createProfile,
    getProfile,
    getProfileById,
    updateProfile,
};