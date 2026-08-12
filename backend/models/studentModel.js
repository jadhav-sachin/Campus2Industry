const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    collegeName: {
      type: String,
      trim: true,
      default: "",
    },

    department: {
      type: String,
      trim: true,
      default: "",
    },

    academicYear: {
      type: String,
      trim: true,
      default: "",
    },

    bio: {
      type: String,
      trim: true,
      default: "",
    },

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    location: {
      type: String,
      trim: true,
      default: "",
    },

    languages: [
      {
        type: String,
        trim: true,
      },
    ],

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    certifications: [
      {
        title: {
          type: String,
          trim: true,
          default: "",
        },

        provider: {
          type: String,
          trim: true,
          default: "",
        },

        certificateUrl: {
          type: String,
          trim: true,
          default: "",
        },
      },
    ],

    resume: {
      type: String,
      default: "",
    },

    portfolioLink: {
      type: String,
      default: "",
    },

    linkedIn: {
      type: String,
      default: "",
    },

    github: {
      type: String,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model("student", studentSchema);

module.exports = Student;