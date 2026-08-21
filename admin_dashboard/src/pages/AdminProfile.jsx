import React from "react";
import {
    Container,
    Row,
    Col,
    Card,
    Badge,
} from "react-bootstrap";

import {
    BsPersonCircle,
    BsEnvelope,
    BsShieldCheck,
    BsCheckCircleFill,
    BsPeopleFill,
    BsBriefcaseFill,
    BsFolderFill,
    BsGearFill,
} from "react-icons/bs";

import "../assets/css/pages/AdminProfile.css";

const AdminProfile = () => {

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    // const adminName =
    //     user?.name || "Admin";

    const adminEmail =
        user?.email ||
        "admin@campus2industry.com";

    const adminRole =
        user?.role || "admin";


    return (

        <Container
            fluid
            className="admin-profile-page p-4"
        >

            {/* =========================================
                HEADER
            ========================================= */}

            <div className="profile-page-header mb-4">

                <div>

                    <h2 className="fw-bold mb-1">
                        Admin Profile
                    </h2>

                    <p className="text-secondary mb-0">
                        Manage your administrator account
                        and platform information.
                    </p>

                </div>

            </div>


            {/* =========================================
                PROFILE HERO
            ========================================= */}

            <Card className="profile-hero-card border-0 shadow-sm mb-4">

                <Card.Body className="p-4">

                    <Row className="align-items-center">

                        {/* AVATAR */}

                        <Col
                            lg={2}
                            md={3}
                            sm={12}
                            className="text-center mb-3 mb-md-0"
                        >

                            <div className="admin-avatar">

                                <BsPersonCircle size={75} />

                            </div>

                        </Col>


                        {/* ADMIN INFO */}

                        <Col
                            lg={7}
                            md={6}
                            sm={12}
                            className="mb-3 mb-md-0"
                        >

                            {/* <div className="d-flex align-items-center gap-2 mb-2">

                                <h3 className="fw-bold mb-0">
                                    {adminName}
                                </h3>

                                <BsCheckCircleFill
                                    className="verified-icon"
                                    size={18}
                                />

                            </div> */}

                            <p className="text-secondary mb-2">

                                <BsEnvelope className="me-2" />

                                {adminEmail}

                            </p>

                            <Badge
                                bg="dark"
                                className="admin-role-badge"
                            >

                                <BsShieldCheck className="me-1" />

                                {adminRole.toUpperCase()}

                            </Badge>

                        </Col>


                        {/* STATUS */}

                        <Col
                            lg={3}
                            md={3}
                            sm={12}
                        >

                            <div className="account-status">

                                <div className="status-icon">

                                    <BsCheckCircleFill />

                                </div>

                                <div>

                                    <span>
                                        Account Status
                                    </span>

                                    <strong>
                                        Active
                                    </strong>

                                </div>

                            </div>

                        </Col>

                    </Row>

                </Card.Body>

            </Card>


            {/* =========================================
                INFORMATION CARDS
            ========================================= */}

            <Row className="g-4">


                {/* ACCOUNT INFORMATION */}

                <Col lg={7} md={12}>

                    <Card className="border-0 shadow-sm h-100">

                        <Card.Body className="p-4">

                            <div className="section-title">

                                <div className="section-icon">

                                    <BsPersonCircle />

                                </div>

                                <div>

                                    <h5 className="fw-bold mb-1">
                                        Account Information
                                    </h5>

                                    <p className="text-secondary mb-0">
                                        Your administrator account
                                        details.
                                    </p>

                                </div>

                            </div>


                            <div className="info-list mt-4">

                                {/* <div className="info-row">

                                    <div className="info-label">

                                        <BsPersonCircle />

                                        <span>
                                            Full Name
                                        </span>

                                    </div>

                                    <strong>
                                        {adminName}
                                    </strong>

                                </div> */}


                                <div className="info-row">

                                    <div className="info-label">

                                        <BsEnvelope />

                                        <span>
                                            Email Address
                                        </span>

                                    </div>

                                    <strong>
                                        {adminEmail}
                                    </strong>

                                </div>


                                <div className="info-row">

                                    <div className="info-label">

                                        <BsShieldCheck />

                                        <span>
                                            Account Role
                                        </span>

                                    </div>

                                    <Badge bg="dark">
                                        Administrator
                                    </Badge>

                                </div>


                                <div className="info-row">

                                    <div className="info-label">

                                        <BsCheckCircleFill />

                                        <span>
                                            Account Status
                                        </span>

                                    </div>

                                    <span className="active-status">

                                        <BsCheckCircleFill />

                                        Active

                                    </span>

                                </div>

                            </div>

                        </Card.Body>

                    </Card>

                </Col>


                {/* ADMIN RESPONSIBILITIES */}

                <Col lg={5} md={12}>

                    <Card className="border-0 shadow-sm h-100">

                        <Card.Body className="p-4">

                            <div className="section-title">

                                <div className="section-icon">

                                    <BsGearFill />

                                </div>

                                <div>

                                    <h5 className="fw-bold mb-1">
                                        Admin Privileges
                                    </h5>

                                    <p className="text-secondary mb-0">
                                        Platform management access.
                                    </p>

                                </div>

                            </div>


                            <div className="privilege-list mt-4">

                                <div className="privilege-item">

                                    <div className="privilege-icon">

                                        <BsPeopleFill />

                                    </div>

                                    <div>

                                        <strong>
                                            User Management
                                        </strong>

                                        <small>
                                            Manage students,
                                            mentors and clients.
                                        </small>

                                    </div>

                                </div>


                                <div className="privilege-item">

                                    <div className="privilege-icon">

                                        <BsBriefcaseFill />

                                    </div>

                                    <div>

                                        <strong>
                                            Project Management
                                        </strong>

                                        <small>
                                            Monitor and manage
                                            platform projects.
                                        </small>

                                    </div>

                                </div>


                                <div className="privilege-item">

                                    <div className="privilege-icon">

                                        <BsFolderFill />

                                    </div>

                                    <div>

                                        <strong>
                                            Applications
                                        </strong>

                                        <small>
                                            Review contact requests
                                            and applications.
                                        </small>

                                    </div>

                                </div>

                            </div>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>


            {/* =========================================
                ABOUT CAMPUS2INDUSTRY
            ========================================= */}

            <Card className="border-0 shadow-sm mt-4">

                <Card.Body className="p-4">

                    <div className="about-admin">

                        <div className="about-icon">

                            <BsShieldCheck />

                        </div>

                        <div>

                            <h5 className="fw-bold mb-2">
                                Campus2Industry Administrator
                            </h5>

                            <p className="text-secondary mb-0">

                                As an administrator, you have
                                centralized access to manage
                                users, projects and platform
                                activities. Your role helps keep
                                Campus2Industry organized,
                                secure and connected.

                            </p>

                        </div>

                    </div>

                </Card.Body>

            </Card>


        </Container>
    );
};

export default AdminProfile;