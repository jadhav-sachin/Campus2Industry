import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import "../../../assets/CSS/Pages/Student/Profile/SE.css";

const Certificate = () => {
  return (
    <Card className="certificate-card">

      <Card.Body>

        <div className="d-flex justify-content-between mb-3">
          <h5>Certificates</h5>

          <a href="/">View All</a>
        </div>

        <Row>

          <Col md={4}>
            <div className="certificate-box">
              <h6 className="text-danger">Udemy</h6>

              <p>React Complete Guide</p>

              <small>May 2024</small>
            </div>
          </Col>

          <Col md={4}>
            <div className="certificate-box">
              <h6 className="text-primary">Coursera</h6>

              <p>Web Development</p>

              <small>Apr 2024</small>
            </div>
          </Col>

          <Col md={4}>
            <div className="certificate-box">
              <h6 className="text-warning">HackerRank</h6>

              <p>JavaScript</p>

              <small>Mar 2024</small>
            </div>
          </Col>

        </Row>

      </Card.Body>

    </Card>
  );
};

export default Certificate;