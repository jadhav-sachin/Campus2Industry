import React, { useEffect, useState } from "react";

import {
  Container,
  Row,
  Col,
  Card,
  Spinner,
  Alert,
} from "react-bootstrap";

import {
  BsPeople,
  BsCheckCircle,
  BsClock,
  BsMortarboard,
  BsTrophy,
  BsClipboard,
  BsLightbulb,
} from "react-icons/bs";

import { FaUser } from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../../../assets/css/pages/mentor/Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  // ========================================
  // Dashboard State
  // ========================================

  const [firstName, setFirstName] = useState("Mentor");

  const [activeProjects, setActiveProjects] = useState(0);

  const [completedProjects, setCompletedProjects] =
    useState(0);

  const [pendingRequests, setPendingRequests] =
    useState(0);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // ========================================
  // Fetch Mentor Dashboard Data
  // ========================================

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        // ====================================
        // Get JWT Token
        // ====================================

        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error(
            "Authentication token not found."
          );
        }

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        // ====================================
        // Fetch All Dashboard Data
        // ====================================

        const [
          profileResponse,
          activeResponse,
          completedResponse,
          requestsResponse,
        ] = await Promise.all([
          // Mentor Profile
          axios.get(
            "http://localhost:8080/api/mentor/profile",
            config
          ),

          // Active Projects
          axios.get(
            "http://localhost:8080/api/project/mentor?status=Active",
            config
          ),

          // Completed Projects
          axios.get(
            "http://localhost:8080/api/project/mentor?status=Completed",
            config
          ),

          // Pending Mentor Requests
          axios.get(
            "http://localhost:8080/api/mentor-requests/",
            config
          ),
        ]);

        // ====================================
        // Mentor Name
        // ====================================

        const profile =
          profileResponse.data?.data;

        const fullName =
          profile?.user?.name ||
          "Mentor";

        setFirstName(
          fullName.trim().split(" ")[0] ||
            "Mentor"
        );

        // ====================================
        // Active Projects
        // ====================================

        setActiveProjects(
          activeResponse.data?.count ??
            activeResponse.data?.data?.length ??
            0
        );

        // ====================================
        // Completed Projects
        // ====================================

        setCompletedProjects(
          completedResponse.data?.count ??
            completedResponse.data?.data?.length ??
            0
        );

        // ====================================
        // Pending Requests
        // ====================================

        setPendingRequests(
          requestsResponse.data?.count ??
            requestsResponse.data?.data?.length ??
            0
        );

      } catch (error) {
        console.error(
          "Failed to load mentor dashboard:",
          error
        );

        setError(
          error.response?.data?.message ||
            error.message ||
            "Failed to load mentor dashboard data."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // ========================================
  // Quick Actions
  // ========================================

  const handleContinueGuiding = () => {
    navigate(
      "/mentor/projects?tab=active"
    );
  };

  const handleCompletedProjects = () => {
    navigate(
      "/mentor/projects?tab=completed"
    );
  };

  const handleReviewRequests = () => {
    navigate("/mentor/requests");
  };

  // ========================================
  // Loading
  // ========================================

  if (loading) {
    return (
      <Container className="py-5">

        <div className="text-center">

          <Spinner animation="border" />

        </div>

      </Container>
    );
  }

  // ========================================
  // UI
  // ========================================

  return (
    <Container
      fluid
      className="mentor-dashboard-page py-4"
    >

      {/* ====================================
          ERROR
      ==================================== */}

      {error && (
        <Alert
          variant="danger"
          dismissible
          onClose={() => setError("")}
          className="mb-4"
        >
          {error}
        </Alert>
      )}


      {/* ====================================
          WELCOME BANNER
      ==================================== */}

      <div className="welcome-banner mb-4 p-4 p-lg-5 rounded-4 d-flex flex-column flex-md-row justify-content-between align-items-center shadow-sm">

        <div className="d-flex align-items-center mb-4 mb-md-0">

          {/* Avatar */}

          <div className="profile-avatar-large bg-white text-primary d-flex align-items-center justify-content-center rounded-circle shadow-sm me-4">

            <FaUser
              size={36}
              color="#5a4bda"
            />

          </div>


          {/* Welcome Text */}

          <div>

            <span className="welcome-text text-muted mb-1 d-block">

              Welcome back, ! 👋

            </span>

            <h2 className="fw-bold mb-2">

              {firstName}

            </h2>

            <p className="text-muted mb-0">

              Guide students, share your expertise,
              and make an impact.

            </p>

          </div>

        </div>


        {/* Illustration */}

        <div className="welcome-illustration d-none d-md-block">

          <img
            src="https://cdn3d.iconscout.com/3d/premium/thumb/man-working-on-laptop-5342750-4468833.png"
            alt="Mentor Working"
            height="120"
          />

        </div>

      </div>


      {/* ====================================
          STATS CARDS
      ==================================== */}

      <Row className="mb-5">


        {/* ================================
            ACTIVE MENTEES
        ================================= */}

        <Col
          lg={4}
          md={6}
          className="mb-3 mb-lg-0"
        >

          <Card className="stat-card h-100 border-0 shadow-sm rounded-4">

            <Card.Body className="d-flex align-items-center p-4">

              <div className="icon-wrapper icon-purple me-3">

                <BsPeople size={24} />

              </div>

              <div>

                <h3 className="fw-bold mb-0">

                  {activeProjects}

                </h3>

                <h6 className="fw-bold mb-1 fs-6">

                  Active Mentees

                </h6>

                <small
                  className="text-muted"
                  style={{
                    fontSize: "0.75rem",
                  }}
                >

                  Students you are currently guiding

                </small>

              </div>

            </Card.Body>

          </Card>

        </Col>


        {/* ================================
            COMPLETED PROJECTS
        ================================= */}

        <Col
          lg={4}
          md={6}
          className="mb-3 mb-lg-0"
        >

          <Card className="stat-card h-100 border-0 shadow-sm rounded-4">

            <Card.Body className="d-flex align-items-center p-4">

              <div className="icon-wrapper icon-green me-3">

                <BsCheckCircle size={24} />

              </div>

              <div>

                <h3 className="fw-bold mb-0">

                  {completedProjects}

                </h3>

                <h6 className="fw-bold mb-1 fs-6">

                  Completed Projects

                </h6>

                <small
                  className="text-muted"
                  style={{
                    fontSize: "0.75rem",
                  }}
                >

                  Projects you have completed

                </small>

              </div>

            </Card.Body>

          </Card>

        </Col>


        {/* ================================
            PENDING REQUESTS
        ================================= */}

        <Col
          lg={4}
          md={6}
          className="mb-3 mb-md-0"
        >

          <Card className="stat-card h-100 border-0 shadow-sm rounded-4">

            <Card.Body className="d-flex align-items-center p-4">

              <div className="icon-wrapper icon-orange me-3">

                <BsClock size={24} />

              </div>

              <div>

                <h3 className="fw-bold mb-0">

                  {pendingRequests}

                </h3>

                <h6 className="fw-bold mb-1 fs-6">

                  Pending Requests

                </h6>

                <small
                  className="text-muted"
                  style={{
                    fontSize: "0.75rem",
                  }}
                >

                  New mentorship requests

                </small>

              </div>

            </Card.Body>

          </Card>

        </Col>

      </Row>


      {/* ====================================
          QUICK ACTIONS
      ==================================== */}

      <div className="mb-4">

        <h5 className="fw-bold mb-1">

          Quick Actions

        </h5>

        <p className="text-muted small mb-3">

          Shortcuts to important actions

        </p>

      </div>


      <Row className="mb-5">


        {/* ================================
            CONTINUE GUIDING
        ================================= */}

        <Col
          lg={4}
          md={12}
          className="mb-3 mb-lg-0"
        >

          <button
            type="button"
            className="quick-action-btn w-100 text-start border-0 shadow-sm rounded-4 bg-white p-4 d-flex align-items-center"
            onClick={handleContinueGuiding}
          >

            <div
              className="icon-wrapper icon-purple rounded-circle me-3"
              style={{
                width: "60px",
                height: "60px",
              }}
            >

              <BsMortarboard size={26} />

            </div>

            <div>

              <h6 className="fw-bold mb-1">

                Continue Guiding

              </h6>

              <small
                className="text-muted"
                style={{
                  fontSize: "0.8rem",
                }}
              >

                Continue mentoring your active
                students.

              </small>

            </div>

          </button>

        </Col>


        {/* ================================
            COMPLETED PROJECTS
        ================================= */}

        <Col
          lg={4}
          md={12}
          className="mb-3 mb-lg-0"
        >

          <button
            type="button"
            className="quick-action-btn w-100 text-start border-0 shadow-sm rounded-4 bg-white p-4 d-flex align-items-center"
            onClick={handleCompletedProjects}
          >

            <div
              className="icon-wrapper icon-green rounded-circle me-3"
              style={{
                width: "60px",
                height: "60px",
              }}
            >

              <BsTrophy size={26} />

            </div>

            <div>

              <h6 className="fw-bold mb-1">

                Completed Projects

              </h6>

              <small
                className="text-muted"
                style={{
                  fontSize: "0.8rem",
                }}
              >

                View projects you have
                successfully completed.

              </small>

            </div>

          </button>

        </Col>


        {/* ================================
            REVIEW REQUESTS
        ================================= */}

        <Col
          lg={4}
          md={12}
        >

          <button
            type="button"
            className="quick-action-btn w-100 text-start border-0 shadow-sm rounded-4 bg-white p-4 d-flex align-items-center"
            onClick={handleReviewRequests}
          >

            <div
              className="icon-wrapper icon-orange rounded-circle me-3"
              style={{
                width: "60px",
                height: "60px",
              }}
            >

              <BsClipboard size={26} />

            </div>

            <div>

              <h6 className="fw-bold mb-1">

                Review Requests

              </h6>

              <small
                className="text-muted"
                style={{
                  fontSize: "0.8rem",
                }}
              >

                Check and respond to new
                mentorship requests.

              </small>

            </div>

          </button>

        </Col>

      </Row>


      {/* ====================================
          MENTOR TIP
      ==================================== */}

      <div className="tip-banner p-4 rounded-4 d-flex flex-column flex-md-row justify-content-between align-items-center">

        <div className="d-flex align-items-center mb-3 mb-md-0">

          <div className="icon-wrapper icon-purple-solid rounded-circle me-3 shadow-sm text-white">

            <BsLightbulb size={20} />

          </div>

          <div>

            <h6 className="tip-title fw-bold mb-1">

              Mentor Tip

            </h6>

            <small className="text-muted">

              Regular guidance and feedback help
              students grow and build better projects.

            </small>

          </div>

        </div>

      </div>

    </Container>
  );
};

export default Dashboard;