const Joi = require("joi");

// ========================================
// Create Project
// ========================================

const createProjectSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(5)
        .max(150)
        .required(),

    description: Joi.string()
        .trim()
        .min(20)
        .max(3000)
        .required(),

    requiredSkills: Joi.array()
        .items(
            Joi.string()
                .trim()
                .min(1)
        )
        .min(1)
        .required(),

    duration: Joi.string()
        .trim()
        .required(),

    teamSize: Joi.number()
        .integer()
        .min(1)
        .default(1),
});


// ========================================
// Update Project
// ========================================

const updateProjectSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(5)
        .max(150),

    description: Joi.string()
        .trim()
        .min(20)
        .max(3000),

    requiredSkills: Joi.array()
        .items(
            Joi.string()
                .trim()
                .min(1)
        )
        .min(1),

    duration: Joi.string()
        .trim(),

    teamSize: Joi.number()
        .integer()
        .min(1),
});


// ========================================
// Assign Student
// ========================================

const assignStudentSchema = Joi.object({
    studentId: Joi.string()
        .hex()
        .length(24)
        .required(),
});


// ========================================
// Assign Mentor
// ========================================

const assignMentorSchema = Joi.object({
    mentorId: Joi.string()
        .hex()
        .length(24)
        .required(),
});


// ========================================
// Update Project Status
// ========================================

const updateStatusSchema = Joi.object({
    status: Joi.string()
        .valid(
            "Available",
            "Active",
            "Completed"
        )
        .required(),
});

// ========================================
// Student Mark Project Complete
// ========================================

const studentCompleteProjectSchema = Joi.object({
    githubUrl: Joi.string()
        .trim()
        .uri({
            scheme: [
                "http",
                "https",
            ],
        })
        .allow("")
        .optional(),

    liveUrl: Joi.string()
        .trim()
        .uri({
            scheme: [
                "http",
                "https",
            ],
        })
        .allow("")
        .optional(),
});


module.exports = {
    createProjectSchema,
    updateProjectSchema,
    assignStudentSchema,
    assignMentorSchema,
    updateStatusSchema,
    studentCompleteProjectSchema,
};