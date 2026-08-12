const Joi = require("joi");

// =====================================================
// CREATE STUDENT PROFILE
// =====================================================

const createStudentSchema = Joi.object({
    collegeName: Joi.string()
        .trim()
        .min(3)
        .max(100)
        .required(),

    department: Joi.string()
        .trim()
        .min(2)
        .max(100)
        .required(),

    academicYear: Joi.string()
        .trim()
        .required(),

    bio: Joi.string()
        .trim()
        .max(500)
        .allow("")
        .optional(),

    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .allow("")
        .optional()
        .messages({
            "string.pattern.base":
                "Please enter valid number"
        }),

    location: Joi.string()
        .trim()
        .max(100)
        .allow("")
        .optional(),

    languages: Joi.array()
        .items(Joi.string().trim())
        .optional(),

    skills: Joi.array()
        .items(Joi.string().trim())
        .optional(),

    certifications: Joi.array()
        .items(Joi.string().trim())
        .optional(),

    resume: Joi.string()
        .uri()
        .allow("")
        .optional(),

    portfolioLink: Joi.string()
        .uri()
        .allow("")
        .optional(),

    linkedIn: Joi.string()
        .uri()
        .allow("")
        .optional(),

    github: Joi.string()
        .uri()
        .allow("")
        .optional(),

    profileImage: Joi.string()
        .uri()
        .allow("")
        .optional(),
});


// =====================================================
// UPDATE STUDENT PROFILE
// =====================================================

const updateStudentSchema = Joi.object({

    // -----------------------------
    // USER FIELDS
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
    // STUDENT FIELDS
    // -----------------------------

    collegeName: Joi.string()
        .trim()
        .min(2)
        .max(100),

    department: Joi.string()
        .trim()
        .min(2)
        .max(100),

    academicYear: Joi.string()
        .trim(),

    bio: Joi.string()
        .trim()
        .max(500)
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

    languages: Joi.array()
        .items(Joi.string().trim()),

    skills: Joi.array()
        .items(Joi.string().trim()),

    certifications: Joi.array()
        .items(
            Joi.object({
                title: Joi.string()
                    .trim()
                    .allow("")
                    .optional(),

                provider: Joi.string()
                    .trim()
                    .allow("")
                    .optional(),

                certificateUrl: Joi.string()
                    .trim()
                    .allow("")
                    .optional(),
            })
        )
        .optional(),

    resume: Joi.string()
        .uri()
        .allow(""),

    portfolioLink: Joi.string()
        .uri()
        .allow(""),

    linkedIn: Joi.string()
        .uri()
        .allow(""),

    github: Joi.string()
        .uri()
        .allow(""),

    profileImage: Joi.string()
        .uri()
        .allow(""),

}).min(1);


module.exports = {
    createStudentSchema,
    updateStudentSchema,
};