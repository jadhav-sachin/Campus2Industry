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
  BsBookmark,
  BsBriefcase,
  BsSearch,
  BsStar,
} from "react-icons/bs";

import { FaUserGraduate } from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../../../assets/css/pages/Student/dashboard/Dashboard.css";

const Dashboard = () => {

  const navigate = useNavigate();

  // ========================================
  // Dashboard State
  // ========================================
  const [firstName, setFirstName] = useState("Student");
  const [studentName, setStudentName] =
    useState("Student");

  const [totalProjects, setTotalProjects] =
    useState(0);

  const [activeProjects, setActiveProjects] =
    useState(0);

  const [completedProjects, setCompletedProjects] =
    useState(0);

  const [savedProjects, setSavedProjects] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // ========================================
  // Fetch Dashboard Data
  // ========================================

  useEffect(() => {

    const fetchDashboardData = async () => {

      try {

        setLoading(true);
        setError("");

        const token =
          localStorage.getItem("token");

        const config = {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        };

        // ====================================
        // Fetch All Dashboard Data
        // ====================================

        const [
          profileResponse,
          totalResponse,
          activeResponse,
          completedResponse,
          savedResponse,
        ] = await Promise.all([
          axios.get(
            "http://localhost:8080/api/student/profile",
            config
          ),

          axios.get(
            "http://localhost:8080/api/project/",
            config
          ),

          axios.get(
            "http://localhost:8080/api/project/student?status=Active",
            config
          ),

          axios.get(
            "http://localhost:8080/api/project/student?status=Completed",
            config
          ),

          axios.get(
            "http://localhost:8080/api/saved-projects",
            config
          ),
        ]);

        // ====================================
        // Student Name
        // ====================================

        const profile =
          profileResponse.data.data;

        const fullName = profile?.user?.name || "Student";

        setStudentName(fullName);
        setFirstName(
          fullName.trim().split(" ")[0] || "Student"
        );
        // ====================================
        // Total Available Projects
        // ====================================

        setTotalProjects(
          totalResponse.data.count ??
          totalResponse.data.data?.length ??
          0
        );

        // ====================================
        // Active Projects
        // ====================================

        setActiveProjects(
          activeResponse.data.count ??
          activeResponse.data.data?.length ??
          0
        );

        // ====================================
        // Completed Projects
        // ====================================

        setCompletedProjects(
          completedResponse.data.count ??
          completedResponse.data.data?.length ??
          0
        );

        // ====================================
        // Saved Projects
        // ====================================

        setSavedProjects(
          savedResponse.data.count ??
          savedResponse.data.data?.length ??
          0
        );

      } catch (error) {

        console.error(
          "Failed to load dashboard:",
          error
        );

        setError(
          error.response?.data?.message ||
          "Failed to load dashboard data."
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

  const handleExploreProjects = () => {
    navigate("/student/projects");
  };

  const handleAssignedProjects = () => {
    navigate(
      "/student/projects?tab=active"
    );
  };

  const handleSavedProjects = () => {
    navigate(
      "/student/projects?tab=saved"
    );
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

    <Container fluid className="py-4 dashboard-page">

      {/* ========================================
                Error
            ======================================== */}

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

      {/* ========================================
                WELCOME BANNER
            ======================================== */}

      <div className="welcome-banner mb-4 p-4 p-lg-5 rounded-4 d-flex flex-column flex-md-row justify-content-between align-items-center shadow-sm">

        <div className="d-flex align-items-center mb-4 mb-md-0">

          <div className="profile-avatar-large bg-white text-primary d-flex align-items-center justify-content-center rounded-circle shadow-sm me-4">

            <FaUserGraduate size={40} />

          </div>

          <div>

            <span className="welcome-text text-muted mb-1 d-block">

              Welcome back ! 👋

            </span>

            <h2 className="fw-bold mb-2">
              {firstName}
            </h2>

            <p className="text-muted mb-0">
              Keep learning, keep building,
              and achieve your goals.
            </p>

          </div>

        </div>

        <div className="welcome-illustration d-none d-md-block">

          <img
            src="https://cdn3d.iconscout.com/3d/premium/thumb/graduation-cap-and-books-5342739-4468822.png"
            alt="Graduation Books"
            height="120"
          />

        </div>

      </div>


      {/* ========================================
                STATS CARDS
            ======================================== */}

      <Row className="mb-5">

        {/* Total Projects */}

        <Col
          lg={3}
          md={6}
          className="mb-3 mb-lg-0"
        >

          <Card className="stat-card h-100 border-0 shadow-sm rounded-4">

            <Card.Body className="d-flex align-items-center p-4">

              <div>

                <h3 className="fw-bold mb-0">
                  {totalProjects}
                </h3>

                <h6 className="fw-bold mb-1 fs-6">
                  Total Projects
                </h6>

                <small
                  className="text-muted"
                  style={{
                    fontSize: "0.75rem",
                  }}
                >
                  Projects available
                </small>

              </div>

            </Card.Body>

          </Card>

        </Col>


        {/* Active Projects */}

        <Col
          lg={3}
          md={6}
          className="mb-3 mb-lg-0"
        >

          <Card className="stat-card h-100 border-0 shadow-sm rounded-4">

            <Card.Body className="d-flex align-items-center p-4">

              <div>

                <h3 className="fw-bold mb-0">
                  {activeProjects}
                </h3>

                <h6 className="fw-bold mb-1 fs-6">
                  Active Projects
                </h6>

                <small
                  className="text-muted"
                  style={{
                    fontSize: "0.75rem",
                  }}
                >
                  Projects assigned to you
                </small>

              </div>

            </Card.Body>

          </Card>

        </Col>


        {/* Completed Projects */}

        <Col
          lg={3}
          md={6}
          className="mb-3 mb-md-0"
        >

          <Card className="stat-card h-100 border-0 shadow-sm rounded-4">

            <Card.Body className="d-flex align-items-center p-4">

              <div>

                <h3 className="fw-bold mb-0">
                  {completedProjects}
                </h3>

                <h6 className="fw-bold mb-1 fs-6">
                  Completed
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


        {/* Saved Projects */}

        <Col
          lg={3}
          md={6}
          className="mb-3 mb-md-0"
        >

          <Card className="stat-card h-100 border-0 shadow-sm rounded-4">

            <Card.Body className="d-flex align-items-center p-4">

              <div>

                <h3 className="fw-bold mb-0">
                  {savedProjects}
                </h3>

                <h6 className="fw-bold mb-1 fs-6">
                  Saved Projects
                </h6>

                <small
                  className="text-muted"
                  style={{
                    fontSize: "0.75rem",
                  }}
                >
                  Projects you have saved
                </small>

              </div>

            </Card.Body>

          </Card>

        </Col>

      </Row>


      {/* ========================================
                QUICK ACTIONS
            ======================================== */}

      <div className="mb-4">

        <h5 className="fw-bold mb-1">
          Quick Actions
        </h5>

        <p className="text-muted small mb-3">
          Shortcuts to important actions
        </p>

      </div>


      <Row className="mb-5">

        {/* Explore Projects */}

        <Col
          lg={4}
          md={12}
          className="mb-3 mb-lg-0"
        >

          <button
            className="quick-action-btn w-100 text-start border-0 shadow-sm rounded-4 bg-white p-4 d-flex align-items-center"
            onClick={
              handleExploreProjects
            }
          >

            <div className="icon-wrapper icon-purple rounded-circle me-3">

              <BsSearch size={22} />

            </div>

            <div>

              <h6 className="fw-bold mb-1">
                Explore Projects
              </h6>

              <small
                className="text-muted"
                style={{
                  fontSize: "0.8rem",
                }}
              >
                Discover new projects
                and find exciting
                opportunities.
              </small>

            </div>

          </button>

        </Col>


        {/* Assigned Projects */}

        <Col
          lg={4}
          md={12}
          className="mb-3 mb-lg-0"
        >

          <button
            className="quick-action-btn w-100 text-start border-0 shadow-sm rounded-4 bg-white p-4 d-flex align-items-center"
            onClick={
              handleAssignedProjects
            }
          >

            <div className="icon-wrapper icon-green me-3">

              <BsBriefcase size={24} />

            </div>

            <div>

              <h6 className="fw-bold mb-1">
                View Assigned Projects
              </h6>

              <small
                className="text-muted"
                style={{
                  fontSize: "0.8rem",
                }}
              >
                View and manage
                projects assigned
                to you.
              </small>

            </div>

          </button>

        </Col>


        {/* Saved Projects */}

        <Col lg={4} md={12}>

          <button
            className="quick-action-btn w-100 text-start border-0 shadow-sm rounded-4 bg-white p-4 d-flex align-items-center"
            onClick={
              handleSavedProjects
            }
          >

            <div className="icon-wrapper icon-yellow rounded-circle me-3">

              <BsBookmark size={22} />

            </div>

            <div>

              <h6 className="fw-bold mb-1">
                View Saved Projects
              </h6>

              <small
                className="text-muted"
                style={{
                  fontSize: "0.8rem",
                }}
              >
                Access and manage
                projects you have
                saved for later.
              </small>

            </div>

          </button>

        </Col>

      </Row>


      {/* ========================================
                TIP FOR YOU
            ======================================== */}

      <div className="tip-banner p-4 rounded-4 d-flex flex-column flex-md-row justify-content-between align-items-center">

        <div className="d-flex align-items-center mb-3 mb-md-0">

          <div className="icon-wrapper icon-purple-solid rounded-circle me-3 shadow-sm text-white">

            <BsStar size={20} />

          </div>

          <div>

            <h6 className="tip-title fw-bold mb-1">
              Tip for You
            </h6>

            <small className="text-muted">
              Keep your profile up to date
              and apply to more projects
              to increase your chances of
              getting selected.
            </small>

          </div>

        </div>

      </div>

    </Container>
  );
};

export default Dashboard;