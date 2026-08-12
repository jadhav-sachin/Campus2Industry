const Project = require("../models/projectModel");

const Client = require("../models/clientModel");
const Student = require("../models/studentModel");
const Mentor = require("../models/mentorModel");
// ========================================
// Create Project
// ========================================

const attachContactDetails = async (projects) => {

    const projectList = Array.isArray(projects)
        ? projects
        : [projects];

    const clientIds = [];
    const studentIds = [];
    const mentorIds = [];

    projectList.forEach((project) => {

        if (project.client?._id) {
            clientIds.push(project.client._id);
        }

        if (project.assignedStudent?._id) {
            studentIds.push(
                project.assignedStudent._id
            );
        }

        if (project.mentor?._id) {
            mentorIds.push(project.mentor._id);
        }
    });


    const [
        clients,
        students,
        mentors,
    ] = await Promise.all([


        Client.find({
            user: { $in: clientIds },
        }).select("user phone"),

        Student.find({
            user: { $in: studentIds },
        }).select("user phone"),

        Mentor.find({
            user: { $in: mentorIds },
        }).select("user phone"),

    ]);


const clientMap = new Map(
    clients.map((client) => [
        client.user.toString(),
        client.phone,
    ])
);

const studentMap = new Map(
    students.map((student) => [
        student.user.toString(),
        student.phone,
    ])
);

const mentorMap = new Map(
    mentors.map((mentor) => [
        mentor.user.toString(),
        mentor.phone,
    ])
);


return projectList.map((project) => {

    const data = project.toObject
        ? project.toObject()
        : project;


    if (data.client?._id) {

        data.client.phone =
            clientMap.get(
                data.client._id.toString()
            ) || "";
    }


    if (data.assignedStudent?._id) {

        data.assignedStudent.phone =
            studentMap.get(
                data.assignedStudent._id.toString()
            ) || "";
    }


    if (data.mentor?._id) {

        data.mentor.phone =
            mentorMap.get(
                data.mentor._id.toString()
            ) || "";
    }


    return data;
});
};

const createProject = async (clientId, projectData) => {
    const project = await Project.create({
        client: clientId,
        ...projectData,
    });

    return project;
};


// ========================================
// Get All Projects
// ========================================

const getProjects = async () => {
    return await Project.find()
        .populate("client", "name email")
        .populate(
            "assignedStudent",
            "name email"
        )
        .populate("mentor", "name email")
        .sort({ createdAt: -1 });
};


// ========================================
// Get Available Projects
// Student
// ========================================

const getAvailableProjects = async () => {
    return await Project.find({
        status: "Available",
    })
        .populate("client", "name email")
        .sort({ createdAt: -1 });
};


// ========================================
// Get Student Projects
// ========================================

const getStudentProjects = async (
    studentId,
    status
) => {

    const filter = {
        assignedStudent: studentId,
    };

    // Apply status only when provided
    if (status) {
        filter.status = status;
    }

    const projects = await Project.find(filter)
        .populate(
            "client",
            "name email"
        )
        .populate(
            "mentor",
            "name email"
        )
        .sort({ createdAt: -1 });

    return await attachContactDetails(projects);
};


// ========================================
// Get Client Projects
// ========================================

const getClientProjects = async (
    clientId,
    status
) => {

    const filter = {
        client: clientId,
    };

    // Apply status only when provided
    if (status) {
        filter.status = status;
    }

    const projects = await Project.find(filter)
        .populate(
            "assignedStudent",
            "name email"
        )
        .populate(
            "mentor",
            "name email"
        )
        .sort({ createdAt: -1 });

    return await attachContactDetails(projects);
};


// ========================================
// Get Mentor Projects
// ========================================

const getMentorProjects = async (
    mentorId,
    status
) => {

    const filter = {
        mentor: mentorId,
    };

    // Apply status only when provided
    if (status) {
        filter.status = status;
    }

    return await Project.find(filter)
        .populate(
            "client",
            "name email phone"
        )
        .populate(
            "assignedStudent",
            "name email phone"
        )
        .sort({ createdAt: -1 });
};


// ========================================
// Get Project By ID
// ========================================

const getProjectById = async (projectId) => {

    const project = await Project.findById(
        projectId
    )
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
        );

    if (!project) {
        throw new Error(
            "Project not found."
        );
    }

    const [projectWithContacts] =
        await attachContactDetails(project);

    return projectWithContacts;
};


// ========================================
// Update Project
// ========================================

