import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import {
  FaProjectDiagram,
  FaPaperPlane,
  FaCertificate,
  FaEye
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/Stats.css";

const stats = [
  {
    title: "Projects",
    value: "04",
    icon: <FaProjectDiagram />,
    color: "blue",
  },
  {
    title: "Applications",
    value: "07",
    icon: <FaPaperPlane />,
    color: "green",
  },
  {
    title: "Certificates",
    value: "05",
    icon: <FaCertificate />,
    color: "orange",
  },
  {
    title: "Profile Views",
    value: "126",
    icon: <FaEye />,
    color: "purple",
  },
];

const Stats = () => {
  return (
    <Row className="g-4 mb-4">
      {stats.map((item, index) => (
        <Col lg={3} md={6} key={index}>
          <Card className="stat-card">

            <Card.Body>

              <div className={`stat-icon ${item.color}`}>
                {item.icon}
              </div>

              <h2>{item.value}</h2>

              <p>{item.title}</p>

            </Card.Body>

          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default Stats;