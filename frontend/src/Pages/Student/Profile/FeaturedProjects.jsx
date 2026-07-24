import React from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import "../../../assets/CSS/Pages/Student/Profile/FeaturedProjects.css";

const FeaturedProjects = () => {
  return (
    <div className="mb-4">

      <div className="section-header">
        <h4>Featured Projects</h4>
      </div>

      <Row>

        <Col md={4}>
          <Card className="project-card">
            <Card.Body>
              <h5>Campus2Industry</h5>
              <p>MERN Stack Project</p>
              <Button variant="primary" size="sm">
                View Project
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="project-card">
            <Card.Body>
              <h5>AI Resume Analyzer</h5>
              <p>React Project</p>
              <Button variant="primary" size="sm">
                View Project
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="project-card">
            <Card.Body>
              <h5>Task Manager</h5>
              <p>Node.js Project</p>
              <Button variant="primary" size="sm">
                View Project
              </Button>
            </Card.Body>
          </Card>
        </Col>

      </Row>

    </div>
  );
};

export default FeaturedProjects;