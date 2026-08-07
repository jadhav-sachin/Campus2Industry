import React from "react";
import { Card } from "react-bootstrap";
import { FaGraduationCap, FaCalendarAlt, FaStar } from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/SE.css";

const Education = () => {
  return (
    <Card className="education-card">

      <Card.Body>

        <h5 className="card-title mb-4">
          <FaGraduationCap className="me-2 text-primary" />
          Education
        </h5>

        <div className="education-item">

          <div className="education-dot"></div>

          <div className="education-content">

            <h5>Government Polytechnic Khamgaon</h5>

            <h6>Diploma in Computer Engineering</h6>

            <div className="education-meta">

              <span>
                <FaCalendarAlt className="me-2" />
                2024 - 2027
              </span>

              <span>
                <FaStar className="me-2 text-warning" />
                CGPA : 8.7
              </span>

            </div>

            <p>
              Learning MERN Stack, Database Management,
              Operating Systems, Computer Networks and
              Software Engineering while working on
              real-world academic projects.
            </p>

          </div>

        </div>

      </Card.Body>

    </Card>
  );
};

export default Education;