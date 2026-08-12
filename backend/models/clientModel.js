const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema(
  {
    // =====================================================
    // USER REFERENCE
    // =====================================================

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // =====================================================
    // CLIENT TYPE
    // =====================================================

    clientType: {
      type: String,
      enum: ["individual", "company", "organization"],
      default: "individual",
      required: true,
    },

    // =====================================================
    // BASIC INFORMATION
    // =====================================================

    companyName: {
      type: String,
      trim: true,
      default: "",
    },

    industry: {
      type: String,
      trim: true,
      default: "",
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    location: {
      type: String,
      trim: true,
      default: "",
    },

    // =====================================================
    // CONTACT INFORMATION
    // =====================================================

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    // =====================================================
    // COMPANY INFORMATION
    // =====================================================

    website: {
      type: String,
      trim: true,
      default: "",
    },

    companySize: {
      type: String,
      enum: [
        "1-10",
        "11-50",
        "51-200",
        "201-500",
        "500+",
        "",
      ],
      default: "",
    },

    foundedYear: {
      type: Number,
      default: null,
    },

    // =====================================================
    // PROFILE IMAGE / LOGO
    // =====================================================

    logo: {
      type: String,
      default: "",
    },

    // =====================================================
    // SOCIAL LINKS
    // =====================================================

    socialLinks: {
      linkedin: {
        type: String,
        default: "",
      },

      facebook: {
        type: String,
        default: "",
      },

      twitter: {
        type: String,
        default: "",
      },

      instagram: {
        type: String,
        default: "",
      },
    },

    // =====================================================
    // STATUS
    // =====================================================

    verified: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Client = mongoose.model("Client", clientSchema);

module.exports = Client;