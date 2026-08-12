const Project = require('../models/projectModel'); // Make sure paths are correct
const Application = require('../models/applicationModel');
// require('../models/userModel');
const mongoose = require('mongoose');

const getClientApplicants = async (
  req,
  res
) => {

  try {

    const clientId =
      req.user.id;


    // ========================================
    // Find Client Projects
    // ========================================

    const projects =
      await Project.find({
        client: clientId,
      }).lean();


    if (
      !projects.length
    ) {

      return res.status(200).json({

        success: true,

        data: [],

      });

    }


    // ========================================
    // Build Applicant Data
    // ========================================

    const formattedData =
      await Promise.all(

        projects.map(
          async (project) => {

            const applications =
              await Application.find({

                projectId:
                  project._id,

              })
                .populate(
                  "studentId"
                )
                .sort({
                  createdAt: -1,
                });


            const applicants =
              applications.map(
                (application) => {

                  const student =
                    application.studentId ||
                    {};


                  return {

                    id:
                      application._id,

                    name:
                      student.name ||
                      "Unknown Student",

                    avatar:
                      student.profilePic ||
                      "",

                    branch:
                      student.branch ||
                      "N/A",

                    college:
                      student.college ||
                      "N/A",

                    experience:
                      student.experience ||
                      "Fresher",

                    appliedOn:
                      application.createdAt,

                    status:
                      application.status ||
                      "pending",

                    skills:
                      student.skills ||
                      [],

                  };

                }
              );


            return {

              id:
                project._id,

              projectId:
                project._id,

              projectName:
                project.title,

              status:
                project.status,

              duration:
                project.duration ||
                "N/A",

              applied:
                applicants.length,

              applicants,

            };

          }
        )

      );


    return res.status(200).json({

      success: true,

      data:
        formattedData,

    });

  } catch (error) {

    console.error(
      "Error fetching client applicants:",
      error
    );


    return res.status(500).json({

      success: false,

      message:
        "Server Error",

      error:
        error.message,

    });

  }

};

// --- 2. ASSIGN APPLICANT & DELETE OTHERS ---
const assignApplication = async (
  req,
  res
) => {

  try {

    const applicationId =
      req.params.id;

    const clientId =
      req.user.id;


    // ========================================
    // Find Application
    // ========================================

    const application =
      await Application.findById(
        applicationId
      );


    if (!application) {

      return res.status(404).json({

        success: false,

        message:
          "Application not found.",

      });

    }


    // ========================================
    // Find Project
    // ========================================

    const project =
      await Project.findById(
        application.projectId
      );


    if (!project) {

      return res.status(404).json({

        success: false,

        message:
          "Project not found.",

      });

    }


    // ========================================
    // Verify Client Ownership
    // ========================================

    if (
      project.client.toString() !==
      clientId.toString()
    ) {

      return res.status(403).json({

        success: false,

        message:
          "You are not authorized to assign applicants for this project.",

      });

    }


    // ========================================
    // Project Must Be Available
    // ========================================

    if (
      project.status !==
      "Available"
    ) {

      return res.status(400).json({

        success: false,

        message:
          "This project is no longer available.",

      });

    }


    // ========================================
    // Assign Student
    // ========================================

    project.assignedStudent =
      application.studentId;

    project.status =
      "Active";


    await project.save();


    // ========================================
    // Application → Hired
    // ========================================

    application.status =
      "hired";


    await application.save();


    // ========================================
    // Remove Other Applications
    // ========================================

    await Application.deleteMany({

      projectId:
        application.projectId,

      _id: {
        $ne:
          application._id,
      },

    });


    // ========================================
    // Response
    // ========================================

    return res.status(200).json({

      success: true,

      message:
        "Applicant assigned and project activated successfully.",

      data: {

        applicationId:
          application._id,

        projectId:
          project._id,

        studentId:
          application.studentId,

        projectStatus:
          project.status,

      },

    });

  } catch (error) {

    console.error(
      "Error assigning application:",
      error
    );


    return res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};

// --- 3. REJECT SINGLE APPLICANT ---
const rejectApplication = async (
  req,
  res
) => {

  try {

    const applicationId =
      req.params.id;


    const application =
      await Application.findById(
        applicationId
      );


    if (!application) {

      return res.status(404).json({

        success: false,

        message:
          "Application not found.",

      });

    }


    await Application.findByIdAndDelete(
      applicationId
    );


    return res.status(200).json({

      success: true,

      message:
        "Applicant rejected successfully.",

    });

  } catch (error) {

    console.error(
      "Error rejecting application:",
      error
    );


    return res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};

const createApplication = async (
  req,
  res
) => {

  try {

    const studentId =
      req.user.id;

    const {
      projectId,
    } = req.body;


    // ========================================
    // Validation
    // ========================================

    if (!projectId) {

      return res.status(400).json({

        success: false,

        message:
          "Project ID is required.",

      });

    }


    // ========================================
    // Find Project
    // ========================================

    const project =
      await Project.findById(
        projectId
      );


    if (!project) {

      return res.status(404).json({

        success: false,

        message:
          "Project not found.",

      });

    }


    // ========================================
    // Project Availability
    // ========================================

    if (
      project.status !==
      "Available"
    ) {

      return res.status(400).json({

        success: false,

        message:
          "You can only apply to available projects.",

      });

    }


    // ========================================
    // Duplicate Application
    // ========================================

    const existingApplication =
      await Application.findOne({

        projectId,

        studentId,

      });


    if (existingApplication) {

      return res.status(409).json({

        success: false,

        message:
          "You have already applied to this project.",

      });

    }


    // ========================================
    // Create Application
    // ========================================

    const application =
      await Application.create({

        projectId,

        studentId,

        clientId:
          project.client,

        status:
          "pending",

      });


    // ========================================
    // Response
    // ========================================

    return res.status(201).json({

      success: true,

      message:
        "Application submitted successfully.",

      data: application,

    });

  } catch (error) {

    console.error(
      "Error creating application:",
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
  getClientApplicants,
  createApplication,
  assignApplication,
  rejectApplication
};