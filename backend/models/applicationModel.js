const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        projectId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true,
        },

        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        clientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Client",
            required: true,
        },

        status: {
            type: String,
            enum: [
                "pending",
                "reviewed",
                "hired",
                "rejected",
            ],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

module.exports =
    mongoose.model(
        "Application",
        applicationSchema
    );