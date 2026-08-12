const Student = require("../models/studentModel");
const Client = require("../models/clientModel");
const Mentor = require("../models/mentorModel");

// =====================================================
// GET PUBLIC STUDENT PROFILE
// =====================================================

const getPublicStudentProfile = async (studentId) => {
  const student = await Student.findById(studentId).populate(
    "user",
    "name email role isVerified isActive"
  );

  if (!student) {
    throw new Error("Student profile not found");
  }

  return student;
};

// =====================================================
// GET PUBLIC CLIENT PROFILE
// =====================================================

const getPublicClientProfile = async (clientId) => {
  const client = await Client.findById(clientId).populate(
    "user",
    "name email role isVerified isActive"
  );

  if (!client) {
    throw new Error("Client profile not found");
  }

  return client;
};

// =====================================================
// GET PUBLIC MENTOR PROFILE
// =====================================================

const getPublicMentorProfile = async (mentorId) => {
  const mentor = await Mentor.findById(mentorId).populate(
    "user",
    "name email role isVerified isActive"
  );

  if (!mentor) {
    throw new Error("Mentor profile not found");
  }

  return mentor;
};

// =====================================================
// EXPORT
// =====================================================

module.exports = {
  getPublicStudentProfile,
  getPublicClientProfile,
  getPublicMentorProfile,
};