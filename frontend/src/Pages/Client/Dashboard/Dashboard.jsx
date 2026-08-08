import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

import "../../../assets/CSS/Pages/Client/Dashboard/Dashboard.css";

import Footer from "../../public/Footer"
import WelcomeCard from "./WelcomeCard";
import Stats from "./Stats";
import UpcomingDeadlines from "./UpcomingDeadlines";
import Opportunities from "./Opportunities";

const Dashboard = () => {
    return (
        <div className="dashboard-content">
            <Container fluid className="dashboard-container">

                {/* ================= WELCOME BANNER ================= */}
                <section className="dashboard-section">
                    <WelcomeCard />
                </section>


                {/* ================= STATS ================= */}
                <section className="dashboard-section">
                    <div className="section-heading">
                        <div>
                            <h4>Dashboard Overview</h4>
                            <p>Track your projects and achievements</p>
                        </div>
                    </div>

                    <Row className="g-4">
                        <Stats />
                    </Row>
                </section>


                {/* ================= DEADLINES ================= */}
                <section className="dashboard-section">
                    <Row className="g-4">

                        <Col lg={7}>
                            <UpcomingDeadlines />
                        </Col>

                        <Col lg={5}>
                            <Card className="quick-card">
                                <Card.Body>

                                    <div className="section-title">
                                        <div>
                                            <h5>Quick Overview</h5>
                                            <p>Your current progress</p>
                                        </div>
                                    </div>

                                    <div className="progress-item">
                                        <div className="progress-info">
                                            <span>Project Completion</span>
                                            <strong>75%</strong>
                                        </div>

                                        <div className="custom-progress">
                                            <div
                                                className="progress-fill"
                                                style={{ width: "75%" }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="progress-item">
                                        <div className="progress-info">
                                            <span>Profile Completion</span>
                                            <strong>90%</strong>
                                        </div>

                                        <div className="custom-progress">
                                            <div
                                                className="progress-fill profile-progress"
                                                style={{ width: "90%" }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="quick-stats">

                                        <div className="quick-stat-box">
                                            <span>Applications</span>
                                            <h3>18</h3>
                                        </div>

                                        <div className="quick-stat-box">
                                            <span>Shortlisted</span>
                                            <h3>06</h3>
                                        </div>

                                    </div>

                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>
                </section>


                {/* ================= OPPORTUNITIES ================= */}
                <section className="dashboard-section">

                    <div className="section-heading">
                        <div>
                            <h4>Recommended Opportunities</h4>
                            <p>Opportunities that match your profile</p>
                        </div>

                        <button className="view-all-btn">
                            View All
                        </button>
                    </div>

                    <Row className="g-4">
                        <Opportunities />
                    </Row>

                </section>

            </Container>
            <Footer/>
        </div>
    );
};

export default Dashboard;