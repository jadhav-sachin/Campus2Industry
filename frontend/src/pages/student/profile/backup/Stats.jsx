import React from "react";
import { Row, Col, Card } from "react-bootstrap";

import {
  FaProjectDiagram,
  FaCertificate,
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/Stats.css";

const Stats = ({
  profile,
  activeProjects = 0,
  completedProjects = 0,
}) => {

  
  // ========================================
  // Certificate Count
  // ========================================

  const certificateCount =
    profile?.certifications?.length || 0;


  // ========================================
  // Stats
  // ========================================

  const stats = [
    {
      title: "Active",
      value: String(
        activeProjects
      ).padStart(2, "0"),
      icon: (
        <FaProjectDiagram />
      ),
      color: "blue",
    },

    {
      title: "Completed",
      value: String(
        completedProjects
      ).padStart(2, "0"),
      icon: (
        <FaProjectDiagram />
      ),
      color: "green",
    },

    {
      title: "Certificates",
      value: String(
        certificateCount
      ).padStart(2, "0"),
      icon: (
        <FaCertificate />
      ),
      color: "orange",
    },
  ];


  // ========================================
  // Render
  // ========================================

  return (
    <Row style={{marginBottom : "2%"}}>

      {stats.map((item) => (

        <Col
          md={4}
          key={item.title}
        >

          <Card
            className="stat-card h-100"
          >

            <Card.Body className="text-center">

              <div
                className={`stat-icon ${item.color}`}
              >
                {item.icon}
              </div>

              <h2>
                {item.value}
              </h2>

              <p>
                {item.title}
              </p>

            </Card.Body>

          </Card>

        </Col>

      ))}

    </Row>
  );
};

export default Stats;