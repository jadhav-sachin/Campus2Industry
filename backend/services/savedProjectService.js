const SavedProject = require("../models/savedProjectModel");
const Project = require("../models/projectModel");

// ========================================
// SAVE PROJECT
// ========================================

const saveProject = async (studentId, projectId) => {

    // ========================================
    // CHECK PROJECT EXISTS
    // ========================================

    const project = await Project.findById(projectId);

    if (!project) {
        throw new Error("Project not found.");
    }

    // ========================================
    // CHECK IF ALREADY SAVED
    // ========================================

    const existingSavedProject =
        await SavedProject.findOne({
            student: studentId,
            project: projectId,
        });

    if (existingSavedProject) {
        throw new Error("Project is already saved.");
    }

    // ========================================
    // CREATE SAVED PROJECT
    // ========================================

    const savedProject = await SavedProject.create({
        student: studentId,
        project: projectId,
    });

    // ========================================
    // RETURN SAVED PROJECT
    // ========================================

    return await SavedProject.findById(
        savedProject._id
    ).populate({
        path: "project",
        populate: [
            {
                path: "client",
                select: "name email",
            },
            {
                path: "assignedStudent",
                select: "name email",
            },
            {
                path: "mentor",
                select: "name email",
            },
        ],
    });
};

// ========================================
// GET SAVED PROJECTS
// ========================================

const getSavedProjects = async (studentId) => {

    return await SavedProject.find({
        student: studentId,
    })
        .populate({
            path: "project",
            populate: [
                {
                    path: "client",
                    select: "name email",
                },
                {
                    path: "assignedStudent",
                    select: "name email",
                },
                {
                    path: "mentor",
                    select: "name email",
                },
            ],
        })
        .sort({ createdAt: -1 });
};

// ========================================
// REMOVE SAVED PROJECT
// ========================================

const removeSavedProject = async (
    studentId,
    projectId
) => {

    console.log("REMOVE SAVED PROJECT");
    console.log("studentId:", studentId);
    console.log("projectId:", projectId);

    const savedProject =
        await SavedProject.findOneAndDelete({
            student: studentId,
            project: projectId,
        });
        
    if (!savedProject) {
        throw new Error(
            "Saved project not found."
        );
    }

    return savedProject;
};
module.exports = {
    saveProject,
    getSavedProjects,
    removeSavedProject,
};