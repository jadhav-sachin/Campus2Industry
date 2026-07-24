import React from "react";
import { Card } from "react-bootstrap";
import "../../../assets/CSS/Pages/Student/Profile/SE.css";

const Education = () => {
  return (
    <Card className="education-card">
      <Card.Body>

        <h5 className="mb-4">Education</h5>

        <h6>Government Polytechnic Khamgaon</h6>

        <p className="text-muted mb-2">
          Diploma in Computer Engineering
        </p>

        <p className="text-muted">
          2024 - 2027
        </p>

        <p>
          <strong>CGPA :</strong> 8.7 / 10
        </p>

      </Card.Body>
    </Card>
  );
};

export default Education;