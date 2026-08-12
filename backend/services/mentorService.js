const Mentor = require("../models/mentorModel");
const User = require("../models/userModel")
// =====================================================
// GET MY MENTOR PROFILE
// =====================================================

const getMentorProfile = async (userId) => {
    const mentor = await Mentor.findOne({
        user: userId,
    }).populate(
        "user",
        "name email role isVerified isActive"
    );

    if (!mentor) {
        throw new Error("Mentor profile not found");
    }

    return mentor;
};


// =====================================================
// CREATE MENTOR PROFILE
// =====================================================

const createMentorProfile = async (userId, mentorData) => {
    const existingMentor = await Mentor.findOne({
        user: userId,
    });

    if (existingMentor) {
        throw new Error("Mentor profile already exists");
    }

    const mentor = await Mentor.create({
        user: userId,

        designation: mentorData.designation || "",
        bio: mentorData.bio || "",
        phone: mentorData.phone || "",
        location: mentorData.location || "",
        experience: mentorData.experience || "",
        education: mentorData.education || "",
        specialization: mentorData.specialization || "",

        skills: mentorData.skills || [],
        expertise: mentorData.expertise || [],

        resume: mentorData.resume || "",
        linkedIn: mentorData.linkedIn || "",
        profileImage: mentorData.profileImage || "",
    });

    return mentor.populate(
        "user",
        "name email role isVerified isActive"
    );
};


// =====================================================
// UPDATE MENTOR PROFILE
// =====================================================

const updateMentorProfile = async (userId, mentorData) => {

    // ==========================================
    // Find Mentor
    // ==========================================

    const mentor = await Mentor.findOne({
        user: userId,
    });

    if (!mentor) {
        throw new Error("Mentor profile not found");
    }


    // ==========================================
    // Find User
    // ==========================================

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }


    // ==========================================
    // Update User fields
    // ==========================================

    if (mentorData.name !== undefined) {
        user.name = mentorData.name;
    }

    if (mentorData.email !== undefined) {

        const existingUser = await User.findOne({
            email: mentorData.email,
            _id: { $ne: userId },
        });

        if (existingUser) {
            throw new Error(
                "Email is already registered with another account"
            );
        }

        user.email = mentorData.email;
    }

    await user.save();


    // ==========================================
    // Update Mentor fields
    // ==========================================

    const mentorFields = [
        "designation",
        "bio",
        "phone",
        "location",
        "experience",
        "education",
        "specialization",
        "resume",
        "linkedIn",
        "profileImage",
    ];

    mentorFields.forEach((field) => {

        if (mentorData[field] !== undefined) {
            mentor[field] = mentorData[field];
        }

    });


    if (mentorData.skills !== undefined) {
        mentor.skills = mentorData.skills;
    }

    if (mentorData.expertise !== undefined) {
        mentor.expertise = mentorData.expertise;
    }


    await mentor.save();


    // ==========================================
    // Return updated profile
    // ==========================================

    return await Mentor.findById(mentor._id)
        .populate(
            "user",
            "name email role isVerified isActive"
        );
};

// =====================================================
// GET MENTOR BY ID
// =====================================================

const getMentorById = async (userId) => {
    const mentor = await Mentor.findOne({
        user: userId,
    }).populate(
        "user",
        "name email role isVerified isActive"
    );

    if (!mentor) {
        throw new Error("Mentor not found");
    }

    return mentor;
};

const getAllMentors = async () => {

    const mentors = await Mentor.find({})
        .populate(
            "user",
            "name email role isVerified isActive"
        )
        .sort({
            createdAt: -1,
        });

    return mentors;
};


module.exports = {
    getMentorProfile,
    createMentorProfile,
    updateMentorProfile,
    getMentorById,
    getAllMentors
};