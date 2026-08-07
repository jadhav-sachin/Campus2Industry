import React from "react";
import { Card, Row, Col, Badge, Button } from "react-bootstrap";
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaCalendarAlt,
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/SE.css";

const certificates = [
  {
    id: 1,
    title: "React Complete Guide",
    provider: "Udemy",
    date: "May 2026",
    color: "primary",
  },
  {
    id: 2,
    title: "JavaScript Essentials",
    provider: "Coursera",
    date: "April 2026",
    color: "warning",
  },
  {
    id: 3,
    title: "SQL Intermediate",
    provider: "HackerRank",
    date: "March 2026",
    color: "success",
  },
];

const Certificate = () => {
  return (
    <Card className="certificate-card">

      <Card.Body>

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h5 className="card-title mb-0">
            <FaCertificate className="me-2 text-warning" />
            Certificates
          </h5>

          <Button
            variant="outline-primary"
            size="sm"
          >
            View All
          </Button>

        </div>

        <Row className="g-3">

          {certificates.map((certificate) => (

            <Col md={12} key={certificate.id}>

              <div className="certificate-item">

                <div>

                  <h6>{certificate.title}</h6>

                  <p>{certificate.provider}</p>

                  <small>
                    <FaCalendarAlt className="me-2" />
                    {certificate.date}
                  </small>

                </div>

                <div className="text-end">

                  <Badge bg={certificate.color}>
                    Verified
                  </Badge>

                  <br />

                  <Button
                    size="sm"
                    variant="link"
                    className="certificate-btn"
                  >
                    View
                    <FaExternalLinkAlt className="ms-1" />
                  </Button>

                </div>

              </div>

            </Col>

          ))}

        </Row>

      </Card.Body>

    </Card>
  );
};

export default Certificate;