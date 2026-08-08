import React from "react";
import {
    Container,
    Row,
    Col,
    Card,
    Button,
    Badge
} from "react-bootstrap";

import {
    BsPerson,
    BsStarFill,
    BsPeople,
    BsCalendarCheck,
    BsBriefcase,
    BsCheckCircle,
    BsPencil
} from "react-icons/bs";

import "../../../assets/css/pages/mentor/Mentorprofile.css";

const MentorProfile = () => {

    return (
        <div className="mentor-page-container">

            <Container fluid className="mentor-container">

                {/* ================= PROFILE BANNER ================= */}

                <Card className="mentor-banner-card mb-4">

                    <Card.Body className="p-4">

                        <Row className="align-items-center">

                            {/* Profile Image */}
                            <Col md={2} className="text-center mb-3 mb-md-0">

                                <div className="mentor-avatar-lg">
                                    <BsPerson />
                                </div>

                            </Col>


                            {/* Mentor Information */}
                            <Col md={7}>

                                <div className="d-flex align-items-center gap-2 mb-2">

                                    <h2 className="mentor-name mb-0">
                                        Demo Mentor
                                    </h2>

                                    <Badge className="top-rated-badge">
                                        Top Rated
                                    </Badge>

                                </div>

                                <p className="mentor-designation">
                                    Full Stack Development Mentor
                                </p>

                                <p className="mentor-bio">
                                    Helping students build strong technical
                                    skills and prepare for real-world
                                    development opportunities.
                                </p>


                                {/* Skills */}

                                <div className="skills-container">

                                    <span className="skill-tag-pill">
                                        React
                                    </span>

                                    <span className="skill-tag-pill">
                                        Node.js
                                    </span>

                                    <span className="skill-tag-pill">
                                        MongoDB
                                    </span>

                                    <span className="skill-tag-pill">
                                        JavaScript
                                    </span>

                                </div>

                            </Col>


                            {/* Rating */}

                            <Col md={3}>

                                <div className="rating-box text-center">

                                    <div className="rating-stars">

                                        <BsStarFill />
                                        <BsStarFill />
                                        <BsStarFill />
                                        <BsStarFill />
                                        <BsStarFill />

                                    </div>

                                    <h3>4.8</h3>

                                    <p>
                                        24 Reviews
                                    </p>

                                </div>

                                <Button
                                    className="edit-profile-btn w-100 mt-3"
                                >
                                    <BsPencil className="me-2" />
                                    Edit Profile
                                </Button>

                            </Col>

                        </Row>

                    </Card.Body>

                </Card>


                {/* ================= STATISTICS ================= */}

                <Row className="g-3 mb-4">

                    {/* Mentees */}

                    <Col xs={12} sm={6} lg={3}>

                        <Card className="mentor-stat-card">

                            <Card.Body>

                                <div className="stat-card-icon purple">
                                    <BsPeople />
                                </div>

                                <h5>25</h5>

                                <p>Total Mentees</p>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* Sessions */}

                    <Col xs={12} sm={6} lg={3}>

                        <Card className="mentor-stat-card">

                            <Card.Body>

                                <div className="stat-card-icon blue">
                                    <BsCalendarCheck />
                                </div>

                                <h5>48</h5>

                                <p>Sessions Completed</p>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* Projects */}

                    <Col xs={12} sm={6} lg={3}>

                        <Card className="mentor-stat-card">

                            <Card.Body>

                                <div className="stat-card-icon green">
                                    <BsBriefcase />
                                </div>

                                <h5>12</h5>

                                <p>Projects Guided</p>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* Experience */}

                    <Col xs={12} sm={6} lg={3}>

                        <Card className="mentor-stat-card">

                            <Card.Body>

                                <div className="stat-card-icon yellow">
                                    <BsCheckCircle />
                                </div>

                                <h5>5+</h5>

                                <p>Years Experience</p>

                            </Card.Body>

                        </Card>

                    </Col>

                </Row>


                {/* ================= MAIN CONTENT ================= */}

                <Row className="g-4">


                    {/* ================= ABOUT ================= */}

                    <Col lg={7}>

                        <Card className="mentor-content-card h-100">

                            <Card.Body>

                                <h5 className="section-title">
                                    About Mentor
                                </h5>

                                <p className="about-text">

                                    I am a Full Stack Development mentor
                                    focused on helping students improve
                                    their programming skills and build
                                    practical projects.

                                </p>

                                <p className="about-text">

                                    My mentoring focuses on web development,
                                    project development, problem solving,
                                    interview preparation and career
                                    guidance.

                                </p>


                                {/* Expertise */}

                                <h6 className="sub-title">
                                    Core Expertise
                                </h6>

                                <div className="expertise-list">

                                    <div className="expertise-item">

                                        <span className="color-dot purple"></span>

                                        <span>Frontend Development</span>

                                    </div>

                                    <div className="expertise-item">

                                        <span className="color-dot blue"></span>

                                        <span>Backend Development</span>

                                    </div>

                                    <div className="expertise-item">

                                        <span className="color-dot green"></span>

                                        <span>Database Management</span>

                                    </div>

                                    <div className="expertise-item">

                                        <span className="color-dot yellow"></span>

                                        <span>Career Guidance</span>

                                    </div>

                                </div>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* ================= AVAILABILITY ================= */}

                    <Col lg={5}>

                        <Card className="mentor-content-card h-100">

                            <Card.Body>

                                <h5 className="section-title">
                                    Availability
                                </h5>

                                <div className="availability-item">

                                    <div>
                                        <strong>Monday - Friday</strong>
                                        <p>10:00 AM - 6:00 PM</p>
                                    </div>

                                    <span className="available-badge">
                                        Available
                                    </span>

                                </div>


                                <div className="availability-item">

                                    <div>
                                        <strong>Saturday</strong>
                                        <p>11:00 AM - 3:00 PM</p>
                                    </div>

                                    <span className="available-badge">
                                        Available
                                    </span>

                                </div>


                                <div className="availability-item">

                                    <div>
                                        <strong>Sunday</strong>
                                        <p>Not Available</p>
                                    </div>

                                    <span className="unavailable-badge">
                                        Closed
                                    </span>

                                </div>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* ================= GUIDED PROJECTS ================= */}

                    <Col lg={7}>

                        <Card className="mentor-content-card">

                            <Card.Body>

                                <div className="section-header">

                                    <h5 className="section-title mb-0">
                                        Guided Projects
                                    </h5>

                                    <Button
                                        variant="link"
                                        className="view-all-btn"
                                    >
                                        View All
                                    </Button>

                                </div>


                                <div className="project-item">

                                    <div className="project-icon">
                                        <BsBriefcase />
                                    </div>

                                    <div className="flex-grow-1">

                                        <h6>
                                            Student Management System
                                        </h6>

                                        <p>
                                            React • Node.js • MongoDB
                                        </p>

                                    </div>

                                    <span className="project-status">
                                        Completed
                                    </span>

                                </div>


                                <div className="project-item">

                                    <div className="project-icon">
                                        <BsBriefcase />
                                    </div>

                                    <div className="flex-grow-1">

                                        <h6>
                                            E-Commerce Platform
                                        </h6>

                                        <p>
                                            MERN Stack
                                        </p>

                                    </div>

                                    <span className="project-status">
                                        Completed
                                    </span>

                                </div>


                                <div className="project-item">

                                    <div className="project-icon">
                                        <BsBriefcase />
                                    </div>

                                    <div className="flex-grow-1">

                                        <h6>
                                            Career Guidance Portal
                                        </h6>

                                        <p>
                                            React • Express • MongoDB
                                        </p>

                                    </div>

                                    <span className="project-status active">
                                        Active
                                    </span>

                                </div>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* ================= REVIEWS ================= */}

                    <Col lg={5}>

                        <Card className="mentor-content-card">

                            <Card.Body>

                                <div className="section-header">

                                    <h5 className="section-title mb-0">
                                        Recent Reviews
                                    </h5>

                                    <span className="review-count">
                                        24 Reviews
                                    </span>

                                </div>


                                <div className="review-item">

                                    <div className="review-avatar">
                                        RS
                                    </div>

                                    <div>

                                        <div className="review-name">
                                            Rahul Sharma
                                        </div>

                                        <div className="review-stars">
                                            ★★★★★
                                        </div>

                                        <p>
                                            Very helpful and explained
                                            everything clearly.
                                        </p>

                                    </div>

                                </div>


                                <div className="review-item">

                                    <div className="review-avatar">
                                        PS
                                    </div>

                                    <div>

                                        <div className="review-name">
                                            Priya Singh
                                        </div>

                                        <div className="review-stars">
                                            ★★★★★
                                        </div>

                                        <p>
                                            Great guidance for my project
                                            and interview preparation.
                                        </p>

                                    </div>

                                </div>

                            </Card.Body>

                        </Card>

                    </Col>

                </Row>

            </Container>

        </div>
    );
};

export default MentorProfile;