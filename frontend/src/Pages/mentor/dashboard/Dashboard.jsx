import React from "react";
import {
    Container,
    Row,
    Col,
    Card,
    Button
} from "react-bootstrap";

import {
    BsPeople,
    BsPerson,
    BsCalendarCheck,
    BsChatDots,
    BsCheckCircle,
    BsClock,
    BsArrowRight
} from "react-icons/bs";

import "../../../assets/css/pages/mentor/MentorDashboard.css";

const MentorDashboard = () => {

    return (
        <div className="dashboard-page-container">

            <Container fluid className="p-4">

                {/* ================= WELCOME BANNER ================= */}

                <Card className="welcome-banner-card border-0 shadow-sm mb-4">
                    <Card.Body className="p-4">

                        <div className="d-flex align-items-center">

                            <div className="avatar-circle-lg me-3">
                                <BsPerson size={35} />
                            </div>

                            <div>
                                <span className="text-muted">
                                    Welcome back,
                                </span>

                                <h3 className="fw-bold mb-1">
                                    Demo Mentor
                                </h3>

                                <p className="text-muted mb-0">
                                    Mentor • Full Stack Development
                                </p>
                            </div>

                        </div>

                    </Card.Body>
                </Card>


                {/* ================= STATISTICS ================= */}

                <Row className="g-3 mb-4">

                    {/* Total Mentees */}
                    <Col xs={12} sm={6} lg={3}>
                        <Card className="stat-card border-0 shadow-sm h-100">
                            <Card.Body>

                                <div className="stat-icon icon-purple">
                                    <BsPeople />
                                </div>

                                <h3 className="fw-bold mb-1">
                                    25
                                </h3>

                                <p className="text-muted mb-0">
                                    Total Mentees
                                </p>

                            </Card.Body>
                        </Card>
                    </Col>


                    {/* Active Mentees */}
                    <Col xs={12} sm={6} lg={3}>
                        <Card className="stat-card border-0 shadow-sm h-100">
                            <Card.Body>

                                <div className="stat-icon icon-blue">
                                    <BsPerson />
                                </div>

                                <h3 className="fw-bold mb-1">
                                    18
                                </h3>

                                <p className="text-muted mb-0">
                                    Active Mentees
                                </p>

                            </Card.Body>
                        </Card>
                    </Col>


                    {/* Upcoming Sessions */}
                    <Col xs={12} sm={6} lg={3}>
                        <Card className="stat-card border-0 shadow-sm h-100">
                            <Card.Body>

                                <div className="stat-icon icon-green">
                                    <BsCalendarCheck />
                                </div>

                                <h3 className="fw-bold mb-1">
                                    6
                                </h3>

                                <p className="text-muted mb-0">
                                    Upcoming Sessions
                                </p>

                            </Card.Body>
                        </Card>
                    </Col>


                    {/* Pending Requests */}
                    <Col xs={12} sm={6} lg={3}>
                        <Card className="stat-card border-0 shadow-sm h-100">
                            <Card.Body>

                                <div className="stat-icon icon-yellow">
                                    <BsChatDots />
                                </div>

                                <h3 className="fw-bold mb-1">
                                    4
                                </h3>

                                <p className="text-muted mb-0">
                                    Pending Requests
                                </p>

                            </Card.Body>
                        </Card>
                    </Col>

                </Row>


                {/* ================= MAIN CONTENT ================= */}

                <Row className="g-4">

                    {/* ================= UPCOMING SESSIONS ================= */}

                    <Col lg={7}>

                        <Card className="border-0 shadow-sm">

                            <Card.Body>

                                <div className="d-flex justify-content-between align-items-center mb-3">

                                    <h5 className="fw-bold mb-0">
                                        Upcoming Sessions
                                    </h5>

                                    <Button
                                        variant="link"
                                        className="text-decoration-none"
                                    >
                                        View All
                                    </Button>

                                </div>


                                {/* Session 1 */}

                                <div className="session-item">

                                    <div className="session-icon">
                                        <BsCalendarCheck />
                                    </div>

                                    <div className="flex-grow-1">

                                        <h6 className="fw-bold mb-1">
                                            React Project Guidance
                                        </h6>

                                        <p className="text-muted small mb-1">
                                            With Rahul Sharma
                                        </p>

                                        <span className="text-muted small">
                                            Today • 11:00 AM
                                        </span>

                                    </div>

                                    <Button
                                        variant="outline-primary"
                                        size="sm"
                                    >
                                        Join
                                    </Button>

                                </div>


                                {/* Session 2 */}

                                <div className="session-item">

                                    <div className="session-icon">
                                        <BsCalendarCheck />
                                    </div>

                                    <div className="flex-grow-1">

                                        <h6 className="fw-bold mb-1">
                                            Career Guidance
                                        </h6>

                                        <p className="text-muted small mb-1">
                                            With Priya Singh
                                        </p>

                                        <span className="text-muted small">
                                            Tomorrow • 2:00 PM
                                        </span>

                                    </div>

                                    <Button
                                        variant="outline-primary"
                                        size="sm"
                                    >
                                        View
                                    </Button>

                                </div>


                                {/* Session 3 */}

                                <div className="session-item">

                                    <div className="session-icon">
                                        <BsCalendarCheck />
                                    </div>

                                    <div className="flex-grow-1">

                                        <h6 className="fw-bold mb-1">
                                            DSA Discussion
                                        </h6>

                                        <p className="text-muted small mb-1">
                                            With Siddharth Rane
                                        </p>

                                        <span className="text-muted small">
                                            Friday • 4:30 PM
                                        </span>

                                    </div>

                                    <Button
                                        variant="outline-primary"
                                        size="sm"
                                    >
                                        View
                                    </Button>

                                </div>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* ================= PENDING REQUESTS ================= */}

                    <Col lg={5}>

                        <Card className="border-0 shadow-sm">

                            <Card.Body>

                                <div className="d-flex justify-content-between align-items-center mb-3">

                                    <h5 className="fw-bold mb-0">
                                        Mentorship Requests
                                    </h5>

                                    <span className="badge bg-primary">
                                        4 New
                                    </span>

                                </div>


                                {/* Request 1 */}

                                <div className="request-item">

                                    <div className="request-avatar">
                                        NS
                                    </div>

                                    <div className="flex-grow-1">

                                        <h6 className="fw-bold mb-1">
                                            Neha Sharma
                                        </h6>

                                        <p className="text-muted small mb-2">
                                            Wants guidance in MERN Stack
                                        </p>

                                        <div>

                                            <Button
                                                variant="success"
                                                size="sm"
                                                className="me-2"
                                            >
                                                Accept
                                            </Button>

                                            <Button
                                                variant="outline-secondary"
                                                size="sm"
                                            >
                                                View
                                            </Button>

                                        </div>

                                    </div>

                                </div>


                                {/* Request 2 */}

                                <div className="request-item">

                                    <div className="request-avatar">
                                        AR
                                    </div>

                                    <div className="flex-grow-1">

                                        <h6 className="fw-bold mb-1">
                                            Aditya Rane
                                        </h6>

                                        <p className="text-muted small mb-2">
                                            Wants help with Python
                                        </p>

                                        <div>

                                            <Button
                                                variant="success"
                                                size="sm"
                                                className="me-2"
                                            >
                                                Accept
                                            </Button>

                                            <Button
                                                variant="outline-secondary"
                                                size="sm"
                                            >
                                                View
                                            </Button>

                                        </div>

                                    </div>

                                </div>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* ================= MENTEE PROGRESS ================= */}

                    <Col lg={7}>

                        <Card className="border-0 shadow-sm">

                            <Card.Body>

                                <div className="d-flex justify-content-between align-items-center mb-3">

                                    <h5 className="fw-bold mb-0">
                                        Mentee Progress
                                    </h5>

                                    <Button
                                        variant="link"
                                        className="text-decoration-none"
                                    >
                                        View All
                                    </Button>

                                </div>


                                {/* Student 1 */}

                                <div className="progress-item">

                                    <div className="d-flex justify-content-between">

                                        <strong>
                                            Rahul Sharma
                                        </strong>

                                        <span>
                                            80%
                                        </span>

                                    </div>

                                    <div className="progress mt-2">

                                        <div
                                            className="progress-bar bg-success"
                                            style={{ width: "80%" }}
                                        ></div>

                                    </div>

                                </div>


                                {/* Student 2 */}

                                <div className="progress-item">

                                    <div className="d-flex justify-content-between">

                                        <strong>
                                            Priya Singh
                                        </strong>

                                        <span>
                                            65%
                                        </span>

                                    </div>

                                    <div className="progress mt-2">

                                        <div
                                            className="progress-bar bg-primary"
                                            style={{ width: "65%" }}
                                        ></div>

                                    </div>

                                </div>


                                {/* Student 3 */}

                                <div className="progress-item">

                                    <div className="d-flex justify-content-between">

                                        <strong>
                                            Siddharth Rane
                                        </strong>

                                        <span>
                                            45%
                                        </span>

                                    </div>

                                    <div className="progress mt-2">

                                        <div
                                            className="progress-bar bg-warning"
                                            style={{ width: "45%" }}
                                        ></div>

                                    </div>

                                </div>

                            </Card.Body>

                        </Card>

                    </Col>


                    {/* ================= RECENT ACTIVITIES ================= */}

                    <Col lg={5}>

                        <Card className="border-0 shadow-sm">

                            <Card.Body>

                                <h5 className="fw-bold mb-3">
                                    Recent Activities
                                </h5>


                                <div className="activity-item">

                                    <div className="activity-icon">
                                        <BsCheckCircle />
                                    </div>

                                    <div>
                                        <strong>
                                            Session completed
                                        </strong>

                                        <p className="text-muted small mb-0">
                                            React guidance with Rahul
                                        </p>

                                        <small className="text-muted">
                                            20 min ago
                                        </small>
                                    </div>

                                </div>


                                <div className="activity-item">

                                    <div className="activity-icon">
                                        <BsPeople />
                                    </div>

                                    <div>
                                        <strong>
                                            New mentee added
                                        </strong>

                                        <p className="text-muted small mb-0">
                                            Priya Singh joined your mentorship
                                        </p>

                                        <small className="text-muted">
                                            2 hours ago
                                        </small>
                                    </div>

                                </div>


                                <div className="activity-item">

                                    <div className="activity-icon">
                                        <BsChatDots />
                                    </div>

                                    <div>
                                        <strong>
                                            New request received
                                        </strong>

                                        <p className="text-muted small mb-0">
                                            Aditya requested mentorship
                                        </p>

                                        <small className="text-muted">
                                            4 hours ago
                                        </small>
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

export default MentorDashboard;