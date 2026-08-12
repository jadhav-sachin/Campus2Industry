const express = require("express");

const router = express.Router();

const {
    createProject,

    getAvailableProjects,

    getStudentProjects,
    getStudentProjectsById,

    getClientProjects,
    getClientProjectsById,

    getMentorProjects,
    getMentorProjectsById,

    getProjectById,

    updateProject,
    deleteProject,

    assignStudent,
    assignMentor,

    updateProjectStatus,
    mentorMarkProjectComplete,
    studentMarkProjectComplete,
} = require("../controllers/projectController");

const {
    protect,
    authorize,
} = require("../middlewares/authMiddleware");

const validate = require("../middlewares/validateMiddleware");

const {
    createProjectSchema,
    updateProjectSchema,
    assignStudentSchema,
    assignMentorSchema,
    updateStatusSchema,
    studentCompleteProjectSchema,
} = require("../validations/projectValidation");


// ========================================
// Create Project
// Client
// ========================================

router.post(
    "/",
    protect,
    authorize("client"),
    validate(createProjectSchema),
    createProject
);


// ========================================
// Get Available Projects
// Student
// ========================================

router.get(
    "/",
    protect,
    authorize("student"),
    getAvailableProjects
);


// ========================================
// Get Student's Own Projects
// Student
// ========================================

router.get(
    "/student",
    protect,
    authorize("student"),
    getStudentProjects
);


// ========================================
// Get Student Projects By ID
// Read-only
// Student / Client / Mentor
// ========================================

router.get(
    "/student/:studentId",
    protect,
    authorize(
        "student",
        "client",
        "mentor"
    ),
    getStudentProjectsById
);


// ========================================
// Get Client's Own Projects
// Client
// ========================================

router.get(
    "/client",
    protect,
    authorize("client"),
    getClientProjects
);


// ========================================
// Get Client Projects By ID
// Read-only
// Student / Client / Mentor
// ========================================

router.get(
    "/client/:clientId",
    protect,
    authorize(
        "student",
        "client",
        "mentor"
    ),
    getClientProjectsById
);


// ========================================
// Get Mentor's Own Projects
// Mentor
// ========================================

router.get(
    "/mentor",
    protect,
    authorize("mentor"),
    getMentorProjects
);


// ========================================
// Get Mentor Projects By ID
// Read-only
// Student / Client / Mentor
// ========================================

router.get(
    "/mentor/:mentorId",
    protect,
    authorize(
        "student",
        "client",
        "mentor"
    ),
    getMentorProjectsById
);


// ========================================
// Get Project By ID
// Student / Client / Mentor
// ========================================

router.get(
    "/:id",
    protect,
    authorize(
        "student",
        "client",
        "mentor"
    ),
    getProjectById
);


// ========================================
// Update Project
// Client
// ========================================

router.put(
    "/:id",
    protect,
    authorize("client"),
    validate(updateProjectSchema),
    updateProject
);


// ========================================
// Delete Project
// Client
// ========================================

router.delete(
    "/:id",
    protect,
    authorize("client"),
    deleteProject
);


// ========================================
// Assign Student
// Client
// ========================================

router.patch(
    "/:id/assign-student",
    protect,
    authorize("client"),
    validate(assignStudentSchema),
    assignStudent
);


// ========================================
// Assign Mentor
// Internal Workflow
// ========================================

router.patch(
    "/:id/assign-mentor",
    protect,
    authorize("mentor"),
    validate(assignMentorSchema),
    assignMentor
);


// ========================================
// Mentor Mark Project Complete
// Mentor
// ========================================

router.patch(
    "/:id/mentor-complete",
    protect,
    authorize("mentor"),
    mentorMarkProjectComplete
);


// ========================================
// Student Mark Project Complete
// Student
// ========================================

router.patch(
    "/:id/student-complete",
    protect,
    authorize("student"),
    validate(studentCompleteProjectSchema),
    studentMarkProjectComplete
);


// ========================================
// Update Project Status
// Client
// ========================================

router.patch(
    "/:id/status",
    protect,
    authorize("client"),
    validate(updateStatusSchema),
    updateProjectStatus
);


module.exports = router;