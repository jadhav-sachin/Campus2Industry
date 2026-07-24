import React from "react";
import { Card, Row, Col, Image, Button, Badge } from "react-bootstrap";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/ProfileBanner.css";

const ProfileBanner = () => {
  return (
    <Card className="profile-banner">

      <Row className="align-items-center">

        {/* Profile Image */}

        <Col md={3} className="text-center">

          <Image
            src="img"
            roundedCircle
            className="profile-img"
          />

        </Col>

        {/* Profile Details */}

        <Col md={6}>

          <h2>Ajay Kedia</h2>

          <p className="designation">
            Computer Engineering Student
          </p>

          <p>
            <FaMapMarkerAlt /> Maharashtra, India
          </p>

          <p>
            <FaEnvelope /> ajay@gmail.com
          </p>

          <p>
            <FaPhone /> +91 9876543210
          </p>

          <div className="mt-3">

            <Badge bg="light" text="dark" className="skill-badge">
              React
            </Badge>

            <Badge bg="light" text="dark" className="skill-badge">
              Javascript
            </Badge>

            <Badge bg="light" text="dark" className="skill-badge">
              MongoDB
            </Badge>

            <Badge bg="light" text="dark" className="skill-badge">
              Bootstrap
            </Badge>

          </div>

        </Col>

        {/* Button */}

        <Col md={3} className="text-center">

          <Button variant="light">
            Edit Profile
          </Button>

        </Col>

      </Row>

    </Card>
  );
};

export default ProfileBanner;