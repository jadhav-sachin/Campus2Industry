const User = require("../models/userModel");
const Student = require("../models/studentModel");
const Mentor = require("../models/mentorModel");
const Client = require("../models/clientModel");
const Project = require("../models/projectModel");


// ========================================
// GET DASHBOARD STATS
// ========================================

const getDashboardStats = async () => {

    const [
        totalStudents,
        totalMentors,
        totalClients,
        totalProjects,
        availableProjects,
        activeProjects,
        completedProjects,
        topSkills,
    ] = await Promise.all([

        User.countDocuments({
            role: "student",
        }),

        User.countDocuments({
            role: "mentor",
        }),

        User.countDocuments({
            role: "client",
        }),

        Project.countDocuments(),

        Project.countDocuments({
            status: "Available",
        }),

        Project.countDocuments({
            status: "Active",
        }),

        Project.countDocuments({
            status: "Completed",
        }),

        Project.aggregate([
            {
                $match: {
                    status: {
                        $in: [
                            "Available",
                            "Active",
                        ],
                    },
                },
            },

            {
                $unwind: "$requiredSkills",
            },

            {
                $match: {
                    requiredSkills: {
                        $ne: "",
                    },
                },
            },

            {
                $group: {
                    _id: {
                        $toLower:
                            "$requiredSkills",
                    },

                    name: {
                        $first:
                            "$requiredSkills",
                    },

                    count: {
                        $sum: 1,
                    },
                },
            },

            {
                $sort: {
                    count: -1,
                },
            },

            {
                $limit: 5,
            },
        ]),
    ]);


    const maxSkillCount =
        topSkills.length
            ? topSkills[0].count
            : 0;


    const skills =
        topSkills.map((skill) => ({

            name: skill.name,

            value: maxSkillCount
                ? Math.round(
                    (skill.count /
                        maxSkillCount) *
                    100
                )
                : 0,

        }));


    return {

        users: {
            students:
                totalStudents,

            mentors:
                totalMentors,

            clients:
                totalClients,
        },

        projects: {
            total:
                totalProjects,

            available:
                availableProjects,

            active:
                activeProjects,

            completed:
                completedProjects,
        },

        skills,

    };
};


// ========================================
// GET ALL USERS FOR ADMIN
// ========================================

