const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        // =========================
        // Project Information
        // =========================

        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 150,
        },

        description: {
            type: String,
            required: true,
            trim: true,
            minlength: 10,
            maxlength: 3000,
        },


        // =========================
        // Client Information
        // =========================

        client: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },


        // =========================
        // Student Information
        // =========================

        // V1: Only one student can be assigned
        assignedStudent: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
            index: true,
        },


        // =========================
        // Mentor Information
        // =========================

        // Mentor is optional
        mentor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
            index: true,
        },


        // =========================
        // Skills Required
        // =========================

        requiredSkills: [
            {
                type: String,
                trim: true,
            },
        ],


        // =========================
        // Project Duration
        // =========================

        duration: {
            type: String,
            required: true,
            trim: true,
        },


        // =========================
        // Team Size
        // =========================

        // V1: Keep this at 1
        // Later this can support multiple students.
        teamSize: {
            type: Number,
            default: 1,
            min: 1,
        },


        // =========================
        // Project Status
        // =========================

        status: {
            type: String,
            enum: [
                "Available",
                "Active",
                "Completed",
            ],
            default: "Available",
            index: true,
        },


        // =========================
        // Project Completion
        // =========================

        // Mentor can mark the project
        // ready for completion.
        mentorMarkedComplete: {
            type: Boolean,
            default: false,
        },


        // Student confirms the final
        // completion of the project.
        studentMarkedComplete: {
            type: Boolean,
            default: false,
        },


        // =========================
        // Project Delivery
        // =========================

        // Optional links to the finished
        // project / source code.
        delivery: {

            githubUrl: {
                type: String,
                trim: true,
                default: "",
            },

            liveUrl: {
                type: String,
                trim: true,
                default: "",
            },

        },
    },
    {
        timestamps: true,
    }
);


const Project = mongoose.model(
    "Project",
    projectSchema
);

module.exports = Project;