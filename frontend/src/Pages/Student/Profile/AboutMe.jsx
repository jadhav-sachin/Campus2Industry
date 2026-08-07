import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLanguage,
  FaGraduationCap,
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/AboutMe.css";

const AboutMe = () => {
  return (
    <Card className="about-card">

      <Card.Body>

        <div className="section-heading">
          <h4>About Me</h4>
        </div>

        <p className="about-description">
          Passionate Computer Engineering student with a strong interest in
          Full Stack Web Development and modern technologies. I enjoy building
          responsive web applications, solving real-world problems and
          continuously improving my technical skills.
        </p>

        <Row className="g-4 mt-2">

          <Col md={6}>
            <div className="info-item">
              <FaUser className="info-icon" />
              <div>
                <small>Full Name</small>
                <h6>Vaishnavi Lahudkar</h6>
              </div>
            </div>
          </Col>

          <Col md={6}>
            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <div>
                <small>Email</small>
                <h6>example@gmail.com</h6>
              </div>
            </div>
          </Col>

          <Col md={6}>
            <div className="info-item">
              <FaPhone className="info-icon" />
              <div>
                <small>Phone</small>
                <h6>+91 9876543210</h6>
              </div>
            </div>
          </Col>

          <Col md={6}>
            <div className="info-item">
              <FaMapMarkerAlt className="info-icon" />
              <div>
                <small>Location</small>
                <h6>Maharashtra</h6>
              </div>
            </div>
          </Col>

          <Col md={6}>
            <div className="info-item">
              <FaLanguage className="info-icon" />
              <div>
                <small>Languages</small>
                <h6>English, Hindi, Marathi</h6>
              </div>
            </div>
          </Col>

          <Col md={6}>
            <div className="info-item">
              <FaGraduationCap className="info-icon" />
              <div>
                <small>Branch</small>
                <h6>Computer Engineering</h6>
              </div>
            </div>
          </Col>

        </Row>

      </Card.Body>

    </Card>
  );
};

export default AboutMe;