import React from "react";
import { Card, Row, Col, Badge } from "react-bootstrap";
import "../../../assets/CSS/Pages/Student/Profile/Review.css";

const Review = () => {
  return (
    <div className="mb-4">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Reviews & Recommendations</h4>

        <a href="/" className="view-link">
          View All Reviews
        </a>
      </div>

      <Row>

        <Col md={6} className="mb-3">

          <Card className="review-card">

            <Card.Body>

              <div className="d-flex justify-content-between">

                <div className="d-flex">

                  <div className="profile-circle">
                    AM
                  </div>

                  <div className="ms-3">

                    <h6>Arjun Mehta</h6>

                    <small className="text-muted">
                      Senior Developer
                    </small>

                  </div>

                </div>

                <Badge bg="success">
                  Mentor
                </Badge>

              </div>

              <div className="rating mt-3">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="mt-3">
                Great problem-solving skills and excellent teamwork.
                Always ready to learn new technologies.
              </p>

            </Card.Body>

          </Card>

        </Col>

        <Col md={6} className="mb-3">

          <Card className="review-card">

            <Card.Body>

              <div className="d-flex justify-content-between">

                <div className="d-flex">

                  <div className="profile-circle pink">
                    NS
                  </div>

                  <div className="ms-3">

                    <h6>Neha Sharma</h6>

                    <small className="text-muted">
                      Project Manager
                    </small>

                  </div>

                </div>

                <Badge bg="primary">
                  Team Lead
                </Badge>

              </div>

              <div className="rating mt-3">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="mt-3">
                Very hardworking student with excellent communication
                and project management skills.
              </p>

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </div>
  );
};

export default Review;