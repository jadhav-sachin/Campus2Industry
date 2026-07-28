import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import { FaUserCircle, FaGraduationCap, FaUniversity, FaMapMarkerAlt } from "react-icons/fa";
import "../../../assets/CSS/Pages/Client/Dashboard/WelcomeCard.css";

const WelcomeCard = () => {
  return (
    <Card className="welcome-card border-0">

        <Row className="align-items-center">

          <Col lg={2} md={3} className="text-center">
            <FaUserCircle className="welcome-avatar" />
          </Col>

          <Col lg={10} md={9}>

            <p className="welcome-text mb-1">
              Welcome back,
            </p>

            <h2 className="user-name">
              Demo User
            </h2>

            <div className="user-details">

              <div>
                <FaGraduationCap className="detail-icon" />
                B.Tech CSE
              </div>

              <div>
                <FaUniversity className="detail-icon" />
                GLA University
              </div>

              <div>
                <FaMapMarkerAlt className="detail-icon" />
                Mathura, UP
              </div>

            </div>

          </Col>

        </Row>

    </Card>
  );
};

export default WelcomeCard;