const getAllUsers = async () => {

    const users =
        await User.find({
            role: {
                $in: [
                    "student",
                    "mentor",
                    "client",
                ],
            },
        })
            .select("-password")
            .sort({
                createdAt: -1,
            })
            .lean();


    const studentUsers =
        users.filter(
            (user) =>
                user.role === "student"
        );


    const mentorUsers =
        users.filter(
            (user) =>
                user.role === "mentor"
        );


    const clientUsers =
        users.filter(
            (user) =>
                user.role === "client"
        );


    const studentIds =
        studentUsers.map(
            (user) => user._id
        );


    const mentorIds =
        mentorUsers.map(
            (user) => user._id
        );


    const clientIds =
        clientUsers.map(
            (user) => user._id
        );


    const [
        studentProfiles,
        mentorProfiles,
        clientProfiles,
        studentProjectCounts,
        mentorProjectCounts,
        clientProjectCounts,
    ] = await Promise.all([

        Student.find({
            user: {
                $in: studentIds,
            },
        }).lean(),


        Mentor.find({
            user: {
                $in: mentorIds,
            },
        }).lean(),


        Client.find({
            user: {
                $in: clientIds,
            },
        }).lean(),


        Project.aggregate([

            {
                $match: {
                    assignedStudent: {
                        $in: studentIds,
                    },
                },
            },

            {
                $group: {
                    _id:
                        "$assignedStudent",

                    total: {
                        $sum: 1,
                    },
                },
            },

        ]),


        Project.aggregate([

            {
                $match: {
                    mentor: {
                        $in: mentorIds,
                    },
                },
            },

            {
                $group: {
                    _id: "$mentor",

                    total: {
                        $sum: 1,
                    },

                    students: {
                        $addToSet:
                            "$assignedStudent",
                    },
                },
            },

        ]),


        Project.aggregate([

            {
                $match: {
                    client: {
                        $in: clientIds,
                    },
                },
            },

            {
                $group: {
                    _id: "$client",

                    total: {
                        $sum: 1,
                    },

                    active: {
                        $sum: {
                            $cond: [

                                {
                                    $eq: [
                                        "$status",
                                        "Active",
                                    ],
                                },

                                1,

                                0,
                            ],
                        },
                    },
                },
            },

        ]),
    ]);


    const studentProfileMap =
        new Map(
            studentProfiles.map(
                (profile) => [
                    profile.user.toString(),
                    profile,
                ]
            )
        );


    const mentorProfileMap =
        new Map(
            mentorProfiles.map(
                (profile) => [
                    profile.user.toString(),
                    profile,
                ]
            )
        );


    const clientProfileMap =
        new Map(
            clientProfiles.map(
                (profile) => [
                    profile.user.toString(),
                    profile,
                ]
            )
        );


    const studentProjectMap =
        new Map(
            studentProjectCounts.map(
                (item) => [
                    item._id.toString(),
                    item.total,
                ]
            )
        );


    const mentorProjectMap =
        new Map(
            mentorProjectCounts.map(
                (item) => [
                    item._id.toString(),
                    {
                        projects:
                            item.total,

                        students:
                            item.students
                                .filter(Boolean)
                                .length,
                    },
                ]
            )
        );


    const clientProjectMap =
        new Map(
            clientProjectCounts.map(
                (item) => [
                    item._id.toString(),
                    {
                        projects:
                            item.total,

                        activeProjects:
                            item.active,
                    },
                ]
            )
        );


    const students =
        studentUsers.map((user) => {

            const profile =
                studentProfileMap.get(
                    user._id.toString()
                );


            return {

                id: user._id,

                name:
                    user.name,

                email:
                    user.email,

                college:
                    profile?.collegeName ||
                    "-",

                department:
                    profile?.department ||
                    "-",

                academicYear:
                    profile?.academicYear ||
                    "-",

                skills:
                    profile?.skills || [],

                projects:
                    studentProjectMap.get(
                        user._id.toString()
                    ) || 0,

                status:
                    user.isActive
                        ? "Active"
                        : "Inactive",

                isVerified:
                    user.isVerified,

                isProfileCompleted:
                    user.isProfileCompleted,

                createdAt:
                    user.createdAt,

            };

        });


    const mentors =
        mentorUsers.map((user) => {

            const profile =
                mentorProfileMap.get(
                    user._id.toString()
                );


            const projectData =
                mentorProjectMap.get(
                    user._id.toString()
                ) || {

                    projects: 0,

                    students: 0,
                };


            return {

                id: user._id,

                name:
                    user.name,

                email:
                    user.email,

                expertise:
                    profile?.expertise?.length
                        ? profile.expertise
                        : profile?.specialization ||
                        "-",

                experience:
                    profile?.experience ||
                    "-",

                projects:
                    projectData.projects,

                students:
                    projectData.students,

                status:
                    user.isActive
                        ? "Active"
                        : "Inactive",

                isVerified:
                    user.isVerified,

                isProfileCompleted:
                    user.isProfileCompleted,

                createdAt:
                    user.createdAt,

            };

        });


    const clients =
        clientUsers.map((user) => {

            const profile =
                clientProfileMap.get(
                    user._id.toString()
                );


            const projectData =
                clientProjectMap.get(
                    user._id.toString()
                ) || {

                    projects: 0,

                    activeProjects: 0,
                };


            return {

                id: user._id,

                name:
                    user.name,

                company:
                    profile?.companyName ||
                    user.name,

                email:
                    user.email,

                industry:
                    profile?.industry ||
                    "-",

                projects:
                    projectData.projects,

                activeProjects:
                    projectData.activeProjects,

                location:
                    profile?.location ||
                    "-",

                status:
                    user.isActive
                        ? "Active"
                        : "Inactive",

                isVerified:
                    user.isVerified,

                isProfileCompleted:
                    user.isProfileCompleted,

                createdAt:
                    user.createdAt,

            };

        });


    return {

        counts: {

            total:
                users.length,

            students:
                students.length,

            mentors:
                mentors.length,

            clients:
                clients.length,

        },

        students,

        mentors,

        clients,

    };
};


