const publicProfileService = require("../services/publicProfileService");

// =====================================================
// GET PUBLIC STUDENT PROFILE
// =====================================================

const getPublicStudentProfile = async (req, res) => {
  try {
    const student =
      await publicProfileService.getPublicStudentProfile(
        req.params.studentId
      );

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================================
// GET PUBLIC CLIENT PROFILE
// =====================================================

const getPublicClientProfile = async (req, res) => {
  try {
    const client =
      await publicProfileService.getPublicClientProfile(
        req.params.clientId
      );

    res.status(200).json({
      success: true,
      data: client,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================================
// GET PUBLIC MENTOR PROFILE
// =====================================================

const getPublicMentorProfile = async (req, res) => {
  try {
    const mentor =
      await publicProfileService.getPublicMentorProfile(
        req.params.mentorId
      );

    res.status(200).json({
      success: true,
      data: mentor,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================================
// EXPORT
// =====================================================

module.exports = {
  getPublicStudentProfile,
  getPublicClientProfile,
  getPublicMentorProfile,
};