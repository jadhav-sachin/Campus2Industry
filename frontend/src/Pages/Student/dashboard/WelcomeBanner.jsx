import { Card, Button } from "react-bootstrap";
import { BsArrowRight, BsStarFill } from "react-icons/bs";

import "../../../assets/css/pages/Student/dashboard/WelcomeBanner.css";

const WelcomeBanner = ({ student }) => {
    return (
        <Card className="welcome-banner">

            <Card.Body>

                <div className="welcome-banner-inner">

                    {/* LEFT SIDE */}
                    <div className="welcome-left">

                        <div className="student-avatar-wrapper">
                            <img
                                src={student.avatar}
                                alt={student.name}
                                className="student-avatar"
                            />
                        </div>

                        <div className="welcome-info">

                            <span className="welcome-text">
                                👋 Welcome Back
                            </span>

                            <h2 className="student-name">
                                {student.name}
                            </h2>

                            <p className="welcome-subtitle">
                                Ready to continue your learning journey today?
                            </p>

                        </div>

                    </div>


                    {/* RIGHT SIDE */}
                    <div className="welcome-right">

                        <div className="student-status">
                            <BsStarFill />
                            <span>Active Student</span>
                        </div>

                        <Button className="profile-btn">
                            View Profile
                            <BsArrowRight />
                        </Button>

                    </div>

                </div>

            </Card.Body>

        </Card>
    );
};

export default WelcomeBanner;