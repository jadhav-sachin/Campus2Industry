import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import {
  FaProjectDiagram,
  FaCertificate,
  FaEye,
  FaPaperPlane
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/Stats.css";

const Stats = () => {
  return (
    <Row className="g-8 mb-4">

      <Col md={3}>
        <Card className="stat-card">
          <FaProjectDiagram className="stat-icon" />
          <h3>08</h3>
          <p>Projects</p>
        </Card>
      </Col>

      <Col md={3}>
        <Card className="stat-card">
          <FaCertificate className="stat-icon" />
          <h3>12</h3>
          <p>Certificates</p>
        </Card>
      </Col>

      <Col md={3}>
        <Card className="stat-card">
          <FaEye className="stat-icon" />
          <h3>245</h3>
          <p>Profile Views</p>
        </Card>
      </Col>

      <Col md={3}>
        <Card className="stat-card">
          <FaPaperPlane className="stat-icon" />
          <h3>15</h3>
          <p>Applications</p>
        </Card>
      </Col>

    </Row>
  );
};

export default Stats;