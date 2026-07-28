import React from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import {
  FaGraduationCap,
  FaUniversity,
  FaCalendarAlt
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Client/Dashboard/Banner.css";

const Banner = () => {
  return (
    <Row className="mb-4">

      {/* Welcome Banner */}

      <Col lg={8}>

        <Card className="welcome-card">

          <Card.Body>

            <div className="d-flex justify-content-between align-items-center">

              <div className="d-flex">

                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="profile"
                  className="welcome-img"
                />

                <div className="ms-4">

                  <p className="welcome-text">
                    Welcome back,
                  </p>

                  <h2>Demo User</h2>

                  <div className="mt-3">

                    <p>
                      <FaGraduationCap /> B.Tech CSE
                    </p>

                    <p>
                      <FaUniversity /> GLA University
                    </p>

                    <p>
                      <FaCalendarAlt /> 3rd Year
                    </p>

                  </div>

                </div>

              </div>

              <Button variant="primary">
                View Profile
              </Button>

            </div>

          </Card.Body>

        </Card>

      </Col>

      {/* Upcoming Deadlines */}

      <Col lg={4}>

        <Card className="deadline-card">

          <Card.Body>

            <div className="d-flex justify-content-between">

              <h5>Upcoming Deadlines</h5>

              <a href="/">View All</a>

            </div>

            <hr />

            <div className="deadline-item">

              <div>
                <h6>AI Resume Analyzer</h6>
                <small>25 May 2024</small>
              </div>

              <span className="text-danger">
                5 Days Left
              </span>

            </div>

            <hr />

            <div className="deadline-item">

              <div>
                <h6>E-learning Platform</h6>
                <small>23 May 2024</small>
              </div>

              <span className="text-danger">
                3 Days Left
              </span>

            </div>

            <hr />

            <div className="deadline-item">

              <div>
                <h6>Campus Connect</h6>
                <small>28 May 2024</small>
              </div>

              <span className="text-warning">
                8 Days Left
              </span>

            </div>

          </Card.Body>

        </Card>

      </Col>

    </Row>
  );
};

export default Banner;