// ========================================
// UPDATE USER
// ========================================

const updateUser = async (
    userId,
    updateData
) => {

    const {
        name,
        email,
        status,

        // Student
        college,
        department,
        academicYear,

        // Mentor
        expertise,
        experience,

        // Client
        company,
        industry,
        location,

    } = updateData;


    const user =
        await User.findById(userId);


    if (!user) {

        const error =
            new Error("User not found");

        error.statusCode = 404;

        throw error;
    }


    // ========================================
    // COMMON USER FIELDS
    // ========================================

    if (name !== undefined) {

        user.name = name;

    }


    if (email !== undefined) {

        user.email = email;

    }


    if (status !== undefined) {

        user.isActive =
            status.toLowerCase() ===
            "active";

    }


    await user.save();


    // ========================================
    // STUDENT
    // ========================================

    if (user.role === "student") {

        const studentProfile =
            await Student.findOne({
                user: user._id,
            });


        if (studentProfile) {

            if (
                college !== undefined
            ) {

                studentProfile.collegeName =
                    college;

            }


            if (
                department !== undefined
            ) {

                studentProfile.department =
                    department;

            }


            if (
                academicYear !== undefined
            ) {

                studentProfile.academicYear =
                    academicYear;

            }


            await studentProfile.save();

        }

    }


    // ========================================
    // MENTOR
    // ========================================

    if (user.role === "mentor") {

        const mentorProfile =
            await Mentor.findOne({
                user: user._id,
            });


        if (mentorProfile) {

            if (
                expertise !== undefined
            ) {

                mentorProfile.expertise =
                    Array.isArray(
                        expertise
                    )
                        ? expertise
                        : expertise
                            .split(",")
                            .map(
                                (item) =>
                                    item.trim()
                            )
                            .filter(Boolean);

            }


            if (
                experience !== undefined
            ) {

                mentorProfile.experience =
                    experience;

            }


            await mentorProfile.save();

        }

    }


    // ========================================
    // CLIENT
    // ========================================

    if (user.role === "client") {

        const clientProfile =
            await Client.findOne({
                user: user._id,
            });


        if (clientProfile) {

            if (
                company !== undefined
            ) {

                clientProfile.companyName =
                    company;

            }


            if (
                industry !== undefined
            ) {

                clientProfile.industry =
                    industry;

            }


            if (
                location !== undefined
            ) {

                clientProfile.location =
                    location;

            }


            await clientProfile.save();

        }

    }


    // ========================================
    // RETURN UPDATED USER
    // ========================================

    const updatedUser =
        await User.findById(userId)
            .select("-password")
            .lean();


    return updatedUser;
};


// ========================================
// DELETE USER
// ========================================

const deleteUser = async (userId) => {

    const user =
        await User.findById(userId);


    if (!user) {

        const error =
            new Error("User not found");

        error.statusCode = 404;

        throw error;
    }


    // ========================================
    // DELETE PROFILE
    // ========================================

    if (user.role === "student") {

        await Student.deleteOne({
            user: user._id,
        });

    } else if (
        user.role === "mentor"
    ) {

        await Mentor.deleteOne({
            user: user._id,
        });

    } else if (
        user.role === "client"
    ) {

        await Client.deleteOne({
            user: user._id,
        });

    }


    // ========================================
    // DELETE USER
    // ========================================

    await User.deleteOne({
        _id: user._id,
    });


    return {

        id: user._id,

        name: user.name,

        role: user.role,

    };
};


