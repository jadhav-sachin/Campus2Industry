import React from "react";
import { Card, Row, Col, Badge, Button } from "react-bootstrap";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/FeaturedProjects.css";

const projects = [
  {
    id: 1,
    title: "Campus2Industry",
    tech: "MERN Stack",
    status: "Completed",
    description:
      "A platform connecting students, mentors and companies for projects and internships.",
  },
  {
    id: 2,
    title: "Student Attendance",
    tech: "React + Firebase",
    status: "In Progress",
    description:
      "Attendance management system with authentication and dashboard.",
  },
  {
    id: 3,
    title: "Portfolio Website",
    tech: "React",
    status: "Completed",
    description:
      "Personal portfolio showcasing projects, skills and achievements.",
  },
];

const FeaturedProjects = () => {
  return (
    <div className="featured-projects">

      <div className="section-title mb-4">
        <h4>Featured Projects</h4>
      </div>

      <Row className="g-4">
        {projects.map((project) => (
          <Col lg={4} md={6} key={project.id}>

            <Card className="project-card h-100">

              <Card.Body>

                <div className="project-top">

                  <h5>{project.title}</h5>

                  <Badge
                    bg={
                      project.status === "Completed"
                        ? "success"
                        : "warning"
                    }
                  >
                    {project.status}
                  </Badge>

                </div>

                <span className="tech-badge">
                  {project.tech}
                </span>

                <p className="project-desc">
                  {project.description}
                </p>

                <div className="project-buttons">

                  <Button variant="outline-primary" size="sm">
                    <FaGithub className="me-2" />
                    Code
                  </Button>

                  <Button variant="primary" size="sm">
                    <FaExternalLinkAlt className="me-2" />
                    Demo
                  </Button>

                </div>

              </Card.Body>

            </Card>

          </Col>
        ))}
      </Row>

    </div>
  );
};

export default FeaturedProjects;