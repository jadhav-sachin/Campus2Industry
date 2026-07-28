import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaHeadset,
} from "react-icons/fa";
import "../../../assets/CSS/Public/Home/Footer.css";
import logo from "../../../assets/Images/Logo.png";

const Footer = () => {
  return (
    <footer className="footer">

      <Container>

        <Row className="pb-5">

          {/* Logo */}

          <Col lg={4} md={6}>

            <img src={logo} alt="logo" className="footer-logo" />

            <p className="footer-text mt-4">
              Bridging the gap between College and industry.
            </p>

            <p className="footer-text">
              Empowering students, connecting opportunities,
              and building futures.
            </p>

            <div className="social-icons mt-4">

              <span><FaLinkedinIn /></span>

              <span><FaTwitter /></span>

              <span><FaInstagram /></span>

              <span><FaEnvelope /></span>

            </div>

          </Col>

          {/* Platform */}

          <Col lg={2} md={6}>

            <h5>Platform</h5>

            <ul>

              <li>Home</li>

              <li>About Us</li>

              <li>Features</li>

              <li>How It Works</li>

              <li>Contact Us</li>

            </ul>

          </Col>

          {/* Resources */}

          <Col lg={2} md={6}>

            <h5>Resources</h5>

            <ul>

              <li>Blog</li>

              <li>FAQ</li>

              <li>Career Tips</li>

              <li>Mentor Guide</li>

            </ul>

          </Col>

          {/* Users */}

          <Col lg={2} md={6}>

            <h5>For Users</h5>

            <ul>

              <li>Students</li>

              <li>Mentors</li>

              <li>Companies</li>

              <li>Colleges</li>

            </ul>

          </Col>

          {/* Company */}

          <Col lg={2} md={6}>

            <h5>Company</h5>

            <ul>

              <li>About Us</li>

              <li>Privacy Policy</li>

              <li>Terms of Service</li>

              <li>Careers</li>

            </ul>

          </Col>

        </Row>

        <hr className="footer-line" />

        <Row className="align-items-center py-3">

          <Col md={6}>

            <div className="copyright">

              © 2025 Campus2Industry

            </div>

          </Col>

          <Col md={6} className="text-md-end mt-3 mt-md-0">

            <button className="support-btn">

              <FaHeadset /> Support

            </button>

          </Col>

        </Row>

      </Container>

    </footer>
  );
};

export default Footer;