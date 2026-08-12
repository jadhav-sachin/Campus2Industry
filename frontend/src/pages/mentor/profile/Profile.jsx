import React, { useEffect, useState } from "react";

import {
    Container,
    Row,
    Col,
    Card,
    Button,
    Badge,
    Spinner,
    Alert,
    Modal,
    Form,
    Image,
} from "react-bootstrap";

import axios from "axios";

import {
    BsPeople,
    BsBriefcase,
    BsMortarboard,
    BsPencil,
    BsGeoAlt,
    BsEnvelope,
    BsTelephone,
    BsLinkedin,
    BsFileEarmarkText,
    BsCodeSlash,
    BsDatabase,
    BsLaptop,
    BsArrowUpRight,
    BsCheckCircle,
    BsClock,
} from "react-icons/bs";

import { useNavigate, useParams } from "react-router-dom";

import "../../../assets/css/pages/mentor/Mentorprofile.css";


const MentorProfile = () => {

    const navigate = useNavigate();
    const { id } = useParams();
    const isOwner = !id;


    // =====================================================
    // API URL
    // =====================================================

    const API_URL =
        "http://localhost:8080/api/mentor";

    const PROJECT_API_URL =
        "http://localhost:8080/api/project";

    const REQUEST_API_URL =
        "http://localhost:8080/api/mentor-requests";


    // =====================================================
    // GENERATE PROFILE INITIALS
    // =====================================================

    const getInitials = (name = "") => {

        const words = name
            .trim()
            .split(/\s+/)
            .filter(Boolean);


        if (!words.length) {
            return "M";
        }


        if (words.length === 1) {

            return words[0]
                .charAt(0)
                .toUpperCase();

        }


        return (
            words[0].charAt(0) +
            words[words.length - 1].charAt(0)
        ).toUpperCase();

    };


    // =====================================================
    // PROFILE STATE
    // =====================================================

    const [profile, setProfile] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");


    // =====================================================
    // PROJECT STATE
    // =====================================================

    const [projects, setProjects] =
        useState([]);

    const [projectsLoading, setProjectsLoading] =
        useState(true);


    // =====================================================
    // DASHBOARD STATISTICS
    // =====================================================

    const [activeProjects, setActiveProjects] =
        useState(0);

    const [completedProjects, setCompletedProjects] =
        useState(0);

    const [pendingRequests, setPendingRequests] =
        useState(0);


    // =====================================================
    // EDIT MODAL STATE
    // =====================================================

    const [showEditModal, setShowEditModal] =
        useState(false);

    const [saving, setSaving] =
        useState(false);

    const [editError, setEditError] =
        useState("");


    // =====================================================
    // FORM STATE
    // =====================================================

    const [formData, setFormData] = useState({

        name: "",
        email: "",

        designation: "",
        bio: "",
        phone: "",
        location: "",

        experience: "",
        education: "",
        specialization: "",

        skills: "",
        expertise: "",

        linkedIn: "",
        resume: "",

        profileImage: "",

    });


    // =====================================================
    // AUTH CONFIG
    // =====================================================

    const getAuthConfig = () => {

        const token =
            localStorage.getItem("token");


        if (!token) {

            throw new Error(
                "Authentication token not found."
            );

        }


        return {

            headers: {

                Authorization:
                    `Bearer ${token}`,

            },

        };

    };


    // =====================================================
    // FETCH MENTOR PROFILE
    // =====================================================

    const fetchMentorProfile = async () => {

        try {

            const config =
                getAuthConfig();

            const endpoint = isOwner
                ? `${API_URL}/profile`
                : `${API_URL}/${id}`;

            const response =
                await axios.get(
                    endpoint,
                    config
                );


            setProfile(
                response.data?.data || null
            );


        } catch (error) {

            console.error(
                "Failed to fetch mentor profile:",
                error
            );


            setError(

                error.response?.data?.message ||
                error.message ||
                "Failed to load mentor profile."

            );

        }

    };


    // =====================================================
    // FETCH MENTOR PROJECTS
    // =====================================================

    const fetchMentorProjects = async () => {

        try {

            setProjectsLoading(true);


            const config =
                getAuthConfig();


            const endpoint = isOwner
                ? `${PROJECT_API_URL}/mentor`
                : `${PROJECT_API_URL}/mentor/${id}`;

            const response =
                await axios.get(
                    endpoint,
                    config
                );


            const projectData =
                response.data?.data || [];


            setProjects(projectData);


            // ============================================
            // CALCULATE PROJECT COUNTS
            // ============================================

            const active =
                projectData.filter(
                    (project) =>
                        project.status === "Active"
                ).length;


            const completed =
                projectData.filter(
                    (project) =>
                        project.status === "Completed"
                ).length;


            setActiveProjects(active);

            setCompletedProjects(completed);


        } catch (error) {

            console.error(
                "Failed to fetch mentor projects:",
                error
            );


        } finally {

            setProjectsLoading(false);

        }

    };


    // =====================================================
    // FETCH PENDING REQUESTS
    // =====================================================

    const fetchPendingRequests = async () => {

        try {

            const config =
                getAuthConfig();


            const response =
                await axios.get(
                    `${REQUEST_API_URL}/`,
                    config
                );


            setPendingRequests(

                response.data?.count ??
                response.data?.data?.length ??
                0

            );


        } catch (error) {

            console.error(
                "Failed to fetch mentor requests:",
                error
            );


            // Do not break the profile
            setPendingRequests(0);

        }

    };


    // =====================================================
    // INITIAL DATA LOAD
    // =====================================================

    useEffect(() => {

        const loadProfileData = async () => {

            try {

                setLoading(true);

                setError("");


                await Promise.all([

                    fetchMentorProfile(),

                    fetchMentorProjects(),

                    isOwner
                        ? fetchPendingRequests()
                        : Promise.resolve(),

                ]);


            } catch (error) {

                console.error(
                    "Failed to load mentor profile data:",
                    error
                );


            } finally {

                setLoading(false);

            }

        };


        loadProfileData();

    }, [id]);


    // =====================================================
    // OPEN EDIT MODAL
    // =====================================================

    const handleOpenEdit = () => {

        if (!isOwner || !profile) {
            return;
        }


        const user =
            profile.user || {};


        setFormData({

            name:
                user.name || "",

            email:
                user.email || "",


            designation:
                profile.designation || "",

            bio:
                profile.bio || "",

            phone:
                profile.phone || "",

            location:
                profile.location || "",


            experience:
                profile.experience || "",

            education:
                profile.education || "",

            specialization:
                profile.specialization || "",


            skills:
                profile.skills?.join(", ") || "",

            expertise:
                profile.expertise?.join(", ") || "",


            linkedIn:
                profile.linkedIn || "",

            resume:
                profile.resume || "",

            profileImage:
                profile.profileImage || "",

        });


        setEditError("");

        setShowEditModal(true);

    };


    // =====================================================
    // CLOSE EDIT MODAL
    // =====================================================

    const handleCloseEdit = () => {

        if (saving) {
            return;
        }


        setShowEditModal(false);

        setEditError("");

    };


    // =====================================================
    // HANDLE FORM INPUT
    // =====================================================

    const handleChange = (event) => {

        const {
            name,
            value,
        } = event.target;


        setFormData((previous) => ({

            ...previous,

            [name]: value,

        }));

    };


    // =====================================================
    // UPDATE PROFILE
    // =====================================================

    const handleUpdateProfile = async (event) => {

        event.preventDefault();

        if (!isOwner) {
            return;
        }


        try {

            setSaving(true);

            setEditError("");

            setSuccess("");


            const config =
                getAuthConfig();


            // ============================================
            // CONVERT SKILLS
            // ============================================

            const skills =
                formData.skills
                    .split(",")
                    .map((item) =>
                        item.trim()
                    )
                    .filter(Boolean);


            // ============================================
            // CONVERT EXPERTISE
            // ============================================

            const expertise =
                formData.expertise
                    .split(",")
                    .map((item) =>
                        item.trim()
                    )
                    .filter(Boolean);


            // ============================================
            // UPDATE DATA
            // ============================================

            const updatedData = {

                name:
                    formData.name.trim(),

                email:
                    formData.email.trim(),

                designation:
                    formData.designation.trim(),

                bio:
                    formData.bio.trim(),

                phone:
                    formData.phone.trim(),

                location:
                    formData.location.trim(),

                experience:
                    formData.experience.trim(),

                education:
                    formData.education.trim(),

                specialization:
                    formData.specialization.trim(),

                skills,

                expertise,

                linkedIn:
                    formData.linkedIn.trim(),

                resume:
                    formData.resume.trim(),

                profileImage:
                    formData.profileImage.trim(),

            };


            // ============================================
            // PUT REQUEST
            // ============================================

            const response =
                await axios.put(
                    `${API_URL}/profile`,
                    updatedData,
                    config
                );


            // ============================================
            // UPDATE PROFILE STATE
            // ============================================

            setProfile(
                response.data?.data
            );


            // ============================================
            // CLOSE MODAL
            // ============================================

            setShowEditModal(false);


            // ============================================
            // SUCCESS MESSAGE
            // ============================================

            setSuccess(
                "Profile updated successfully."
            );


            setTimeout(() => {

                setSuccess("");

            }, 3000);


        } catch (error) {

            console.error(
                "Failed to update mentor profile:",
                error
            );


            setEditError(

                error.response?.data?.message ||
                "Failed to update profile."

            );


        } finally {

            setSaving(false);

        }

    };


    // =====================================================
    // LOADING STATE
    // =====================================================

    if (loading) {

        return (

            <div className="mentor-profile-state">

                <Spinner
                    animation="border"
                    className="mentor-loading-spinner"
                />

                <p>
                    Loading mentor profile...
                </p>

            </div>

        );

    }


    // =====================================================
    // ERROR STATE
    // =====================================================

    if (error) {

        return (

            <Container
                className="mentor-error-container"
            >

                <Alert variant="danger">

                    {error}

                </Alert>

            </Container>

        );

    }


    // =====================================================
    // PROFILE NOT FOUND
    // =====================================================

    if (!profile) {

        return (

            <Container
                className="mentor-error-container"
            >

                <Alert variant="warning">

                    Mentor profile not found.

                </Alert>

            </Container>

        );

    }


    // =====================================================
    // USER DATA
    // =====================================================

    const user =
        profile.user || {};


    // =====================================================
    // PROFILE INITIALS
    // =====================================================

    const profileInitials =
        getInitials(user.name);


    // =====================================================
    // PROJECT COUNTS
    // =====================================================

    const totalProjects =
        projects.length;


    // =====================================================
    // STATISTICS
    // =====================================================

    const statistics = [

        {
            value: totalProjects,
            label: "Projects Guided",
            icon: <BsBriefcase />,
            color: "purple",
        },

        {
            value: activeProjects,
            label: "Active Projects",
            icon: <BsClock />,
            color: "blue",
        },

        {
            value: completedProjects,
            label: "Completed Projects",
            icon: <BsCheckCircle />,
            color: "green",
        },

        {
            value:
                profile.experience || "0",
            label: "Experience",
            icon: <BsMortarboard />,
            color: "yellow",
        },

    ];


    // =====================================================
    // EXPERTISE ICONS
    // =====================================================

    const expertiseIcons = [

        <BsLaptop />,
        <BsCodeSlash />,
        <BsDatabase />,
        <BsMortarboard />,

    ];


    const expertiseColors = [

        "purple",
        "blue",
        "green",
        "yellow",

    ];


    // =====================================================
    // DISPLAY PROJECTS
    // =====================================================
    const completedProjectsList = projects
        .filter(
            (project) => project.status === "Completed"
        )
        .slice(0, 3);


    // =====================================================
    // MAIN UI
    // =====================================================

    return (

        <div className="mentor-page-container">


            <Container
                fluid
                className="mentor-container"
            >


                {/* =================================================
                    SUCCESS MESSAGE
                ================================================= */}

                {success && (

                    <Alert
                        variant="success"
                        className="mentor-success-alert"
                    >

                        <BsCheckCircle
                            className="me-2"
                        />

                        {success}

                    </Alert>

                )}


                {/* =================================================
                    PROFILE BANNER
                ================================================= */}

                <Card className="mentor-banner-card">

                    <Card.Body>

                        <Row
                            className="align-items-center"
                        >


                            {/* PROFILE IMAGE / INITIALS */}

                            <Col
                                xs={12}
                                md={2}
                                className="text-center"
                            >

                                <div className="profile-avatar">

                                    {profile.profileImage ? (

                                        <Image
                                            src={
                                                profile.profileImage
                                            }
                                            roundedCircle
                                            className="profile-img"
                                            alt={
                                                user.name ||
                                                "Mentor profile"
                                            }
                                        />

                                    ) : (

                                        <div
                                            className="profile-initials"
                                        >

                                            {profileInitials}

                                        </div>

                                    )}

                                </div>

                            </Col>


                            {/* PROFILE INFORMATION */}

                            <Col
                                xs={12}
                                md={7}
                                className="mentor-banner-info"
                            >

                                <h2 className="mentor-name">

                                    {
                                        user.name ||
                                        "Mentor"
                                    }

                                </h2>


                                <p className="mentor-designation">

                                    {
                                        profile.designation ||
                                        "Mentor"
                                    }

                                </p>


                                <p className="mentor-bio">

                                    {
                                        profile.bio ||
                                        "No bio added yet."
                                    }

                                </p>


                                {/* CONTACT INFORMATION */}

                                <div
                                    className="mentor-contact-info"
                                >

                                    {user.email && (

                                        <span>

                                            <BsEnvelope />

                                            {user.email}

                                        </span>

                                    )}


                                    {profile.phone && (

                                        <span>

                                            <BsTelephone />

                                            {profile.phone}

                                        </span>

                                    )}


                                    {profile.location && (

                                        <span>

                                            <BsGeoAlt />

                                            {profile.location}

                                        </span>

                                    )}

                                </div>


                                {/* SKILLS */}

                                {profile.skills?.length > 0 && (

                                    <div
                                        className="skills-container"
                                    >

                                        {profile.skills.map(
                                            (
                                                skill,
                                                index
                                            ) => (

                                                <span
                                                    className="skill-tag-pill"
                                                    key={index}
                                                >

                                                    {skill}

                                                </span>

                                            )
                                        )}

                                    </div>

                                )}

                            </Col>


                            {/* EDIT BUTTON */}

                            <Col
                                xs={12}
                                md={3}
                                className="mentor-banner-action"
                            >

                                {isOwner && (
                                    <Button
                                        className="edit-profile-btn"
                                        onClick={
                                            handleOpenEdit
                                        }
                                    >

                                        <BsPencil />

                                        <span>
                                            Edit Profile
                                        </span>

                                    </Button>
                                )}

                            </Col>


                        </Row>

                    </Card.Body>

                </Card>


                {/* =================================================
                    STATISTICS
                ================================================= */}

                <Row className="mentor-stats-row">

                    {statistics.map(
                        (
                            stat,
                            index
                        ) => (

                            <Col
                                xs={12}
                                sm={6}
                                lg={3}
                                key={index}
                            >

                                <Card
                                    className="mentor-stat-card"
                                >

                                    <Card.Body>

                                        <div
                                            className={`stat-card-icon ${stat.color}`}
                                        >

                                            {stat.icon}

                                        </div>


                                        <div
                                            className="stat-content"
                                        >

                                            <h5>
                                                {stat.value}
                                            </h5>

                                            <p>
                                                {stat.label}
                                            </p>

                                        </div>

                                    </Card.Body>

                                </Card>

                            </Col>

                        )
                    )}

                </Row>


                {/* =================================================
                    ABOUT + PERSONAL INFORMATION
                ================================================= */}

                <Row className="mentor-section-row">


                    {/* ABOUT */}

                    <Col
                        xs={12}
                        lg={7}
                    >

                        <Card
                            className="mentor-content-card h-100"
                        >

                            <Card.Body>

                                <span
                                    className="section-label"
                                >
                                    PROFILE
                                </span>


                                <h5
                                    className="section-title"
                                >
                                    About Mentor
                                </h5>


                                <p
                                    className="about-text"
                                >

                                    {
                                        profile.bio ||
                                        "No information has been added yet."
                                    }

                                </p>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* PERSONAL INFORMATION */}

                    <Col
                        xs={12}
                        lg={5}
                    >

                        <Card
                            className="mentor-content-card h-100"
                        >

                            <Card.Body>

                                <span
                                    className="section-label"
                                >
                                    DETAILS
                                </span>


                                <h5
                                    className="section-title"
                                >
                                    Personal Information
                                </h5>


                                <div
                                    className="personal-info-list"
                                >

                                    <div
                                        className="personal-info-item"
                                    >

                                        <span
                                            className="personal-info-label"
                                        >
                                            Experience
                                        </span>


                                        <span
                                            className="personal-info-value"
                                        >

                                            {
                                                profile.experience ||
                                                "Not added"
                                            }

                                        </span>

                                    </div>


                                    <div
                                        className="personal-info-item"
                                    >

                                        <span
                                            className="personal-info-label"
                                        >
                                            Education
                                        </span>


                                        <span
                                            className="personal-info-value"
                                        >

                                            {
                                                profile.education ||
                                                "Not added"
                                            }

                                        </span>

                                    </div>


                                    <div
                                        className="personal-info-item"
                                    >

                                        <span
                                            className="personal-info-label"
                                        >
                                            Specialization
                                        </span>


                                        <span
                                            className="personal-info-value"
                                        >

                                            {
                                                profile.specialization ||
                                                "Not added"
                                            }

                                        </span>

                                    </div>


                                    <div
                                        className="personal-info-item"
                                    >

                                        <span
                                            className="personal-info-label"
                                        >
                                            Location
                                        </span>


                                        <span
                                            className="personal-info-value"
                                        >

                                            {profile.location && (

                                                <BsGeoAlt
                                                    className="location-icon"
                                                />

                                            )}

                                            {
                                                profile.location ||
                                                "Not added"
                                            }

                                        </span>

                                    </div>


                                </div>

                            </Card.Body>

                        </Card>

                    </Col>

                </Row>


                {/* =================================================
                    EXPERTISE + PROFESSIONAL LINKS
                ================================================= */}

                <Row className="mentor-section-row">


                    {/* CORE EXPERTISE */}

                    <Col
                        xs={12}
                        lg={7}
                    >

                        <Card
                            className="mentor-content-card h-100"
                        >

                            <Card.Body>

                                <span
                                    className="section-label"
                                >
                                    SPECIALIZATION
                                </span>


                                <h5
                                    className="section-title"
                                >
                                    Core Expertise
                                </h5>


                                {profile.expertise?.length > 0 ? (

                                    <Row className="g-3">

                                        {profile.expertise.map(
                                            (
                                                item,
                                                index
                                            ) => (

                                                <Col
                                                    xs={12}
                                                    sm={6}
                                                    key={index}
                                                >

                                                    <div
                                                        className="expertise-item"
                                                    >

                                                        <span
                                                            className={`expertise-icon ${expertiseColors[index % expertiseColors.length]}`}
                                                        >

                                                            {
                                                                expertiseIcons[
                                                                index %
                                                                expertiseIcons.length
                                                                ]
                                                            }

                                                        </span>


                                                        <span>
                                                            {item}
                                                        </span>

                                                    </div>

                                                </Col>

                                            )
                                        )}

                                    </Row>

                                ) : (

                                    <div
                                        className="empty-section"
                                    >
                                        No expertise added yet.
                                    </div>

                                )}

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* PROFESSIONAL LINKS */}

                    <Col
                        xs={12}
                        lg={5}
                    >

                        <Card
                            className="mentor-content-card h-100"
                        >

                            <Card.Body>

                                <span
                                    className="section-label"
                                >
                                    ONLINE PRESENCE
                                </span>


                                <h5
                                    className="section-title"
                                >
                                    Professional Links
                                </h5>


                                <div
                                    className="professional-links"
                                >


                                    {/* LINKEDIN */}

                                    <div
                                        className="professional-link-item"
                                    >

                                        <div
                                            className="professional-link-icon linkedin"
                                        >

                                            <BsLinkedin />

                                        </div>


                                        <div
                                            className="professional-link-content"
                                        >

                                            <span>
                                                LinkedIn
                                            </span>


                                            {profile.linkedIn ? (

                                                <a
                                                    href={
                                                        profile.linkedIn
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >

                                                    View Profile

                                                    <BsArrowUpRight />

                                                </a>

                                            ) : (

                                                <small>
                                                    Not added
                                                </small>

                                            )}

                                        </div>

                                    </div>


                                    {/* RESUME */}

                                    <div
                                        className="professional-link-item"
                                    >

                                        <div
                                            className="professional-link-icon resume"
                                        >

                                            <BsFileEarmarkText />

                                        </div>


                                        <div
                                            className="professional-link-content"
                                        >

                                            <span>
                                                Resume
                                            </span>


                                            {profile.resume ? (

                                                <a
                                                    href={
                                                        profile.resume
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >

                                                    View Resume

                                                    <BsArrowUpRight />

                                                </a>

                                            ) : (

                                                <small>
                                                    Not added
                                                </small>

                                            )}

                                        </div>

                                    </div>


                                </div>

                            </Card.Body>

                        </Card>

                    </Col>

                </Row>


                {/* =================================================
                    PROJECTS
                ================================================= */}

                <Row className="mentor-section-row">

                    <Col xs={12}>

                        <Card className="mentor-content-card">

                            <Card.Body>

                                {/* PROJECT HEADER */}

                                <div className="section-header">

                                    <div>

                                        <span className="section-label">
                                            WORK
                                        </span>

                                        <h5 className="section-title mb-0">
                                            Completed Projects
                                        </h5>

                                    </div>

                                </div>


                                {/* PROJECT CONTENT */}

                                {projectsLoading ? (

                                    <div className="text-center py-4">

                                        <Spinner
                                            animation="border"
                                            size="sm"
                                        />

                                    </div>

                                ) : completedProjectsList.length > 0 ? (

                                    <Row className="g-3">

                                        {completedProjectsList.map(
                                            (project, index) => (

                                                <Col
                                                    xs={12}
                                                    md={6}
                                                    lg={4}
                                                    key={
                                                        project._id ||
                                                        project.id ||
                                                        index
                                                    }
                                                >

                                                    <div className="mentor-project-card">

                                                        {/* PROJECT ICON */}

                                                        <div className="project-card-top">

                                                            <div className="project-icon">

                                                                <BsCheckCircle />

                                                            </div>

                                                        </div>


                                                        {/* TITLE */}

                                                        <h6 className="project-title">

                                                            {
                                                                project.title ||
                                                                project.name ||
                                                                "Untitled Project"
                                                            }

                                                        </h6>


                                                        {/* DESCRIPTION */}

                                                        <p className="project-description">

                                                            {
                                                                project.description
                                                                    ? project.description.length > 120
                                                                        ? `${project.description.substring(
                                                                            0,
                                                                            120
                                                                        )}...`
                                                                        : project.description
                                                                    : "No project description available."
                                                            }

                                                        </p>


                                                        {/* TECHNOLOGIES */}

                                                        <div className="project-technologies">

                                                            {project.technologies?.length > 0 ? (

                                                                project.technologies
                                                                    .slice(0, 3)
                                                                    .map(
                                                                        (
                                                                            tech,
                                                                            techIndex
                                                                        ) => (

                                                                            <span
                                                                                key={
                                                                                    techIndex
                                                                                }
                                                                            >

                                                                                {
                                                                                    typeof tech ===
                                                                                        "string"
                                                                                        ? tech
                                                                                        : tech.name ||
                                                                                        tech.title ||
                                                                                        "Technology"
                                                                                }

                                                                            </span>

                                                                        )
                                                                    )

                                                            ) : (

                                                                <span>
                                                                    Completed Project
                                                                </span>

                                                            )}

                                                        </div>

                                                    </div>

                                                </Col>

                                            )
                                        )}

                                    </Row>

                                ) : (

                                    <div className="empty-section text-center py-4">

                                        <BsBriefcase
                                            size={30}
                                            className="mb-2"
                                        />

                                        <p className="mb-0">
                                            No completed projects yet.
                                        </p>

                                    </div>

                                )}

                            </Card.Body>

                        </Card>

                    </Col>

                </Row>


            </Container>


            {/* =====================================================
                EDIT PROFILE MODAL
            ====================================================== */}

            {isOwner && (
                <Modal
                    show={showEditModal}
                    onHide={handleCloseEdit}
                    centered
                    size="lg"
                    className="mentor-edit-modal"
                >

                <Modal.Header closeButton>

                    <Modal.Title>
                        Edit Mentor Profile
                    </Modal.Title>

                </Modal.Header>


                <Form
                    onSubmit={
                        handleUpdateProfile
                    }
                >

                    <Modal.Body
                        className="mentor-edit-modal-body"
                    >


                        {editError && (

                            <Alert
                                variant="danger"
                            >
                                {editError}
                            </Alert>

                        )}


                        {/* =====================================
                            BASIC INFORMATION
                        ===================================== */}

                        <h6
                            className="edit-section-title"
                        >
                            Basic Information
                        </h6>


                        <Row className="g-3">


                            {/* NAME */}

                            <Col
                                xs={12}
                                md={6}
                            >

                                <Form.Group>

                                    <Form.Label>
                                        Full Name
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={
                                            formData.name
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    />

                                </Form.Group>

                            </Col>


                            {/* EMAIL */}

                            <Col
                                xs={12}
                                md={6}
                            >

                                <Form.Group>

                                    <Form.Label>
                                        Email
                                    </Form.Label>

                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={
                                            formData.email
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    />

                                </Form.Group>

                            </Col>


                            {/* PHONE */}

                            <Col
                                xs={12}
                                md={6}
                            >

                                <Form.Group>

                                    <Form.Label>
                                        Phone
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="phone"
                                        minLength={10}
                                        maxLength={10}
                                        value={
                                            formData.phone
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </Form.Group>

                            </Col>


                            {/* LOCATION */}

                            <Col
                                xs={12}
                                md={6}
                            >

                                <Form.Group>

                                    <Form.Label>
                                        Location
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="location"
                                        value={
                                            formData.location
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </Form.Group>

                            </Col>

                        </Row>


                        <hr />


                        {/* =====================================
                            PROFESSIONAL INFORMATION
                        ===================================== */}

                        <h6
                            className="edit-section-title"
                        >
                            Professional Information
                        </h6>


                        <Row className="g-3">


                            {/* DESIGNATION */}

                            <Col
                                xs={12}
                                md={6}
                            >

                                <Form.Group>

                                    <Form.Label>
                                        Designation
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="designation"
                                        value={
                                            formData.designation
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        required
                                    />

                                </Form.Group>

                            </Col>


                            {/* EXPERIENCE */}

                            <Col
                                xs={12}
                                md={6}
                            >

                                <Form.Group>

                                    <Form.Label>
                                        Experience
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="experience"
                                        placeholder="e.g. 5+ Years"
                                        value={
                                            formData.experience
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </Form.Group>

                            </Col>


                            {/* EDUCATION */}

                            <Col xs={12}>

                                <Form.Group>

                                    <Form.Label>
                                        Education
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="education"
                                        value={
                                            formData.education
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </Form.Group>

                            </Col>


                            {/* SPECIALIZATION */}

                            <Col xs={12}>

                                <Form.Group>

                                    <Form.Label>
                                        Specialization
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="specialization"
                                        value={
                                            formData.specialization
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </Form.Group>

                            </Col>


                            {/* BIO */}

                            <Col xs={12}>

                                <Form.Group>

                                    <Form.Label>
                                        About / Bio
                                    </Form.Label>

                                    <Form.Control
                                        as="textarea"
                                        rows={4}
                                        name="bio"
                                        value={
                                            formData.bio
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </Form.Group>

                            </Col>

                        </Row>


                        <hr />


                        {/* =====================================
                            SKILLS & EXPERTISE
                        ===================================== */}

                        <h6
                            className="edit-section-title"
                        >
                            Skills & Expertise
                        </h6>


                        <Row className="g-3">


                            {/* SKILLS */}

                            <Col xs={12}>

                                <Form.Group>

                                    <Form.Label>
                                        Skills
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="skills"
                                        placeholder="React, Node.js, MongoDB, JavaScript"
                                        value={
                                            formData.skills
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                    <Form.Text>
                                        Separate skills with commas.
                                    </Form.Text>

                                </Form.Group>

                            </Col>


                            {/* EXPERTISE */}

                            <Col xs={12}>

                                <Form.Group>

                                    <Form.Label>
                                        Core Expertise
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="expertise"
                                        placeholder="Frontend Development, Backend Development"
                                        value={
                                            formData.expertise
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                    <Form.Text>
                                        Separate expertise with commas.
                                    </Form.Text>

                                </Form.Group>

                            </Col>

                        </Row>


                        <hr />


                        {/* =====================================
                            PROFESSIONAL LINKS
                        ===================================== */}

                        <h6
                            className="edit-section-title"
                        >
                            Professional Links
                        </h6>


                        <Row className="g-3">


                            {/* LINKEDIN */}

                            <Col
                                xs={12}
                                md={6}
                            >

                                <Form.Group>

                                    <Form.Label>
                                        LinkedIn URL
                                    </Form.Label>

                                    <Form.Control
                                        type="url"
                                        name="linkedIn"
                                        placeholder="https://linkedin.com/in/..."
                                        value={
                                            formData.linkedIn
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </Form.Group>

                            </Col>


                            {/* RESUME */}

                            <Col
                                xs={12}
                                md={6}
                            >

                                <Form.Group>

                                    <Form.Label>
                                        Resume URL
                                    </Form.Label>

                                    <Form.Control
                                        type="url"
                                        name="resume"
                                        placeholder="https://..."
                                        value={
                                            formData.resume
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </Form.Group>

                            </Col>


                            {/* PROFILE IMAGE */}

                            <Col xs={12}>

                                <Form.Group>

                                    <Form.Label>
                                        Profile Image URL
                                    </Form.Label>

                                    <Form.Control
                                        type="url"
                                        name="profileImage"
                                        placeholder="https://..."
                                        value={
                                            formData.profileImage
                                        }
                                        onChange={
                                            handleChange
                                        }
                                    />

                                </Form.Group>

                            </Col>


                        </Row>


                    </Modal.Body>


                    {/* =====================================
                        FOOTER
                    ===================================== */}

                    <Modal.Footer>

                        <Button
                            variant="secondary"
                            type="button"
                            onClick={
                                handleCloseEdit
                            }
                            disabled={saving}
                        >
                            Cancel
                        </Button>


                        <Button
                            type="submit"
                            className="save-profile-btn"
                            disabled={saving}
                        >

                            {saving ? (

                                <>

                                    <Spinner
                                        size="sm"
                                        animation="border"
                                        className="me-2"
                                    />

                                    Saving...

                                </>

                            ) : (

                                "Save Changes"

                            )}

                        </Button>

                    </Modal.Footer>

                    </Form>

                </Modal>
            )}

        </div>

    );

};


export default MentorProfile;