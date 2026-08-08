import { Row, Col, Card, Button } from "react-bootstrap";
import { BsArrowRight } from "react-icons/bs";

import "../../../assets/css/pages/Student/dashboard/WelcomeBanner.css";

const WelcomeBanner = ({ student }) => {
    return (
        <Card className="welcome-banner border-0">
            <Card.Body>
                <Row className="align-items-center">

                    {/* Avatar */}
                    <Col xs={12} md="auto" className="text-center">
                        <img
                            src={student.avatar}
                            alt={student.name}
                            className="student-avatar"
                        />
                    </Col>

                    {/* Welcome Text */}
                    <Col className="welcome-content">

                        <span className="welcome-text">
                            👋 Welcome Back
                        </span>

                        <h2 className="student-name">
                            {student.name}
                        </h2>

                        <p className="welcome-subtitle">
                            Ready to continue your learning journey today?
                        </p>

                    </Col>

                    {/* Button */}
                    <Col
                        xs={12}
                        lg="auto"
                        className="text-center mt-3 mt-lg-0"
                    >
                        <Button className="profile-btn">
                            View Profile
                            <BsArrowRight className="ms-2" />
                        </Button>
                    </Col>

                </Row>
            </Card.Body>
        </Card>
    );
};

export default WelcomeBanner;