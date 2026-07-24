import React from "react";
import { Row, Col, Card } from "react-bootstrap";

import html from "../../../assets/Images/Student/Profile/HtmlIcon.png";
import css from "../../../assets/Images/Student/Profile/css.jpg";
import javascript from "../../../assets/Images/Student/Profile/JS.png";
import react from "../../../assets/Images/Student/Profile/React.png";
import nodejs from "../../../assets/Images/Student/Profile/nodejs.png";
import mongodb from "../../../assets/Images/Student/Profile/mongodb.png";

import "../../../assets/CSS/Pages/Student/Profile/Skills.css";

const Skills = () => {
  return (
    <Card className="skills-card">
      <Card.Body>

        <h4 className="mb-4">Skills</h4>

        <Row>

          <Col md={2} className="mb-3">
            <div className="skill-box">
              <img src={html} alt="HTML" className="skill-logo" />
              <h6>HTML</h6>
            </div>
          </Col>

          <Col md={2} className="mb-3">
            <div className="skill-box">
              <img src={css} alt="CSS" className="skill-logo" />
              <h6>CSS</h6>
            </div>
          </Col>

          <Col md={2} className="mb-3">
            <div className="skill-box">
              <img src={javascript} alt="JavaScript" className="skill-logo" />
              <h6>JavaScript</h6>
            </div>
          </Col>

          <Col md={2} className="mb-3">
            <div className="skill-box">
              <img src={react} alt="React" className="skill-logo" />
              <h6>React</h6>
            </div>
          </Col>

          <Col md={2} className="mb-3">
            <div className="skill-box">
              <img src={nodejs} alt="Node.js" className="skill-logo" />
              <h6>Node.js</h6>
            </div>
          </Col>

          <Col md={2} className="mb-3">
            <div className="skill-box">
              <img src={mongodb} alt="MongoDB" className="skill-logo" />
              <h6>MongoDB</h6>
            </div>
          </Col>

        </Row>

      </Card.Body>
    </Card>
  );
};

export default Skills;