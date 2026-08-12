const projectService = require("../services/projectService");
const asyncHandler = require("../utils/asyncHandler");

// ========================================
// Create Project
// Client
// ========================================

const createProject = asyncHandler(async (req, res) => {
    const clientId = req.user.id;

    const project = await projectService.createProject(
        clientId,
        req.body
    );

    res.status(201).json({
        success: true,
        message: "Project created successfully.",
        data: project,
    });
});

// ========================================
// Get Available Projects
// Student
// ========================================

const getAvailableProjects = asyncHandler(
    async (req, res) => {
        const projects =
            await projectService.getAvailableProjects();

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects,
        });
    }
);

// ========================================
// Get Student's Own Projects
// Student
// ========================================

const getStudentProjects = asyncHandler(
    async (req, res) => {
        const { status } = req.query;

        const projects =
            await projectService.getStudentProjects(
                req.user.id,
                status
            );

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects,
        });
    }
);

// ========================================
// Get Student Projects By ID
// Read-only
// ========================================

const getStudentProjectsById = asyncHandler(
    async (req, res) => {
        const { status } = req.query;

        const projects =
            await projectService.getStudentProjects(
                req.params.studentId,
                status
            );

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects,
        });
    }
);

// ========================================
// Get Client's Own Projects
// Client
// ========================================

const getClientProjects = asyncHandler(
    async (req, res) => {
        const { status } = req.query;

        const projects =
            await projectService.getClientProjects(
                req.user.id,
                status
            );

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects,
        });
    }
);

// ========================================
// Get Client Projects By ID
// Read-only
// ========================================

const getClientProjectsById = asyncHandler(
    async (req, res) => {
        const { status } = req.query;

        const projects =
            await projectService.getClientProjects(
                req.params.clientId,
                status
            );

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects,
        });
    }
);

// ========================================
// Get Mentor's Projects
// Mentor
// ========================================

const getMentorProjects = asyncHandler(
    async (req, res) => {
        const { status } = req.query;

        const projects =
            await projectService.getMentorProjects(
                req.user.id,
                status
            );

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects,
        });
    }
);

// ========================================
// Get Mentor Projects By ID
// Read-only
// ========================================

const getMentorProjectsById = asyncHandler(
    async (req, res) => {
        const { status } = req.query;

        const projects =
            await projectService.getMentorProjects(
                req.params.mentorId,
                status
            );

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects,
        });
    }
);

// ========================================
// Get Project By ID
// Student / Client / Mentor
// ========================================

const getProjectById = asyncHandler(
    async (req, res) => {
        const project =
            await projectService.getProjectById(
                req.params.id
            );

        res.status(200).json({
            success: true,
            data: project,
        });
    }
);

// ========================================
// Update Project
// Client
// ========================================

const updateProject = asyncHandler(
    async (req, res) => {
        const project =
            await projectService.updateProject(
                req.params.id,
                req.user.id,
                req.body
            );

        res.status(200).json({
            success: true,
            message: "Project updated successfully.",
            data: project,
        });
    }
);

// ========================================
// Delete Project
// Client
// ========================================

const deleteProject = asyncHandler(
    async (req, res) => {
        await projectService.deleteProject(
            req.params.id,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: "Project deleted successfully.",
        });
    }
);

// ========================================
// Assign Student
// Client / Internal Workflow
// ========================================

const assignStudent = asyncHandler(
    async (req, res) => {
        const project =
            await projectService.assignStudent(
                req.params.id,
                req.body.studentId
            );

        res.status(200).json({
            success: true,
            message: "Student assigned successfully.",
            data: project,
        });
    }
);

// ========================================
// Assign Mentor
// Internal Workflow
// ========================================

const assignMentor = asyncHandler(
    async (req, res) => {
        const project =
            await projectService.assignMentor(
                req.params.id,
                req.body.mentorId
            );

        res.status(200).json({
            success: true,
            message: "Mentor assigned successfully.",
            data: project,
        });
    }
);

// ========================================
// Update Project Status
// ========================================

const updateProjectStatus = asyncHandler(
    async (req, res) => {
        const project =
            await projectService.updateProjectStatus(
                req.params.id,
                req.body.status
            );

        res.status(200).json({
            success: true,
            message: "Project status updated successfully.",
            data: project,
        });
    }
);

// ========================================
// Mentor Mark Project Complete
// Mentor
// ========================================

const mentorMarkProjectComplete = asyncHandler(
    async (req, res) => {
        const project =
            await projectService.mentorMarkProjectComplete(
                req.params.id,
                req.user.id
            );

        res.status(200).json({
            success: true,
            message:
                "Project marked complete by mentor.",
            data: project,
        });
    }
);

// ========================================
// Student Mark Project Complete
// Student
// ========================================

const studentMarkProjectComplete = asyncHandler(
    async (req, res) => {
        const project =
            await projectService.studentMarkProjectComplete(
                req.params.id,
                req.user.id,
                {
                    githubUrl:
                        req.body.githubUrl,

                    liveUrl:
                        req.body.liveUrl,
                }
            );

        res.status(200).json({
            success: true,
            message:
                "Project completed successfully.",
            data: project,
        });
    }
);

module.exports = {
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
};