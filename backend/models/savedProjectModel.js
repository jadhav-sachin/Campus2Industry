const mongoose = require("mongoose");

const savedProjectSchema = new mongoose.Schema(
    {
        // =========================
        // Student
        // =========================

        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        // =========================
        // Saved Project
        // =========================

        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true,
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

// =========================
// Prevent Duplicate Saves
// =========================

savedProjectSchema.index(
    { student: 1, project: 1 },
    { unique: true }
);

const SavedProject = mongoose.model(
    "SavedProject",
    savedProjectSchema
);

module.exports = SavedProject;