// ========================================
// GET ALL PROJECTS
// ========================================

const getAllProjects = async () => {

    const [
        projects,
        total,
        available,
        active,
        completed,
    ] = await Promise.all([

        // ========================================
        // GET PROJECTS
        // ========================================

        Project.find()
            .populate(
                "client",
                "name email"
            )
            .populate(
                "assignedStudent",
                "name email"
            )
            .populate(
                "mentor",
                "name email"
            )
            .sort({
                createdAt: -1,
            })
            .lean(),

        // ========================================
        // PROJECT COUNTS
        // ========================================

        Project.countDocuments(),

        Project.countDocuments({
            status: "Available",
        }),

        Project.countDocuments({
            status: "Active",
        }),

        Project.countDocuments({
            status: "Completed",
        }),

    ]);


    // ========================================
    // FORMAT PROJECTS
    // ========================================

    const formattedProjects = projects.map(
        (project) => ({

            id:
                project._id,

            title:
                project.title || "-",

            client:
                project.client
                    ? {
                        id:
                            project.client._id,

                        name:
                            project.client.name,

                        email:
                            project.client.email,
                    }
                    : null,

            student:
                project.assignedStudent
                    ? {
                        id:
                            project.assignedStudent._id,

                        name:
                            project.assignedStudent.name,

                        email:
                            project.assignedStudent.email,
                    }
                    : null,

            mentor:
                project.mentor
                    ? {
                        id:
                            project.mentor._id,

                        name:
                            project.mentor.name,

                        email:
                            project.mentor.email,
                    }
                    : null,

            requiredSkills:
                project.requiredSkills || [],

            duration:
                project.duration || "-",

            teamSize:
                project.teamSize || 1,

            status:
                project.status || "-",

            createdAt:
                project.createdAt,

            updatedAt:
                project.updatedAt,

            mentorMarkedComplete:
                project.mentorMarkedComplete || false,

            studentMarkedComplete:
                project.studentMarkedComplete || false,

            delivery:
                project.delivery || {
                    githubUrl: "",
                    liveUrl: "",
                },

        })
    );


    // ========================================
    // TOP SKILLS
    // ========================================

    const topSkills =
        await Project.aggregate([

            {
                $unwind:
                    "$requiredSkills",
            },

            // Ignore empty skills
            {
                $match: {
                    requiredSkills: {
                        $exists: true,
                        $ne: "",
                        $ne: null,
                    },
                },
            },

            // Normalize skill name
            {
                $group: {

                    _id: {
                        $toLower: {
                            $trim: {
                                input:
                                    "$requiredSkills",
                            },
                        },
                    },

                    count: {
                        $sum: 1,
                    },
                },
            },

            // Highest number first
            {
                $sort: {
                    count: -1,
                },
            },

            // Top 5
            {
                $limit: 5,
            },

        ]);


    const maxSkillCount =
        topSkills.length > 0
            ? topSkills[0].count
            : 0;


    const skills =
        topSkills.map((skill) => ({

            name:
                skill._id,

            count:
                skill.count,

            value:
                maxSkillCount
                    ? Math.round(
                        (
                            skill.count /
                            maxSkillCount
                        ) * 100
                    )
                    : 0,

        }));


    // ========================================
    // RETURN PROJECT DATA
    // ========================================

    return {

        stats: {

            total:
                total,

            available:
                available,

            active:
                active,

            completed:
                completed,

        },

        projects:
            formattedProjects,

        skills:
            skills,

    };
};

// ========================================
// EXPORT EVERYTHING
// ========================================

module.exports = {

    getDashboardStats,

    getAllUsers,

    updateUser,

    deleteUser,

    getAllProjects,

};