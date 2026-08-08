import React from "react";
import { Card, Button } from "react-bootstrap";
import {
    FaUserCircle,
    FaArrowRight,
    FaStar
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Client/Dashboard/WelcomeCard.css";

const WelcomeCard = () => {
    return (
        <Card className="welcome-card">

            <Card.Body>

                <div className="welcome-content">

                    {/* Profile */}
                    <div className="welcome-profile">

                        <div className="welcome-avatar-wrapper">
                            <FaUserCircle className="welcome-avatar" />
                        </div>

                        <div className="welcome-info">

                            <span className="welcome-label">
                                Welcome back, 
                            </span>

                            <h1>Demo User</h1>

                            <p className="welcome-subtitle">
                                Keep learning, keep building, and keep growing.
                            </p>

                        </div>

                    </div>


                    {/* Right Side */}
                    <div className="welcome-actions">

                        <div className="student-status">
                            <FaStar />
                            <span>Active Student</span>
                        </div>

                        <Button className="profile-btn">
                            View Profile
                            <FaArrowRight />
                        </Button>

                    </div>

                </div>

            </Card.Body>

        </Card>
    );
};

export default WelcomeCard;