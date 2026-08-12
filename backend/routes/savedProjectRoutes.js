const express = require("express");

const router = express.Router();

const {
    protect,
    authorize,
} = require("../middlewares/authMiddleware");

const {
    saveProject,
    getSavedProjects,
    removeSavedProject,
} = require("../controllers/savedProjectController");

// ========================================
// Save Project
// Student
// ========================================

router.post(
    "/:projectId",
    protect,
    authorize("student"),
    saveProject
);

// ========================================
// Get Saved Projects
// Student
// ========================================

router.get(
    "/",
    protect,
    authorize("student"),
    getSavedProjects
);

// ========================================
// Remove Saved Project
// Student
// ========================================

router.delete(
    "/:projectId",
    protect,
    authorize("student"),
    removeSavedProject
);

module.exports = router;