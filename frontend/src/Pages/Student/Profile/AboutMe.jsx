import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import {
  FaBirthdayCake,
  FaUser,
  FaGlobe,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUniversity,
  FaBook,
  FaCalendarAlt,
  FaChartLine,
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/AboutMe.css";

const AboutMe = () => {
  return (
    <Row className="g-4 mb-4 align-items-stretch">

      {/* About Me */}

      <Col lg={8} className="d-flex">
        <Card className="about-card flex-fill">
          <Card.Body>

            <h2 className="section-title">About Me</h2>

            <p className="about-text">
              Passionate Computer Engineering student with an interest in
              Web Development and MERN Stack. I enjoy building responsive
              websites and learning new technologies.
            </p>

            <hr />

            <Row className="mt-4">

              <Col md={6}>
                <div className="info-box">
                  <FaBirthdayCake className="info-icon" />
                  <div>
                    <h6>Date of Birth</h6>
                    <p>12 Aug 2005</p>
                  </div>
                </div>

                <div className="info-box">
                  <FaUser className="info-icon" />
                  <div>
                    <h6>Gender</h6>
                    <p>Female</p>
                  </div>
                </div>

                <div className="info-box">
                  <FaGlobe className="info-icon" />
                  <div>
                    <h6>Language</h6>
                    <p>English, Hindi, Marathi</p>
                  </div>
                </div>
              </Col>

              <Col md={6}>
                <div className="info-box">
                  <FaEnvelope className="info-icon" />
                  <div>
                    <h6>Email</h6>
                    <p>example@gmail.com</p>
                  </div>
                </div>

                <div className="info-box">
                  <FaPhone className="info-icon" />
                  <div>
                    <h6>Phone</h6>
                    <p>+91 9876543210</p>
                  </div>
                </div>

                <div className="info-box">
                  <FaMapMarkerAlt className="info-icon" />
                  <div>
                    <h6>Location</h6>
                    <p>Maharashtra</p>
                  </div>
                </div>
              </Col>

            </Row>

          </Card.Body>
        </Card>
      </Col>

      {/* Personal Details */}

      <Col lg={4} className="d-flex">
        <Card className="personal-card flex-fill">
          <Card.Body>

            <h2 className="section-title">Personal Details</h2>

            <div className="detail-box">
              <FaUniversity className="detail-icon" />
              <div>
                <h6>College</h6>
                <p>Government Polytechnic Khamgaon</p>
              </div>
            </div>

            <div className="detail-box">
              <FaBook className="detail-icon" />
              <div>
                <h6>Branch</h6>
                <p>Computer Engineering</p>
              </div>
            </div>

            <div className="detail-box">
              <FaCalendarAlt className="detail-icon" />
              <div>
                <h6>Year</h6>
                <p>Third Year</p>
              </div>
            </div>

            <div className="detail-box">
              <FaChartLine className="detail-icon" />
              <div>
                <h6>CGPA</h6>
                <p>8.7</p>
              </div>
            </div>

          </Card.Body>
        </Card>
      </Col>

    </Row>
  );
};

export default AboutMe;