const updateProject = async (
    projectId,
    clientId,
    updateData
) => {

    const project =
        await Project.findOneAndUpdate(
            {
                _id: projectId,
                client: clientId,
            },
            updateData,
            {
                new: true,
                runValidators: true,
            }
        );

    if (!project) {
        throw new Error(
            "Project not found or access denied."
        );
    }

    return project;
};


// ========================================
// Delete Project
// ========================================

const deleteProject = async (
    projectId,
    clientId
) => {

    const project =
        await Project.findOneAndDelete({
            _id: projectId,
            client: clientId,
        });

    if (!project) {
        throw new Error(
            "Project not found or access denied."
        );
    }

    return project;
};


// ========================================
// Assign Student
// ========================================

const assignStudent = async (
    projectId,
    studentId
) => {

    const project =
        await Project.findById(projectId);

    if (!project) {
        throw new Error(
            "Project not found."
        );
    }

    if (project.assignedStudent) {
        throw new Error(
            "Student already assigned."
        );
    }

    project.assignedStudent =
        studentId;

    project.status = "Active";

    await project.save();

    return project;
};


// ========================================
// Assign Mentor
// ========================================

const assignMentor = async (
    projectId,
    mentorId
) => {

    const project =
        await Project.findById(projectId);

    if (!project) {
        throw new Error(
            "Project not found."
        );
    }

    project.mentor = mentorId;

    await project.save();

    return project;
};


// ========================================
// Update Project Status
// ========================================

const updateProjectStatus = async (
    projectId,
    status
) => {

    const project =
        await Project.findById(projectId);

    if (!project) {
        throw new Error(
            "Project not found."
        );
    }

    project.status = status;

    await project.save();

    return project;
};

// ========================================
// Mentor Mark Project Complete
// Mentor
// ========================================

const mentorMarkProjectComplete = async (
    projectId,
    mentorId
) => {

    const project =
        await Project.findById(projectId);

    if (!project) {
        throw new Error(
            "Project not found."
        );
    }


    // ====================================
    // Project must be active
    // ====================================

    if (project.status !== "Active") {
        throw new Error(
            "Only active projects can be completed."
        );
    }


    // ====================================
    // Verify assigned mentor
    // ====================================

    if (
        !project.mentor ||
        project.mentor.toString() !==
        mentorId.toString()
    ) {
        throw new Error(
            "You are not assigned as the mentor for this project."
        );
    }


    // ====================================
    // Prevent duplicate completion
    // ====================================

    if (project.mentorMarkedComplete) {
        throw new Error(
            "You have already marked this project as complete."
        );
    }


    // ====================================
    // Mark mentor completion
    // ====================================

    project.mentorMarkedComplete = true;

    await project.save();


    return project;
};


// ========================================
// Student Mark Project Complete
// Student
// ========================================

const studentMarkProjectComplete = async (
    projectId,
    studentId,
    deliveryData = {}
) => {

    const project =
        await Project.findById(projectId);

    if (!project) {
        throw new Error(
            "Project not found."
        );
    }


    // ====================================
    // Project must be active
    // ====================================

    if (project.status !== "Active") {
        throw new Error(
            "Only active projects can be completed."
        );
    }


    // ====================================
    // Verify assigned student
    // ====================================

    if (
        !project.assignedStudent ||
        project.assignedStudent.toString() !==
        studentId.toString()
    ) {
        throw new Error(
            "You are not assigned to this project."
        );
    }


    // ====================================
    // Prevent duplicate completion
    // ====================================

    if (project.studentMarkedComplete) {
        throw new Error(
            "You have already marked this project as complete."
        );
    }


    // ====================================
    // Mentor is optional
    // ====================================

    if (
        project.mentor &&
        !project.mentorMarkedComplete
    ) {
        throw new Error(
            "Your mentor must mark the project as complete first."
        );
    }


    // ====================================
    // Save delivery links
    // ====================================

    project.delivery = {
        githubUrl:
            deliveryData.githubUrl?.trim() || "",

        liveUrl:
            deliveryData.liveUrl?.trim() || "",
    };


    // ====================================
    // Mark student completion
    // ====================================

    project.studentMarkedComplete = true;


    // ====================================
    // Final project completion
    // ====================================

    project.status = "Completed";


    await project.save();


    return project;
};


module.exports = {
    createProject,
    getProjects,
    getAvailableProjects,
    getStudentProjects,
    getClientProjects,
    getMentorProjects,
    getProjectById,
    updateProject,
    deleteProject,
    assignStudent,
    assignMentor,
    updateProjectStatus,
    mentorMarkProjectComplete,
    studentMarkProjectComplete,
};