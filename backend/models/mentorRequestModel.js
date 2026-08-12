const mongoose = require("mongoose");

const mentorRequestSchema = new mongoose.Schema(
  {

    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },

    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    mentorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Accepted",
        "Rejected",
      ],
      default: "Pending",
      index: true,
    },
  },

  {
    timestamps: true,
  }
);

mentorRequestSchema.index(
  {
    projectId: 1,
    studentId: 1,
    mentorId: 1,
  },
  {
    unique: true,
    partialFilterExpression: {
      status: "Pending",
    },
  }
);


const MentorRequest = mongoose.model("MentorRequest", mentorRequestSchema);

module.exports = MentorRequest;