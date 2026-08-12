import React, { useState } from "react";
import {
    Row,
    Col,
    Card,
    Button,
    Badge,
} from "react-bootstrap";

import {
    FaEdit,
    FaGraduationCap,
    FaMapMarkerAlt,
    FaEnvelope,
    FaPhone,
    FaLanguage,
    FaCertificate,
    FaLinkedin,
    FaGithub,
    FaGlobe,
    FaCode,
    FaCheckCircle,
    FaBriefcase,
} from "react-icons/fa";

import EditProfileModal from "./EditProfileModal";
import FeaturedProjects from "./FeaturedProjects";

import "../../../assets/css/pages/Student/Profile/Profile.css";

const ProfileView = ({
    profile,
    activeProjects = 0,
    completedProjects = 0,
    mode = "view",
    onProfileUpdated,
}) => {
    const [showEditModal, setShowEditModal] =
        useState(false);

    if (!profile) {
        return null;
    }

    const isOwner = mode === "edit";

    const user = profile.user || {};

    const displayName =
        user.name || "Student";

    const getInitials = (name) => {
        const words = name
            .trim()
            .split(/\s+/)
            .filter(Boolean);

        if (!words.length) {
            return "S";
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

    const initials = getInitials(
        displayName
    );

    const skills =
        profile.skills || [];

    const languages =
        profile.languages || [];

    const certifications =
        profile.certifications || [];

    const totalCertificates =
        certifications.length;

    return (
        <div className="student-profile-page">

            {/* =========================================
                PROFILE HEADER
            ========================================= */}

            <section className="student-profile-header">
                <div className="student-profile-avatar">
                    {profile.profileImage ? (
                        <img
                            src={
                                profile.profileImage
                            }
                            alt={displayName}
                        />
                    ) : (
                        initials
                    )}
                </div>

                <div className="student-profile-main">
                    <div className="student-profile-heading">
                        <div>
                            <h1>
                                {displayName}
                            </h1>

                            <p>
                                {profile.department
                                    ? `${profile.department} Student`
                                    : "Student"}
                            </p>
                        </div>

                        {isOwner && (
                            <Button
                                className="student-edit-profile-btn"
                                onClick={() =>
                                    setShowEditModal(
                                        true
                                    )
                                }
                            >
                                <FaEdit className="me-2" />
                                Edit Profile
                            </Button>
                        )}
                    </div>

                    <div className="student-profile-info">
                        {profile.collegeName && (
                            <span>
                                <FaGraduationCap />
                                {profile.collegeName}
                            </span>
                        )}

                        {profile.location && (
                            <span>
                                <FaMapMarkerAlt />
                                {profile.location}
                            </span>
                        )}

                        {user.email && (
                            <span>
                                <FaEnvelope />
                                {user.email}
                            </span>
                        )}

                        {profile.phone && (
                            <span>
                                <FaPhone />
                                {profile.phone}
                            </span>
                        )}
                    </div>

                    {skills.length > 0 && (
                        <div className="student-profile-skill-pills">
                            {skills.map(
                                (skill, index) => (
                                    <span
                                        key={index}
                                    >
                                        {skill}
                                    </span>
                                )
                            )}
                        </div>
                    )}
                </div>
            </section>


            {/* =========================================
                STATS
            ========================================= */}

            <Row className="g-4 student-profile-stats">

                <Col md={4}>
                    <Card className="profile-stat-card">
                        <Card.Body>
                            <div className="profile-stat-icon active">
                                <FaBriefcase />
                            </div>

                            <h2>
                                {String(
                                    activeProjects
                                ).padStart(2, "0")}
                            </h2>

                            <p>
                                Active Projects
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="profile-stat-card">
                        <Card.Body>
                            <div className="profile-stat-icon completed">
                                <FaCheckCircle />
                            </div>

                            <h2>
                                {String(
                                    completedProjects
                                ).padStart(2, "0")}
                            </h2>

                            <p>
                                Completed Projects
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="profile-stat-card">
                        <Card.Body>
                            <div className="profile-stat-icon certificate">
                                <FaCertificate />
                            </div>

                            <h2>
                                {String(
                                    totalCertificates
                                ).padStart(2, "0")}
                            </h2>

                            <p>
                                Certificates
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>


            {/* =========================================
                ABOUT ME
            ========================================= */}

            <Card className="student-profile-card">
                <Card.Body>

                    <div className="student-section-heading">
                        <h3>
                            About Me
                        </h3>
                    </div>

                    <p className="student-about-text">
                        {profile.bio ||
                            "No bio added yet."}
                    </p>

                    <div className="language-box">
                        <div className="language-icon">
                            <FaLanguage />
                        </div>

                        <div>
                            <span>
                                Languages
                            </span>

                            <strong>
                                {languages.length
                                    ? languages.join(
                                        ", "
                                    )
                                    : "Not added"}
                            </strong>
                        </div>
                    </div>

                </Card.Body>
            </Card>


            {/* =========================================
                TECHNICAL SKILLS
            ========================================= */}

            <Card className="student-profile-card">
                <Card.Body>

                    <div className="student-section-heading">
                        <h3>
                            Technical Skills
                        </h3>
                    </div>

                    {skills.length === 0 ? (
                        <div className="empty-profile-state">
                            No technical skills added yet.
                        </div>
                    ) : (
                        <Row className="g-4">

                            {skills.map(
                                (skill, index) => (
                                    <Col
                                        lg={6}
                                        md={6}
                                        key={index}
                                    >
                                        <div className="skill-display-card">

                                            <div className="skill-display-icon">
                                                <FaCode />
                                            </div>

                                            <strong>
                                                {skill}
                                            </strong>

                                        </div>
                                    </Col>
                                )
                            )}

                        </Row>
                    )}

                </Card.Body>
            </Card>


            {/* =========================================
                EDUCATION + CERTIFICATES + SOCIAL
            ========================================= */}

            <Row className="g-4 profile-bottom-row">

                {/* EDUCATION */}

                <Col lg={5}>

                    <Card className="student-profile-card equal-profile-card">
                        <Card.Body>

                            <div className="student-section-heading">
                                <h3>
                                    <FaGraduationCap className="section-icon" />
                                    Education
                                </h3>
                            </div>

                            <div className="education-item">

                                <div>
                                    <h4>
                                        {profile.collegeName ||
                                            "College not added"}
                                    </h4>

                                    <p>
                                        {profile.department ||
                                            "Department not added"}
                                    </p>

                                    <span>
                                        {profile.academicYear ||
                                            "Academic year not added"}
                                    </span>
                                </div>

                            </div>

                        </Card.Body>
                    </Card>

                </Col>


                {/* CERTIFICATES */}

                <Col lg={4}>

                    <Card className="student-profile-card equal-profile-card">
                        <Card.Body>

                            <div className="student-section-heading">
                                <h3>
                                    <FaCertificate className="section-icon certificate-heading-icon" />
                                    Certificates
                                </h3>
                            </div>

                            {certifications.length === 0 ? (
                                <div className="empty-profile-state">
                                    No certificates added yet.
                                </div>
                            ) : (
                                <div className="certificate-list">

                                    {certifications.map(
                                        (
                                            certificate,
                                            index
                                        ) => (
                                            <div
                                                className="certificate-display-item"
                                                key={
                                                    index
                                                }
                                            >
                                                <strong>
                                                    {
                                                        certificate.title
                                                    }
                                                </strong>

                                                <span>
                                                    {
                                                        certificate.provider
                                                    }
                                                </span>

                                                {certificate.certificateUrl && (
                                                    <a
                                                        href={
                                                            certificate.certificateUrl
                                                        }
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        View Certificate
                                                    </a>
                                                )}
                                            </div>
                                        )
                                    )}

                                </div>
                            )}

                        </Card.Body>
                    </Card>

                </Col>


                {/* SOCIAL LINKS */}

                <Col lg={3}>

                    <Card className="student-profile-card equal-profile-card">
                        <Card.Body>

                            <div className="student-section-heading">
                                <h3>
                                    Social Links
                                </h3>
                            </div>

                            <div className="social-link-list">

                                <SocialLink
                                    icon={
                                        <FaLinkedin />
                                    }
                                    title="LinkedIn"
                                    value={
                                        profile.linkedIn
                                    }
                                />

                                <SocialLink
                                    icon={
                                        <FaGithub />
                                    }
                                    title="GitHub"
                                    value={
                                        profile.github
                                    }
                                />

                                <SocialLink
                                    icon={
                                        <FaGlobe />
                                    }
                                    title="Portfolio"
                                    value={
                                        profile.portfolioLink
                                    }
                                />

                            </div>

                        </Card.Body>
                    </Card>

                </Col>

            </Row>


            {/* =========================================
                FEATURED PROJECTS
                LAST SECTION
            ========================================= */}

            <div className="student-featured-projects">
                <FeaturedProjects
                    profile={profile}
                />
            </div>


            {/* =========================================
                EDIT MODAL
            ========================================= */}

            {isOwner && (
                <EditProfileModal
                    show={showEditModal}
                    profile={profile}
                    onClose={() =>
                        setShowEditModal(false)
                    }
                    onProfileUpdated={
                        onProfileUpdated
                    }
                />
            )}

        </div>
    );
};


const SocialLink = ({
    icon,
    title,
    value,
}) => {
    return (
        <div className="social-link-item">

            <div className="social-link-icon">
                {icon}
            </div>

            <div className="social-link-content">
                <strong>
                    {title}
                </strong>

                {value ? (
                    <a
                        href={value}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Open
                    </a>
                ) : (
                    <span>
                        Not added
                    </span>
                )}
            </div>

        </div>
    );
};

export default ProfileView;