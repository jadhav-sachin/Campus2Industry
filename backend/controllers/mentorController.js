const mentorService = require("../services/mentorService");
const asyncHandler = require("../utils/asyncHandler");

// =====================================================
// CREATE MENTOR PROFILE
// =====================================================

const createMentorProfile = asyncHandler(async (req, res) => {

    const mentor =
        await mentorService.createMentorProfile(
            req.user.id,
            req.body
        );

    res.status(201).json({

        success: true,

        message:
            "Mentor profile created successfully",

        data: mentor,

    });

});


// =====================================================
// GET MY MENTOR PROFILE
// =====================================================

const getMyMentorProfile = asyncHandler(async (req, res) => {

    const mentor =
        await mentorService.getMentorProfile(
            req.user.id
        );

    res.status(200).json({

        success: true,

        message:
            "Mentor profile retrieved successfully",

        data: mentor,

    });

});


// =====================================================
// UPDATE MY MENTOR PROFILE
// =====================================================

const updateMentorProfile = asyncHandler(async (req, res) => {

    const mentor =
        await mentorService.updateMentorProfile(
            req.user.id,
            req.body
        );

    res.status(200).json({

        success: true,

        message:
            "Mentor profile updated successfully",

        data: mentor,

    });

});


// =====================================================
// GET MENTOR BY ID
// =====================================================

const getMentorById = asyncHandler(async (req, res) => {

    const mentor =
        await mentorService.getMentorById(
            req.params.id
        );

    res.status(200).json({

        success: true,

        message:
            "Mentor retrieved successfully",

        data: mentor,

    });

});


// =====================================================
// GET ALL MENTORS
// =====================================================

const getAllMentors = asyncHandler(async (req, res) => {

    const mentors =
        await mentorService.getAllMentors();

    res.status(200).json({

        success: true,

        message:
            "Mentors retrieved successfully",

        count:
            mentors.length,

        data:
            mentors,

    });

});


module.exports = {

    createMentorProfile,

    getMyMentorProfile,

    updateMentorProfile,

    getMentorById,

    getAllMentors,

};