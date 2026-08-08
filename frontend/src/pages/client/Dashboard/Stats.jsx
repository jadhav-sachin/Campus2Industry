import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import {
  FaProjectDiagram,
  FaSpinner,
  FaCheckCircle,
  FaCertificate,
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Client/Dashboard/Stats.css";
const StatsCards = () => {
  return (
    <Row className="g-3">

      {/* Total Projects */}
      <Col lg={3} md={6}>
        <Card className="stats-card project-card">
          <Card.Body>
            <FaProjectDiagram className="stats-icon project" />
            <h2>24</h2>
            <p>Total Projects</p>
          </Card.Body>
        </Card>
      </Col>

      {/* Ongoing */}
      <Col lg={3} md={6}>
        <Card className="stats-card ongoing-card">
          <Card.Body>
            <FaSpinner className="stats-icon ongoing" />
            <h2>08</h2>
            <p>Ongoing</p>
          </Card.Body>
        </Card>
      </Col>

      {/* Completed */}
      <Col lg={3} md={6}>
        <Card className="stats-card completed-card">
          <Card.Body>
            <FaCheckCircle className="stats-icon completed" />
            <h2>16</h2>
            <p>Completed</p>
          </Card.Body>
        </Card>
      </Col>

      {/* Certificates */}
      <Col lg={3} md={6}>
       <Card className="stats-card certificate-card">
          <Card.Body>
            <FaCertificate className="stats-icon certificate" />
            <h2>12</h2>
            <p>Certificates</p>
          </Card.Body>
        </Card>
      </Col>

    </Row>
  );
};

export default StatsCards;