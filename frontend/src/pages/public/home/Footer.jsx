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
import logo from "../../../assets/Images/CommonImages/FinalLogo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <Container fluid>

        <Row className="pb-3">

          {/* Logo & Description Column */}
          <Col lg={4} md={6} className="mb-4 d-flex flex-column align-items-center text-md-start">
            
            {/* Logo positioned at the upper center */}
            <div className="footer-logo mb-3"> 
              <img src={logo} alt="logo" className="footer-logo-img" />
            </div>  

            {/* Text aligned to the left below the centered logo */}
            <p className="footer-text mt-2 text-start w-100">
              <ul>
              Bridging the gap between College and Industry.
              <br /><br />
              Empowering students, connecting opportunities, and building futures.
              </ul>
            </p>
           

          </Col>

          {/* Platform */}
          <Col lg={2} md={6} className="mb-4">
            <h5>Platform</h5>
            <ul>
              <li><a href="#Home">Home</a></li>
              <li><a href="#About">About Us</a></li>
              <li><a href="#Features">Features</a></li>
              <li><a href="#HowItWorks">How It Works</a></li>
              <li><a href="#ContactUs">Contact Us</a></li>
            </ul>
          </Col>

          {/* Resources */}
          <Col lg={2} md={6} className="mb-4">
            <h5>Resources</h5>
            <ul>
              <li>Blog</li>
              <li>FAQ</li>
              <li>Career Tips</li>
              <li>Mentor Guide</li>
            </ul>
          </Col>

          {/* Users */}
          <Col lg={2} md={6} className="mb-4">
            <h5>For Users</h5>
            <ul>
              <li>Students</li>
              <li>Mentors</li>
              <li>Companies</li>
              <li>Colleges</li>
            </ul>
          </Col>

          {/* Company */}
          <Col lg={2} md={6} className="mb-4">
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

        <Row className="align-items-center py-2">
          <Col md={6}>
            <div className="copyright">
              © 2026 Campus2Industry
            </div>
          </Col>
        </Row>

      </Container>
    </footer>
  );
};

export default Footer;