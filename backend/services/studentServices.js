  const User = require("../models/userModel.js");
  const Student = require("../models/studentModel.js");

  // ==========================================
  // CREATE PROFILE
  // ==========================================

  const createProfile = async (
    userId,
    profileData
  ) => {

    const existingProfile =
      await Student.findOne({
        user: userId,
      });

    if (existingProfile) {
      throw new Error(
        "Student profile already exists."
      );
    }

    const student = await Student.create({
      user: userId,
      ...profileData,
    });

    return student;
  };


  // ==========================================
  // GET OWN PROFILE
  // ==========================================

  const getProfile = async (userId) => {

    const profile =
      await Student.findOne({
        user: userId,
      }).populate(
        "user",
        "name email role"
      );

    if (!profile) {
      throw new Error(
        "Student profile not found"
      );
    }

    return profile;
  };


  // ==========================================
  // GET STUDENT PROFILE BY ID
  // ==========================================

  const getProfileById = async (id) => {

    let profile = null;


    // ==========================================
    // Try Student Document ID
    // ==========================================

    profile = await Student.findById(id)
      .populate(
        "user",
        "name email role isVerified isActive"
      );


    // ==========================================
    // If Not Found, Try User ID
    // ==========================================

    if (!profile) {

      profile = await Student.findOne({
        user: id,
      }).populate(
        "user",
        "name email role isVerified isActive"
      );

    }


    // ==========================================
    // Not Found
    // ==========================================

    if (!profile) {

      throw new Error(
        "Student profile not found"
      );

    }


    return profile;
  };


  // ==========================================
  // UPDATE PROFILE
  // ==========================================

  const updateProfile = async (
    userId,
    updateData
  ) => {

    // ============================================
    // FIND STUDENT
    // ============================================

    const student =
      await Student.findOne({
        user: userId,
      });

    if (!student) {
      throw new Error(
        "Student profile not found"
      );
    }


    // ============================================
    // FIND USER
    // ============================================

    const user =
      await User.findById(userId);

    if (!user) {
      throw new Error(
        "User not found"
      );
    }


    // ============================================
    // UPDATE USER FIELDS
    // ============================================

    if (updateData.name !== undefined) {
      user.name =
        updateData.name;
    }


    if (updateData.email !== undefined) {

      const existingUser =
        await User.findOne({
          email: updateData.email,
          _id: {
            $ne: userId,
          },
        });

      if (existingUser) {
        throw new Error(
          "Email is already registered with another account"
        );
      }

      user.email =
        updateData.email;
    }


    await user.save();


    // ============================================
    // UPDATE STUDENT FIELDS
    // ============================================

    const studentFields = [
      "collegeName",
      "department",
      "academicYear",
      "bio",
      "phone",
      "location",
      "languages",
      "skills",
      "certifications",
      "resume",
      "portfolioLink",
      "linkedIn",
      "github",
      "profileImage",
    ];


    studentFields.forEach((field) => {

      if (
        updateData[field] !== undefined
      ) {
        student[field] =
          updateData[field];
      }

    });


    await student.save();


    // ============================================
    // RETURN UPDATED PROFILE
    // ============================================

    return await Student
      .findById(student._id)
      .populate(
        "user",
        "name email role isVerified isActive"
      );

  };


  module.exports = {
    createProfile,
    getProfile,
    getProfileById,
    updateProfile,
  };