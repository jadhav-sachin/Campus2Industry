const express = require("express");

const authRoutes = require("./authRoutes");
const studentRoutes = require("./studentRoutes");
const clientRoutes = require("./clientRoutes");
const projectRoutes = require("./projectRoutes");
const mentorRoutes = require("./mentorRoutes");
const savedProjectRoutes = require("./savedProjectRoutes");
const mentorRequestRoutes = require("./mentorRequestRoutes");
const applicationRoutes = require("./applicationRoutes");
const adminRoutes = require("./adminRoutes");
const contactRoutes = require("./contactRoutes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/student", studentRoutes);
router.use("/client", clientRoutes);
router.use("/mentor", mentorRoutes);
router.use("/project", projectRoutes);
router.use("/saved-projects", savedProjectRoutes);
router.use("/mentor-requests", mentorRequestRoutes);
router.use("/applications", applicationRoutes);
router.use("/admin", adminRoutes);
router.use("/contact", contactRoutes);

module.exports = router;