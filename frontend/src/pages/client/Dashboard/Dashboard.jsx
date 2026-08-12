import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Alert,
  Spinner,
} from "react-bootstrap";
import axios from "axios";

import {
  BsBriefcaseFill,
  BsFileEarmarkText,
  BsRocket,
  BsCheckCircle,
  BsPeople,
  BsPlusLg,
  BsFolder2Open,
  BsPieChart,
  BsLightbulb,
} from "react-icons/bs";

import "../../../assets/css/pages/Client/Dashboard/Dashboard.css";

import CreateProjectModal from "../projects/CreateProjectModal";


const Dashboard = () => {

  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);

  const [client, setClient] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [showCreateModal, setShowCreateModal] = useState(false);


  // ========================================
  // Fetch Client Projects
  // ========================================

  const fetchProjects = async () => {

    try {

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Authentication token not found.");
        return;
      }

      const response = await axios.get(
        "http://localhost:8080/api/project/client",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProjects(
        response.data?.data || []
      );

    } catch (error) {

      console.error(
        "Failed to load client projects:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Failed to load projects."
      );

    }
  };


  // ========================================
  // Fetch Dashboard Data
  // ========================================

  useEffect(() => {

    const fetchDashboardData = async () => {

      try {

        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        if (!token) {

          setError(
            "Authentication token not found."
          );

          return;
        }


        // ========================================
        // Fetch Client Profile
        // ========================================

        const profileResponse = await axios.get(
          "http://localhost:8080/api/client/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );


        setClient(
          profileResponse.data?.data || null
        );


        // ========================================
        // Fetch Client Projects
        // ========================================

        await fetchProjects();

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
  // Client Name
  // ========================================

  const fullName =
    client?.name ||
    client?.user?.name ||
    "";

  const firstName =
    fullName.trim().split(" ")[0] || "there";


  // ========================================
  // Project Statistics
  // ========================================

  const totalProjects = projects.length;


  const activeProjects = projects.filter(
    (project) =>
      project.status?.toLowerCase() === "active"
  ).length;


  const completedProjects = projects.filter(
    (project) =>
      project.status?.toLowerCase() === "completed"
  ).length;


  // ========================================
  // Application Statistics
  // ========================================

  /*
      Applications belong to the Application
      module.

      We will connect this when the
      Application API is ready.
  */

  const totalApplications = 0;


  // ========================================
  // Loading State
  // ========================================

  if (loading) {

    return (
      <Container
        fluid
        className="
                    py-5
                    d-flex
                    justify-content-center
                    align-items-center
                "
      >

        <div className="text-center">

          <Spinner animation="border" />

          <p className="text-muted mt-3 mb-0">
            Loading dashboard...
          </p>

        </div>

      </Container>
    );

  }


  return (

    <Container fluid className="py-4">


      {/* ========================================
                ERROR MESSAGE
            ======================================== */}

      {error && (

        <Alert
          variant="danger"
          className="mb-4"
        >
          {error}
        </Alert>

      )}


      {/* ========================================
                WELCOME BANNER
            ======================================== */}

      <div
        className="
                    welcome-banner
                    mb-4
                    p-4
                    p-lg-5
                    rounded-4
                    d-flex
                    flex-column
                    flex-md-row
                    justify-content-between
                    align-items-center
                    shadow-sm
                "
      >

        <div
          className="
                        d-flex
                        align-items-center
                        mb-4
                        mb-md-0
                    "
        >

          <div
            className="
                            profile-avatar-large
                            bg-white
                            text-primary
                            d-flex
                            align-items-center
                            justify-content-center
                            rounded-circle
                            shadow-sm
                            me-4
                        "
          >

            <BsBriefcaseFill
              size={36}
              color="#5a4bda"
            />

          </div>


          <div>

            <span
              className="
                                welcome-text
                                text-muted
                                mb-1
                                d-block
                            "
            >
              Welcome back 👋
            </span>


            <h2>{firstName || "Client"}</h2>


            <p className="text-muted mb-0">
              Manage your projects and find
              the best talent.
            </p>

          </div>

        </div>


        {/* Illustration */}

        <div
          className="
                        welcome-illustration
                        d-none
                        d-md-block
                    "
        >

          <img
            src="https://cdn3d.iconscout.com/3d/premium/thumb/business-portfolio-5342749-4468832.png"
            alt="Briefcase and Analytics"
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

          <Card
            className="
                            stat-card
                            h-100
                            border-0
                            shadow-sm
                            rounded-4
                        "
          >

            <Card.Body
              className="
                                d-flex
                                align-items-center
                                p-4
                            "
            >

              <div
                className="
                                    icon-wrapper
                                    icon-purple
                                    me-3
                                "
              >

                <BsFileEarmarkText size={24} />

              </div>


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
                  All projects posted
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

          <Card
            className="
                            stat-card
                            h-100
                            border-0
                            shadow-sm
                            rounded-4
                        "
          >

            <Card.Body
              className="
                                d-flex
                                align-items-center
                                p-4
                            "
            >

              <div
                className="
                                    icon-wrapper
                                    icon-green
                                    me-3
                                "
              >

                <BsRocket size={24} />

              </div>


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
                  Currently active projects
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

          <Card
            className="
                            stat-card
                            h-100
                            border-0
                            shadow-sm
                            rounded-4
                        "
          >

            <Card.Body
              className="
                                d-flex
                                align-items-center
                                p-4
                            "
            >

              <div
                className="
                                    icon-wrapper
                                    icon-orange
                                    me-3
                                "
              >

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
                  Successfully completed
                </small>

              </div>

            </Card.Body>

          </Card>

        </Col>


        {/* Total Applications */}

        <Col
          lg={3}
          md={6}
        >

          <Card
            className="
                            stat-card
                            h-100
                            border-0
                            shadow-sm
                            rounded-4
                        "
          >

            <Card.Body
              className="
                                d-flex
                                align-items-center
                                p-4
                            "
            >

              <div
                className="
                                    icon-wrapper
                                    icon-blue
                                    me-3
                                "
              >

                <BsPeople size={24} />

              </div>


              <div>

                <h3 className="fw-bold mb-0">
                  {totalApplications}
                </h3>

                <h6 className="fw-bold mb-1 fs-6">
                  Total Applications
                </h6>

                <small
                  className="text-muted"
                  style={{
                    fontSize: "0.75rem",
                  }}
                >
                  Applications received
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


        {/* ========================================
                    POST PROJECT
                ======================================== */}

        <Col
          lg={4}
          md={12}
          className="mb-3 mb-lg-0"
        >

          <Button
            variant="light"
            className="
                            quick-action-btn
                            w-100
                            text-start
                            border-0
                            shadow-sm
                            rounded-4
                            bg-white
                            p-4
                            d-flex
                            align-items-center
                        "
            onClick={() =>
              setShowCreateModal(true)
            }
          >

            <div
              className="
                                icon-wrapper
                                icon-purple
                                rounded-3
                                me-3
                            "
              style={{
                width: "60px",
                height: "60px",
              }}
            >

              <BsPlusLg size={28} />

            </div>


            <div>

              <h6 className="fw-bold mb-1">
                Post Project
              </h6>

              <small
                className="text-muted"
                style={{
                  fontSize: "0.8rem",
                }}
              >
                Create a new project and find
                skilled students.
              </small>

            </div>

          </Button>

        </Col>


        {/* ========================================
                    MANAGE PROJECTS
                ======================================== */}

        <Col
          lg={4}
          md={12}
          className="mb-3 mb-lg-0"
        >

          <button
            type="button"
            className="quick-action-btn w-100 text-start border-0 shadow-sm rounded-4 bg-white p-4 d-flex align-items-center"
            onClick={() => navigate("/client/projects")}
          >

            <div
              className="
                                icon-wrapper
                                icon-green
                                rounded-3
                                me-3
                            "
              style={{
                width: "60px",
                height: "60px",
              }}
            >

              <BsFolder2Open size={28} />

            </div>


            <div>

              <h6 className="fw-bold mb-1">
                Manage Projects
              </h6>

              <small
                className="text-muted"
                style={{
                  fontSize: "0.8rem",
                }}
              >
                View and manage all your
                posted projects.
              </small>

            </div>

          </button>

        </Col>


        {/* ========================================
                    ACTIVE PROJECTS
                ======================================== */}

        <Col
          lg={4}
          md={12}
        >

          <Button
            variant="light"
            className="
                            quick-action-btn
                            w-100
                            text-start
                            border-0
                            shadow-sm
                            rounded-4
                            bg-white
                            p-4
                            d-flex
                            align-items-center
                        "
            onClick={() =>
              navigate(
                "/client/projects?status=Active"
              )
            }
          >

            <div
              className="
                                icon-wrapper
                                icon-orange
                                rounded-3
                                me-3
                            "
              style={{
                width: "60px",
                height: "60px",
              }}
            >

              <BsPieChart size={28} />

            </div>


            <div>

              <h6 className="fw-bold mb-1">
                Active Projects
              </h6>

              <small
                className="text-muted"
                style={{
                  fontSize: "0.8rem",
                }}
              >
                Continue with active projects.
              </small>

            </div>

          </Button>

        </Col>

      </Row>


      {/* ========================================
                TIP
            ======================================== */}

      <div
        className="
                    tip-banner
                    p-4
                    rounded-4
                    d-flex
                    flex-column
                    flex-md-row
                    justify-content-between
                    align-items-center
                "
      >

        <div
          className="
                        d-flex
                        align-items-center
                        mb-3
                        mb-md-0
                    "
        >

          <div
            className="
                            icon-wrapper
                            icon-purple-solid
                            rounded-circle
                            me-3
                            shadow-sm
                            text-white
                        "
          >

            <BsLightbulb size={20} />

          </div>


          <div>

            <h6 className="tip-title fw-bold mb-1">
              Tip for You
            </h6>

            <small className="text-muted">
              A complete project description attracts
              more relevant applicants.
            </small>

          </div>

        </div>

      </div>


      {/* ========================================
                CREATE PROJECT MODAL
            ======================================== */}

      <CreateProjectModal
        show={showCreateModal}
        onHide={() =>
          setShowCreateModal(false)
        }
        onProjectCreated={async () => {
          await fetchProjects();
        }}
      />

    </Container>

  );
};


export default Dashboard;