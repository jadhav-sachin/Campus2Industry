import React from "react";
import { Card, Row, Col, Badge } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import "../../../assets/CSS/Pages/Student/Profile/Review.css";

const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Mentor",
    initials: "RS",
    color: "blue",
    review:
      "Excellent learning attitude. Completed assigned tasks on time and actively participated in project discussions.",
    rating: 5,
    date: "July 2026",
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "Company Mentor",
    initials: "PV",
    color: "purple",
    review:
      "Strong frontend development skills with React. Good communication and teamwork throughout the internship.",
    rating: 5,
    date: "June 2026",
  },
];

const Review = () => {
  return (
    <div className="review-section">

      <div className="section-title mb-4">
        <h4>Mentor Reviews</h4>
      </div>

      <Row className="g-4">
        {reviews.map((item) => (
          <Col md={6} key={item.id}>
            <Card className="review-card h-100 border-0">

              <Card.Body>

                <div className="review-header">

                  <div className={`review-avatar ${item.color}`}>
                    {item.initials}
                  </div>

                  <div>

                    <h6>{item.name}</h6>

                    <small>{item.role}</small>

                  </div>

                  <Badge bg="success" className="ms-auto">
                    Verified
                  </Badge>

                </div>

                <div className="review-stars mt-3">
                  {[...Array(item.rating)].map((_, index) => (
                    <FaStar key={index} />
                  ))}
                </div>

                <p className="review-text mt-3">
                  {item.review}
                </p>

                <small className="review-date">
                  {item.date}
                </small>

              </Card.Body>

            </Card>
          </Col>
        ))}
      </Row>

    </div>
  );
};

export default Review;