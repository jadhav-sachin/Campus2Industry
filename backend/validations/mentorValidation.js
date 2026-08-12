const Joi = require("joi");

// =====================================================
// CREATE MENTOR PROFILE
// =====================================================

const createMentorSchema = Joi.object({
    designation: Joi.string()
        .trim()
        .allow("")
        .default(""),

    bio: Joi.string()
        .trim()
        .max(1000)
        .allow("")
        .default(""),
    
    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .allow("")
        .optional()
        .messages({
            "string.pattern.base":
                "Please enter valid number."
        }),

    location: Joi.string()
        .trim()
        .max(100)
        .allow("")
        .default(""),

    experience: Joi.string()
        .trim()
        .max(100)
        .allow("")
        .default(""),

    education: Joi.string()
        .trim()
        .max(200)
        .allow("")
        .default(""),

    specialization: Joi.string()
        .trim()
        .max(200)
        .allow("")
        .default(""),

    skills: Joi.array()
        .items(Joi.string().trim())
        .default([]),

    expertise: Joi.array()
        .items(Joi.string().trim())
        .default([]),

    resume: Joi.string()
        .uri()
        .allow("")
        .default(""),

    linkedIn: Joi.string()
        .uri()
        .allow("")
        .default(""),

    profileImage: Joi.string()
        .uri()
        .allow("")
        .default(""),
});


// =====================================================
// UPDATE MENTOR PROFILE
// =====================================================

const updateMentorSchema = Joi.object({

    // -----------------------------
    // User information
    // -----------------------------

    name: Joi.string()
        .trim()
        .min(2)
        .max(50),

    email: Joi.string()
        .email()
        .lowercase()
        .trim(),


    // -----------------------------
    // Mentor information
    // -----------------------------

    designation: Joi.string()
        .trim()
        .max(100),

    bio: Joi.string()
        .trim()
        .max(1000)
        .allow(""),

    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .allow("")
        .optional()
        .messages({
            "string.pattern.base":
                "Please enter valid number."
        }),

    location: Joi.string()
        .trim()
        .max(100)
        .allow(""),

    experience: Joi.string()
        .trim()
        .max(100),

    education: Joi.string()
        .trim()
        .max(200),

    specialization: Joi.string()
        .trim()
        .max(200),

    skills: Joi.array()
        .items(Joi.string().trim()),

    expertise: Joi.array()
        .items(Joi.string().trim()),

    resume: Joi.string()
        .uri()
        .allow(""),

    linkedIn: Joi.string()
        .uri()
        .allow(""),

    profileImage: Joi.string()
        .uri()
        .allow(""),

}).min(1);


module.exports = {
    createMentorSchema,
    updateMentorSchema,
};