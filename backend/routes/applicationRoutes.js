const express = require("express");

const router = express.Router();


const {
    createApplication,
    getClientApplicants,
    assignApplication,
    rejectApplication,
} = require("../controllers/applicationController");


const {
    protect,
    authorize,
} = require("../middlewares/authMiddleware");


// ========================================
// Student
// Create Application
// ========================================

router.post(
    "/",
    protect,
    authorize("student"),
    createApplication
);


// ========================================
// Client
// Get Applicants
// ========================================

router.get(
    "/client/:clientId",
    protect,
    authorize("client"),
    getClientApplicants
);


// ========================================
// Client
// Assign Applicant
// ========================================

router.put(
    "/:id/assign",
    protect,
    authorize("client"),
    assignApplication
);


// ========================================
// Client
// Update Application Status
// ========================================

router.put(
    "/:id/status",
    protect,
    authorize("client"),
    assignApplication
);


// ========================================
// Client
// Reject Applicant
// ========================================

router.delete(
    "/:id",
    protect,
    authorize("client"),
    rejectApplication
);


module.exports = router;