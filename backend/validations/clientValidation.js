const Joi = require("joi");

// =====================================================
// CREATE CLIENT PROFILE
// =====================================================

const createClientSchema = Joi.object({
    // =================================================
    // CLIENT TYPE
    // =================================================

    clientType: Joi.string()
        .valid(
            "individual",
            "company",
            "organization"
        )
        .default("individual"),

    // =================================================
    // BASIC INFORMATION
    // =================================================

    companyName: Joi.string()
        .trim()
        .max(150)
        .allow("")
        .optional(),

    industry: Joi.string()
        .trim()
        .max(100)
        .allow("")
        .optional(),

    description: Joi.string()
        .trim()
        .max(1000)
        .allow("")
        .optional(),

    location: Joi.string()
        .trim()
        .max(150)
        .allow("")
        .optional(),

    // =================================================
    // CONTACT INFORMATION
    // =================================================

    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .allow("")
        .optional()
        .messages({
            "string.pattern.base":
                "Phone number must contain exactly 10 digits."
        }),

    // =================================================
    // COMPANY INFORMATION
    // =================================================

    website: Joi.string()
        .uri()
        .allow("")
        .optional(),

    companySize: Joi.string()
        .valid(
            "1-10",
            "11-50",
            "51-200",
            "201-500",
            "500+",
            ""
        )
        .allow("")
        .optional(),

    foundedYear: Joi.number()
        .integer()
        .min(1800)
        .max(new Date().getFullYear())
        .allow(null)
        .optional(),

    // =================================================
    // PROFILE IMAGE / LOGO
    // =================================================

    logo: Joi.string()
        .allow("")
        .optional(),

    // =================================================
    // SOCIAL LINKS
    // =================================================

    socialLinks: Joi.object({
        linkedin: Joi.string()
            .uri()
            .allow(""),

        facebook: Joi.string()
            .uri()
            .allow(""),

        twitter: Joi.string()
            .uri()
            .allow(""),

        instagram: Joi.string()
            .uri()
            .allow(""),
    }).optional(),
});


// =====================================================
// UPDATE CLIENT PROFILE
// =====================================================

const updateClientSchema = Joi.object({

    // =================================================
    // USER FIELDS
    // =================================================

    name: Joi.string()
        .trim()
        .min(2)
        .max(50),

    email: Joi.string()
        .email()
        .lowercase()
        .trim(),

    // =================================================
    // CLIENT FIELDS
    // =================================================

    clientType: Joi.string()
        .valid(
            "individual",
            "company",
            "organization"
        ),

    companyName: Joi.string()
        .trim()
        .max(150)
        .allow(""),

    industry: Joi.string()
        .trim()
        .max(100)
        .allow(""),

    description: Joi.string()
        .trim()
        .max(1000)
        .allow(""),

    location: Joi.string()
        .trim()
        .max(150)
        .allow(""),

    // =================================================
    // CONTACT INFORMATION
    // =================================================

    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .allow("")
        .optional()
        .messages({
            "string.pattern.base":
                "Phone number must contain exactly 10 digits."
        }),

    // =================================================
    // COMPANY INFORMATION
    // =================================================

    website: Joi.string()
        .uri()
        .allow(""),

    companySize: Joi.string()
        .valid(
            "1-10",
            "11-50",
            "51-200",
            "201-500",
            "500+",
            ""
        )
        .allow(""),

    foundedYear: Joi.number()
        .integer()
        .min(1800)
        .max(new Date().getFullYear())
        .allow(null),

    logo: Joi.string()
        .allow(""),

    // =================================================
    // SOCIAL LINKS
    // =================================================

    socialLinks: Joi.object({
        linkedin: Joi.string()
            .uri()
            .allow(""),

        facebook: Joi.string()
            .uri()
            .allow(""),

        twitter: Joi.string()
            .uri()
            .allow(""),

        instagram: Joi.string()
            .uri()
            .allow(""),
    }),

}).min(1);


// =====================================================
// EXPORT
// =====================================================

module.exports = {
    createClientSchema,
    updateClientSchema,
};