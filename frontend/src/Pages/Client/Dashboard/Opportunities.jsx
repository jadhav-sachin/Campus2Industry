import React from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import "../../../assets/CSS/Pages/Client/Dashboard/Opportunities.css";

const Opportunities = () => {
  return (
    <Card>
        <Row className="g-4">

      <Col lg={3}>
        <Card className="opportunity-card">
          <Card.Body>
            <h5>Frontend Developer </h5>
            <p>ABC Technologies</p>

            <div className="opportunity-details">
              <span>📍 Pune</span>
              <span>⏰ Full Time</span>
            </div>

            <Button variant="primary">
              Apply Now
            </Button>
          </Card.Body>
        </Card>
      </Col>

      <Col lg={3}>
        <Card className="opportunity-card">
          <Card.Body>
            <h5>UI/UX Designer</h5>
            <p>Creative Solutions</p>

            <div className="opportunity-details">
              <span>📍 Mumbai</span>
              <span>⏰ Internship</span>
            </div>

            <Button variant="success">
              Apply Now
            </Button>
          </Card.Body>
        </Card>
      </Col>
      <Col lg={3}>
        <Card className="opportunity-card">
          <Card.Body>
            <h5>UI/UX Designer</h5>
            <p>Creative Solutions</p>

            <div className="opportunity-details">
              <span>📍 Mumbai</span>
              <span>⏰ Internship</span>
            </div>

            <Button variant="success">
              Apply Now
            </Button>
          </Card.Body>
        </Card>
      </Col>
      <Col lg={3}>
        <Card className="opportunity-card">
          <Card.Body>
            <h5>UI/UX Designer</h5>
            <p>Creative Solutions</p>

            <div className="opportunity-details">
              <span>📍 Mumbai</span>
              <span>⏰ Internship</span>
            </div>

            <Button variant="success">
              Apply Now
            </Button>
          </Card.Body>
        </Card>
      </Col>

    </Row>
  
    </Card>
    );
};

export default Opportunities;