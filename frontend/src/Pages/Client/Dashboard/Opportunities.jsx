import React from "react";
import { Card, Button, Col } from "react-bootstrap";
import {
    FaMapMarkerAlt,
    FaClock,
    FaArrowRight
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Client/Dashboard/Opportunities.css";

const Opportunities = () => {
    return (
        <>
            <Col xl={3} md={6}>

                <Card className="opportunity-card">

                    <Card.Body>

                        <span className="opportunity-tag frontend-tag">
                            Full Time
                        </span>

                        <h5>Frontend Developer</h5>

                        <p className="company-name">
                            ABC Technologies
                        </p>

                        <div className="opportunity-details">

                            <span>
                                <FaMapMarkerAlt />
                                Pune
                            </span>

                            <span>
                                <FaClock />
                                0-2 Years
                            </span>

                        </div>

                        <Button className="apply-btn">
                            Apply Now
                            <FaArrowRight />
                        </Button>

                    </Card.Body>

                </Card>

            </Col>


            <Col xl={3} md={6}>

                <Card className="opportunity-card">

                    <Card.Body>

                        <span className="opportunity-tag design-tag">
                            Internship
                        </span>

                        <h5>UI/UX Designer</h5>

                        <p className="company-name">
                            Creative Solutions
                        </p>

                        <div className="opportunity-details">

                            <span>
                                <FaMapMarkerAlt />
                                Mumbai
                            </span>

                            <span>
                                <FaClock />
                                6 Months
                            </span>

                        </div>

                        <Button className="apply-btn">
                            Apply Now
                            <FaArrowRight />
                        </Button>

                    </Card.Body>

                </Card>

            </Col>


            <Col xl={3} md={6}>

                <Card className="opportunity-card">

                    <Card.Body>

                        <span className="opportunity-tag backend-tag">
                            Full Time
                        </span>

                        <h5>Backend Developer</h5>

                        <p className="company-name">
                            TechNova
                        </p>

                        <div className="opportunity-details">

                            <span>
                                <FaMapMarkerAlt />
                                Bengaluru
                            </span>

                            <span>
                                <FaClock />
                                0-1 Years
                            </span>

                        </div>

                        <Button className="apply-btn">
                            Apply Now
                            <FaArrowRight />
                        </Button>

                    </Card.Body>

                </Card>

            </Col>


            <Col xl={3} md={6}>

                <Card className="opportunity-card">

                    <Card.Body>

                        <span className="opportunity-tag mobile-tag">
                            Internship
                        </span>

                        <h5>React Developer</h5>

                        <p className="company-name">
                            CodeCraft Labs
                        </p>

                        <div className="opportunity-details">

                            <span>
                                <FaMapMarkerAlt />
                                Hyderabad
                            </span>

                            <span>
                                <FaClock />
                                3 Months
                            </span>

                        </div>

                        <Button className="apply-btn">
                            Apply Now
                            <FaArrowRight />
                        </Button>

                    </Card.Body>

                </Card>

            </Col>
        </>
    );
};

export default Opportunities;