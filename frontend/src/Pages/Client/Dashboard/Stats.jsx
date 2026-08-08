import React from "react";
import { Card, Col } from "react-bootstrap";
import {
    FaProjectDiagram,
    FaSpinner,
    FaCheckCircle,
    FaCertificate
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Client/Dashboard/Stats.css";

const Stats = () => {
    return (
        <>
            {/* Total Projects */}
            <Col xl={3} md={6}>
                <Card className="stats-card project-card">
                    <Card.Body>

                        <div className="stats-top">
                            <div className="stats-icon project">
                                <FaProjectDiagram />
                            </div>

                            <span className="stats-label">
                                Total
                            </span>
                        </div>

                        <h2>24</h2>
                        <p>Total Projects</p>

                        <span className="stats-bottom">
                            +4 this month
                        </span>

                    </Card.Body>
                </Card>
            </Col>


            {/* Ongoing */}
            <Col xl={3} md={6}>
                <Card className="stats-card ongoing-card">
                    <Card.Body>

                        <div className="stats-top">
                            <div className="stats-icon ongoing">
                                <FaSpinner />
                            </div>

                            <span className="stats-label">
                                Active
                            </span>
                        </div>

                        <h2>08</h2>
                        <p>Ongoing Projects</p>

                        <span className="stats-bottom">
                            Currently working
                        </span>

                    </Card.Body>
                </Card>
            </Col>


            {/* Completed */}
            <Col xl={3} md={6}>
                <Card className="stats-card completed-card">
                    <Card.Body>

                        <div className="stats-top">
                            <div className="stats-icon completed">
                                <FaCheckCircle />
                            </div>

                            <span className="stats-label">
                                Done
                            </span>
                        </div>

                        <h2>16</h2>
                        <p>Completed</p>

                        <span className="stats-bottom">
                            Great progress
                        </span>

                    </Card.Body>
                </Card>
            </Col>


            {/* Certificates */}
            <Col xl={3} md={6}>
                <Card className="stats-card certificate-card">
                    <Card.Body>

                        <div className="stats-top">
                            <div className="stats-icon certificate">
                                <FaCertificate />
                            </div>

                            <span className="stats-label">
                                Earned
                            </span>
                        </div>

                        <h2>12</h2>
                        <p>Certificates</p>

                        <span className="stats-bottom">
                            +2 this month
                        </span>

                    </Card.Body>
                </Card>
            </Col>
        </>
    );
};

export default Stats;