const MentorRequest = require("../models/mentorRequestModel");
const Project = require("../models/projectModel");
// ========================================
// Create Mentor Request
// Student Only
// ========================================

const createMentorRequest = async (req, res) => {

  try {

    const studentId = req.user.id;

    const {
      projectId,
      mentorId,
    } = req.body;


    // ========================================
    // Validate Input
    // ========================================

    if (!projectId || !mentorId) {

      return res.status(400).json({

        success: false,

        message:
          "Project ID and Mentor ID are required.",

      });

    }


    // ========================================
    // Find Project
    // ========================================

    const project =
      await Project.findById(projectId);


    if (!project) {

      return res.status(404).json({

        success: false,

        message:
          "Project not found.",

      });

    }


    // ========================================
    // Student Must Be Assigned
    // ========================================

    if (
      !project.assignedStudent ||
      project.assignedStudent.toString() !==
      studentId.toString()
    ) {

      return res.status(403).json({

        success: false,

        message:
          "You can only request a mentor for a project assigned to you.",

      });

    }


    // ========================================
    // Project Must Be Active
    // ========================================

    if (
      project.status !== "Active"
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Mentor requests are only available for active projects.",

      });

    }


    // ========================================
    // Mentor Already Assigned
    // ========================================

    if (project.mentor) {

      return res.status(400).json({

        success: false,

        message:
          "A mentor is already assigned to this project.",

      });

    }


    // ========================================
    // Check Existing Pending Request
    // ========================================

    const existingRequest =
      await MentorRequest.findOne({

        projectId,

        studentId,

        mentorId,

        status: "Pending",

      });


    if (existingRequest) {

      return res.status(409).json({

        success: false,

        message:
          "You have already requested this mentor.",

      });

    }


    // ========================================
    // Create Request
    // ========================================

    const mentorRequest =
      await MentorRequest.create({

        projectId,

        studentId,

        mentorId,

        status: "Pending",

      });


    // ========================================
    // Response
    // ========================================

    return res.status(201).json({

      success: true,

      message:
        "Mentor request sent successfully.",

      data: mentorRequest,

    });

  } catch (error) {

    console.error(
      "Error creating mentor request:",
      error
    );


    return res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};



// ========================================
// Get Mentor Requests
// Mentor Only
// ========================================

const getMentorRequests = async (req, res) => {

  try {

    const mentorId = req.user.id;


    const requests =
      await MentorRequest.find({

        mentorId,

        status: "Pending",

      })
        .populate(
          "studentId",
          "name email profilePic branch college skills"
        )
        .populate(
          "projectId",
          "title description requiredSkills duration teamSize status"
        )
        .sort({
          createdAt: -1,
        });


    return res.status(200).json({

      success: true,

      count:
        requests.length,

      data:
        requests,

    });

  } catch (error) {

    console.error(
      "Error fetching mentor requests:",
      error
    );


    return res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};




// =====================================================
// ACCEPT MENTOR REQUEST
// Mentor Only
// =====================================================

const acceptMentorRequest = async (req, res) => {

  try {

    const mentorId = req.user.id;

    const { id } = req.params;


    // ========================================
    // Find Request
    // ========================================

    const request =
      await MentorRequest.findById(id);


    if (!request) {

      return res.status(404).json({

        success: false,

        message:
          "Mentor request not found.",

      });

    }


    // ========================================
    // Verify Mentor
    // ========================================

    if (
      request.mentorId.toString() !==
      mentorId.toString()
    ) {

      return res.status(403).json({

        success: false,

        message:
          "You are not authorized to accept this request.",

      });

    }


    // ========================================
    // Find Project
    // ========================================

    const project =
      await Project.findById(
        request.projectId
      );


    if (!project) {

      return res.status(404).json({

        success: false,

        message:
          "Project not found.",

      });

    }


    // ========================================
    // Check Existing Mentor
    // ========================================

    if (project.mentor) {

      return res.status(409).json({

        success: false,

        message:
          "A mentor is already assigned to this project.",

      });

    }


    // ========================================
    // Assign Mentor To Project
    // ========================================

    project.mentor =
      request.mentorId;

    await project.save();


    // ========================================
    // Delete All Requests
    // For This Project
    // ========================================

    await MentorRequest.deleteMany({

      projectId:
        request.projectId,

    });


    // ========================================
    // Success Response
    // ========================================

    return res.status(200).json({

      success: true,

      message:
        "Mentor assigned successfully.",

      data: {

        projectId:
          project._id,

        mentorId:
          project.mentor,

      },

    });

  } catch (error) {

    console.error(
      "Error accepting mentor request:",
      error
    );


    return res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};


// =====================================================
// REJECT MENTOR REQUEST
// Mentor Only
// =====================================================

const rejectMentorRequest = async (req, res) => {

  try {

    const mentorId = req.user.id;

    const { id } = req.params;


    // ========================================
    // Find Request
    // ========================================

    const request =
      await MentorRequest.findById(id);


    if (!request) {

      return res.status(404).json({

        success: false,

        message:
          "Mentor request not found.",

      });

    }


    // ========================================
    // Verify Mentor
    // ========================================

    if (
      request.mentorId.toString() !==
      mentorId.toString()
    ) {

      return res.status(403).json({

        success: false,

        message:
          "You are not authorized to reject this request.",

      });

    }


    // ========================================
    // Delete Request
    // ========================================

    await MentorRequest.findByIdAndDelete(
      request._id
    );


    // ========================================
    // Success Response
    // ========================================

    return res.status(200).json({

      success: true,

      message:
        "Mentor request rejected successfully.",

    });

  } catch (error) {

    console.error(
      "Error rejecting mentor request:",
      error
    );


    return res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};
module.exports = {

  createMentorRequest,

  getMentorRequests,

  acceptMentorRequest,

  rejectMentorRequest,

};