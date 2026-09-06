import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  Container,
  Row,
  Col,
  Card,
  ProgressBar,
  Spinner,
  Alert,
} from "react-bootstrap";

import { BsLightning, BsArrowRight } from "react-icons/bs";

import {
  userStatsData as userStatsConfig,
  projectStatsData as projectStatsConfig,
  quickAccessData,
} from "../data/AdminData";

import "../assets/css/pages/Dashboard.css";


const AdminDashboard = () => {

  // ========================================
  // NAVIGATION
  // ========================================

  const navigate = useNavigate();


  // ========================================
  // STATES
  // ========================================

  const [dashboardData, setDashboardData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  // ========================================
  // FETCH DASHBOARD DATA
  // ========================================

  useEffect(() => {

    const fetchDashboardStats = async () => {

      try {

        const token =
          localStorage.getItem("token");

        if (!token) {

          setError(
            "Authentication token not found."
          );

          return;
        }


        const response =
          await axios.get(
            "http://localhost:8080/api/admin/dashboard",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );


        setDashboardData(
          response.data.data
        );


      } catch (error) {

        console.error(
          "Failed to load admin dashboard:",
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


    fetchDashboardStats();

  }, []);


  // ========================================
  // LOADING
  // ========================================

  if (loading) {

    return (

      <div className="dashboard-wrapper d-flex justify-content-center align-items-center">

        <div className="text-center">

          <Spinner animation="border" />

          <p className="text-secondary mt-3 mb-0">
            Loading dashboard...
          </p>

        </div>

      </div>

    );

  }


  // ========================================
  // ERROR
  // ========================================

  if (error) {

    return (

      <div className="dashboard-wrapper">

        <Container
          fluid
          className="px-4 dashboard-container"
        >

          <Alert variant="danger">
            {error}
          </Alert>

        </Container>

      </div>

    );

  }


  // ========================================
  // USER STATS
  // ========================================

  const userStatsData =
    userStatsConfig.map(
      (item, index) => {

        const counts = [

          dashboardData?.users?.students || 0,

          dashboardData?.users?.mentors || 0,

          dashboardData?.users?.clients || 0,

        ];


        return {

          ...item,

          count:
            counts[index] ?? 0,

        };

      }
    );


  // ========================================
  // PROJECT STATS
  // ========================================

  const projectStatsData =
    projectStatsConfig.map(
      (item, index) => {

        const counts = [

          dashboardData?.projects?.total || 0,

          dashboardData?.projects?.available || 0,

          dashboardData?.projects?.active || 0,

          dashboardData?.projects?.completed || 0,

        ];


        return {

          ...item,

          count:
            counts[index] ?? 0,

        };

      }
    );


  // ========================================
  // TOP SKILLS
  // ========================================

  const skillsData =
    dashboardData?.skills || [];


  // ========================================
  // RETURN
  // ========================================

  return (

    <div className="dashboard-wrapper">

      <Container fluid className="px-4">


        {/* ========================================
            1. HERO BANNER
        ======================================== */}

        <Card
          className="border-0 mb-4 position-relative overflow-hidden hero-card"
        >

          <Card.Body>

            <Row className="align-items-center">


              <Col
                lg={6}
                md={12}
                className="mb-3 mb-lg-0"
              >

                <h2 className="fw-bold mb-3 text-dark">

                  Welcome back,
                  <br />
                  Admin!

                </h2>


                <p
                  className="text-secondary mb-0"
                  style={{
                    fontSize: "0.9rem",
                    lineHeight: "1.5",
                  }}
                >

                  Your leadership keeps Campus2Industry
                  growing and empowering future innovators.

                </p>

              </Col>


              <Col lg={6} md={12}>

                <div
                  className="p-4 text-white rounded-4 shadow-sm ms-auto quote-box"
                >

                  <p
                    className="fst-italic mb-3"
                    style={{
                      fontSize: "0.95rem",
                      lineHeight: "1.6",
                    }}
                  >

                    “Empowering students. Connecting
                    industry. Building the future.”

                  </p>


                  <span
                    className="d-block text-end opacity-75"
                    style={{
                      fontSize: "0.8rem",
                    }}
                  >

                    — Campus2Industry

                  </span>

                </div>

              </Col>

            </Row>

          </Card.Body>

        </Card>



        {/* ========================================
            2. USERS SECTION
        ======================================== */}

        <div className="mb-4">

          <h5 className="fw-bold text-dark mb-3 d-flex align-items-center gap-2">

            <span className="dot-indicator"></span>

            Users

          </h5>


          <Row className="g-3">

            {userStatsData.map(
              ({
                id,
                title,
                count,
                bgClass,
                iconClass,
                Icon,
              }) => (

                <Col
                  key={id}
                  lg={4}
                  md={4}
                  sm={12}
                >

                  <Card
                    className={`border-0 h-100 p-3 stat-card ${bgClass}`}
                  >

                    <Card.Body className="p-0">

                      <div className="d-flex align-items-center gap-3">

                        <div
                          className={`stat-icon-wrapper shadow-sm ${iconClass}`}
                        >

                          <Icon size={24} />

                        </div>


                        <div>

                          <span
                            className="text-secondary fw-semibold d-block mb-1"
                            style={{
                              fontSize: "0.85rem",
                            }}
                          >

                            {title}

                          </span>


                          <h3 className="fw-bold text-dark m-0">

                            {count}

                          </h3>

                        </div>

                      </div>

                    </Card.Body>

                  </Card>

                </Col>

              )
            )}

          </Row>

        </div>



        {/* ========================================
            3. PROJECTS SECTION
        ======================================== */}

        <div className="mb-4">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h5 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">

              <span className="square-indicator"></span>

              Projects

            </h5>


            {/* <a
              href="#details"
              className="text-decoration-none text-secondary small fw-semibold"
            >

              View Details

            </a> */}

          </div>


          <Row className="g-3">

            {projectStatsData.map(
              ({
                id,
                title,
                count,
                bgClass,
                iconClass,
                Icon,
              }) => (

                <Col
                  key={id}
                  lg={3}
                  md={6}
                >

                  <Card
                    className={`border-0 h-100 p-3 stat-card ${bgClass}`}
                  >

                    <Card.Body className="p-0">

                      <div className="d-flex align-items-center gap-3">

                        <div
                          className={`stat-icon-wrapper shadow-sm ${iconClass}`}
                        >

                          <Icon size={22} />

                        </div>


                        <div>

                          <span
                            className="text-secondary fw-semibold d-block mb-1"
                            style={{
                              fontSize: "0.85rem",
                            }}
                          >

                            {title}

                          </span>


                          <h3 className="fw-bold text-dark m-0">

                            {count}

                          </h3>

                        </div>

                      </div>

                    </Card.Body>

                  </Card>

                </Col>

              )
            )}

          </Row>

        </div>

        <Row style={{marginBottom:"2%"}}>
          <Col lg={12} md={12}>

            <Card
              className="border-0 shadow-sm p-3 h-100"
              style={{
                borderRadius: "16px",
              }}
            >

              <Card.Body>

                <h6 className="fw-bold text-dark mb-4">

                  Top Skills in Demand

                </h6>


                <Row>
                  {skillsData.map((skill, index) => (
                    <Col lg={6}>
                      <div
                        key={skill.name}
                        className={
                          index !== skillsData.length - 1
                            ? "mb-3"
                            : ""
                        }
                      >
                        <span className="d-block text-secondary small mb-1 fw-semibold">
                          {skill.name}
                        </span>

                        <ProgressBar
                          now={skill.value}
                          className="custom-progress"
                        />
                      </div>
                    </Col>
                  ))}
                </Row>

              </Card.Body>

            </Card>

          </Col>

        </Row>



        {/* ========================================
            4. QUICK ACCESS & SKILLS
        ======================================== */}

        <Row className="g-4">


          {/* ========================================
              QUICK ACCESS
          ======================================== */}

          <Col lg={12} md={12}>

            <Card
              className="border-0 shadow-sm p-3 h-100"
              style={{
                borderRadius: "16px",
              }}
            >

              <Card.Body>
                <h6 className="fw-bold text-dark mb-4 d-flex align-items-center gap-2">

                  <BsLightning
                    className="text-warning"
                    size={18}
                  />

                  Quick Access

                </h6>


                <Row className="g-3">

                  {quickAccessData.map(
                    ({
                      id,
                      title,
                      subtitle,
                      bgClass,
                      iconClass,
                      arrowClass,
                      Icon,
                    }) => {

                      const routes = {
                        "Manage Users": "/admin/users",
                        "Manage Projects": "/admin/projects",
                        "View Queries": "/admin/contact-requests",
                      };

                      return (
                        <Col key={id} md={4} lg={4} sm={4} >

                          <div
                            className={`quick-access-item ${bgClass} d-flex align-items-center justify-content-between`}
                            onClick={() => navigate(routes[title])}
                            style={{
                              cursor: "pointer",
                            }}
                          >

                            <div className="d-flex align-items-center gap-3">

                              <div
                                className={`stat-icon-wrapper shadow-sm ${iconClass}`}
                                style={{
                                  width: 40,
                                  height: 40,
                                }}
                              >
                                <Icon size={18} />
                              </div>

                              <div>

                                <h6
                                  className="fw-bold mb-0 text-dark"
                                  style={{
                                    fontSize: "0.9rem",
                                  }}
                                >
                                  {title}
                                </h6>

                                <small
                                  className="text-secondary"
                                  style={{
                                    fontSize: "0.75rem",
                                  }}
                                >
                                  {subtitle}
                                </small>

                              </div>

                            </div>

                            <div
                              className={`quick-access-arrow ${arrowClass}`}
                            >
                              <BsArrowRight />
                            </div>

                          </div>

                        </Col>
                      );
                    }
                  )}

                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>



      </Container>

    </div>

  );

};


export default AdminDashboard;