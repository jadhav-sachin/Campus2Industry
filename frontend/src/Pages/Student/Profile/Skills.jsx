import React from "react";
import { Card, Row, Col, ProgressBar } from "react-bootstrap";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { SiMongodb } from "react-icons/si";

import "../../../assets/CSS/Pages/Student/Profile/Skills.css";

const skills = [
  {
    icon: <FaHtml5 />,
    name: "HTML",
    level: 90,
    color: "#E34F26",
  },
  {
    icon: <FaCss3Alt />,
    name: "CSS",
    level: 85,
    color: "#1572B6",
  },
  {
    icon: <FaJs />,
    name: "JavaScript",
    level: 80,
    color: "#F7DF1E",
  },
  {
    icon: <FaReact />,
    name: "React",
    level: 75,
    color: "#61DAFB",
  },
  {
    icon: <FaNodeJs />,
    name: "Node.js",
    level: 70,
    color: "#3C873A",
  },
  {
    icon: <SiMongodb />,
    name: "MongoDB",
    level: 65,
    color: "#47A248",
  },
];

const Skills = () => {
  return (
    <Card className="skills-card">

      <Card.Body>

        <h4 className="mb-4">
          Technical Skills
        </h4>

        <Row className="g-4">

          {skills.map((skill, index) => (

            <Col lg={6} key={index}>

              <div className="skill-item">

                <div
                  className="skill-icon"
                  style={{ color: skill.color }}
                >
                  {skill.icon}
                </div>

                <div className="skill-content">

                  <div className="skill-header">

                    <h6>{skill.name}</h6>

                    <span>{skill.level}%</span>

                  </div>

                  <ProgressBar
                    now={skill.level}
                    className="skill-progress"
                  />

                </div>

              </div>

            </Col>

          ))}

        </Row>

      </Card.Body>

    </Card>
  );
};

export default Skills;