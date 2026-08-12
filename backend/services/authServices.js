const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/userModel");
const Student = require("../models/studentModel");
const Mentor = require("../models/mentorModel");
const Client = require("../models/clientModel");


// ==========================================
// REGISTER
// ==========================================

const register = async (userData) => {
  const { name, email, password } = userData;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );

  const { password: _, ...userDataWithoutPassword } =
    user.toObject();

  return {
    token,
    user: userDataWithoutPassword,
  };
};


// ==========================================
// LOGIN
// ==========================================

const login = async ({ email, password }) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Invalid Email");
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );

  const { password: _, ...userData } = user.toObject();

  return {
    token,
    user: userData,
    isProfileCompleted: user.isProfileCompleted,
  };
};


const selectRole = async (userId, role) => {

  // =====================================================
  // UPDATE USER ROLE
  // =====================================================

  const user = await User.findByIdAndUpdate(
    userId,
    {
      role,
      isProfileCompleted: true,
    },
    {
      new: true,
    }
  ).select("-password");

  if (!user) {
    throw new Error("User not found");
  }


  // =====================================================
  // CREATE ROLE PROFILE AUTOMATICALLY
  // =====================================================

  // -----------------------------------------------------
  // STUDENT
  // -----------------------------------------------------

  if (role === "student") {

    const Student = require("../models/studentModel");

    const existingStudent = await Student.findOne({
      user: userId,
    });

    if (!existingStudent) {

      await Student.create({
        user: userId,

        collegeName: "",
        department: "",
        academicYear: "",

        bio: "",
        phone: "",
        location: "",

        languages: [],
        skills: [],
        certifications: [],

        resume: "",
        portfolioLink: "",
        linkedIn: "",
        github: "",
        profileImage: "",
      });

    }
  }


  // -----------------------------------------------------
  // MENTOR
  // -----------------------------------------------------

  if (role === "mentor") {

    const Mentor = require("../models/mentorModel");

    const existingMentor = await Mentor.findOne({
      user: userId,
    });

    if (!existingMentor) {

      await Mentor.create({
        user: userId,

        designation: "",
        bio: "",
        phone: "",
        location: "",

        experience: "",
        education: "",
        specialization: "",

        skills: [],
        expertise: [],

        resume: "",
        linkedIn: "",
        profileImage: "",
      });

    }
  }


  // -----------------------------------------------------
  // CLIENT
  // -----------------------------------------------------

  if (role === "client") {

    const existingClient = await Client.findOne({
      user: userId,
    });

    if (!existingClient) {

      await Client.create({
        user: userId,

        clientType: "individual",

        companyName: "",
        industry: "",
        description: "",
        location: "",

        website: "",
        companySize: "",
        foundedYear: null,

        logo: "",

        socialLinks: {
          linkedin: "",
          facebook: "",
          twitter: "",
          instagram: "",
        },

        verified: false,
        isActive: true,
      });

    }
  }


  // =====================================================
  // RETURN USER
  // =====================================================

  return user;
};


module.exports = {
  register,
  login,
  selectRole,
};