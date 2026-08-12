const savedProjectService = require("../services/savedProjectService");
const asyncHandler = require("../utils/asyncHandler");

// ========================================
// SAVE PROJECT
// Student
// ========================================

const saveProject = asyncHandler(async (req, res) => {

    const studentId = req.user.id;
    const { projectId } = req.params;

    const savedProject =
        await savedProjectService.saveProject(
            studentId,
            projectId
        );

    res.status(201).json({
        success: true,
        message: "Project saved successfully.",
        data: savedProject,
    });
});

// ========================================
// GET SAVED PROJECTS
// Student
// ========================================

const getSavedProjects = asyncHandler(
    async (req, res) => {

        const studentId = req.user.id;

        const savedProjects =
            await savedProjectService.getSavedProjects(
                studentId
            );

        res.status(200).json({
            success: true,
            count: savedProjects.length,
            data: savedProjects,
        });
    }
);

// ========================================
// REMOVE SAVED PROJECT
// Student
// ========================================

const removeSavedProject = asyncHandler(
    async (req, res) => {

        const studentId = req.user.id;
        const { projectId } = req.params;

        await savedProjectService.removeSavedProject(
            studentId,
            projectId
        );

        res.status(200).json({
            success: true,
            message: "Project removed from saved projects.",
        });
    }
);

module.exports = {
    saveProject,
    getSavedProjects,
    removeSavedProject,
};