import React, {
  useEffect,
  useState,
} from "react";

import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";

import {
  BsPerson,
  BsEye,
  BsCheckLg,
  BsXLg,
  BsClockHistory,
} from "react-icons/bs";

import axios from "axios";

import "../../../assets/css/pages/mentor/Requests.css";


// =====================================================
// API
// =====================================================

const API_BASE_URL =
  "http://localhost:8080";


// =====================================================
// Component
// =====================================================

const Requests = () => {

  // ========================================
  // State
  // ========================================

  const [
    requests,
    setRequests,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  const [
    actionLoading,
    setActionLoading,
  ] = useState(null);


  // ========================================
  // Get Token
  // ========================================

  const getToken = () => {

    return localStorage.getItem(
      "token"
    );

  };


  // ========================================
  // Fetch Requests
  // ========================================

  const fetchRequests = async () => {

    try {

      setLoading(true);

      setError("");


      const token =
        getToken();


      if (!token) {

        setError(
          "Please login to continue."
        );

        return;

      }


      const response =
        await axios.get(
          `${API_BASE_URL}/api/mentor-requests`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );


      if (
        response.data.success
      ) {

        setRequests(
          response.data.data || []
        );

      } else {

        setRequests([]);

      }

    } catch (err) {

      console.error(
        "Error fetching mentor requests:",
        err
      );


      setError(
        err.response?.data?.message ||
        "Failed to load project requests."
      );

    } finally {

      setLoading(false);

    }

  };


  // ========================================
  // Initial Load
  // ========================================

  useEffect(() => {

    fetchRequests();

  }, []);


  // ========================================
  // Accept Request
  // ========================================

  const handleAccept = async (
    requestId
  ) => {

    try {

      setActionLoading(
        requestId
      );

      setError("");


      const token =
        getToken();


      if (!token) {

        setError(
          "Please login to continue."
        );

        return;

      }


      const response =
        await axios.put(

          `${API_BASE_URL}/api/mentor-requests/${requestId}/accept`,

          {},

          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }

        );


      if (
        response.data.success
      ) {

        // Remove accepted request
        // from pending list.

        setRequests(
          (currentRequests) =>
            currentRequests.filter(
              (request) =>
                request._id !==
                requestId
            )
        );

      }

    } catch (err) {

      console.error(
        "Error accepting mentor request:",
        err
      );


      setError(
        err.response?.data?.message ||
        "Failed to accept request."
      );

    } finally {

      setActionLoading(
        null
      );

    }

  };


  // ========================================
  // Reject Request
  // ========================================

  const handleReject = async (
    requestId
  ) => {

    try {

      setActionLoading(
        requestId
      );

      setError("");


      const token =
        getToken();


      if (!token) {

        setError(
          "Please login to continue."
        );

        return;

      }


      const response =
        await axios.put(

          `${API_BASE_URL}/api/mentor-requests/${requestId}/reject`,

          {},

          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }

        );


      if (
        response.data.success
      ) {

        // Remove rejected request
        // from pending list.

        setRequests(
          (currentRequests) =>
            currentRequests.filter(
              (request) =>
                request._id !==
                requestId
            )
        );

      }

    } catch (err) {

      console.error(
        "Error rejecting mentor request:",
        err
      );


      setError(
        err.response?.data?.message ||
        "Failed to reject request."
      );

    } finally {

      setActionLoading(
        null
      );

    }

  };


  // ========================================
  // Loading State
  // ========================================

  if (loading) {

    return (

      <Container
        fluid
        className="py-5 text-center"
      >

        <Spinner
          animation="border"
          variant="primary"
        />

        <p className="mt-3 text-muted">

          Loading project requests...

        </p>

      </Container>

    );

  }


  // ========================================
  // Render
  // ========================================

  return (

    <div className="requests-page-container">

      <div className="flex-grow-1 py-4">

        <Container
          fluid
          className="px-4"
        >

          {/* ====================================
                        Header
                    ==================================== */}

          <div
            className="
                            d-flex
                            justify-content-between
                            align-items-center
                            mb-4
                        "
          >

            <div>

              <h4 className="fw-bold mb-1">

                Project Requests

              </h4>

              <p className="text-muted small mb-0">

                Manage incoming mentorship
                requests from students.

              </p>

            </div>


            <Badge
              bg="primary"
              className="
                                px-3
                                py-2
                                rounded-pill
                            "
            >

              {requests.length}{" "}

              {requests.length === 1
                ? "New Request"
                : "New Requests"}

            </Badge>

          </div>


          {/* ====================================
                        Error
                    ==================================== */}

          {error && (

            <Alert
              variant="danger"
              dismissible
              onClose={() =>
                setError("")
              }
            >

              {error}

            </Alert>

          )}


          {/* ====================================
                        Requests
                    ==================================== */}

          <Card
            className="
                            border-0
                            shadow-sm
                            rounded-4
                        "
          >

            <Card.Body className="p-0">

              {requests.length > 0 ? (

                requests.map(
                  (
                    request,
                    index
                  ) => {

                    const requestId =
                      request._id;


                    // ====================================
                    // Populated Student
                    // ====================================

                    const student =
                      request.studentId ||
                      {};


                    // ====================================
                    // Populated Project
                    // ====================================

                    const project =
                      request.projectId ||
                      {};


                    // ====================================
                    // Student Information
                    // ====================================

                    const studentName =
                      student.name ||
                      "Student";


                    const course =
                      student.branch ||
                      student.course ||
                      "Student";


                    // ====================================
                    // Project Information
                    // ====================================

                    const projectTitle =
                      project.title ||
                      "Project";


                    const techStack =
                      Array.isArray(
                        project.requiredSkills
                      )
                        ? project.requiredSkills
                        : [];


                    // ====================================
                    // Action State
                    // ====================================

                    const isProcessing =
                      actionLoading ===
                      requestId;


                    return (

                      <div
                        key={
                          requestId
                        }

                        className={`
                                                    request-list-item
                                                    p-4
                                                    ${index !==
                            requests.length - 1
                            ? "border-bottom"
                            : ""
                          }
                                                `}
                      >

                        <Row
                          className="
                                                        align-items-center
                                                        g-3
                                                    "
                        >

                          {/* =================================
                                                        Student
                                                    ================================= */}

                          <Col
                            md={4}
                            className="
                                                            d-flex
                                                            align-items-center
                                                            gap-3
                                                        "
                          >

                            <div
                              className="
                                                                request-avatar
                                                                bg-light
                                                                text-secondary
                                                                rounded-circle
                                                                d-flex
                                                                justify-content-center
                                                                align-items-center
                                                                flex-shrink-0
                                                            "
                            >

                              <BsPerson
                                size={24}
                              />

                            </div>


                            <div>

                              <h6
                                className="
                                                                    fw-bold
                                                                    mb-1
                                                                "
                              >
                                {
                                  studentName
                                }
                              </h6>


                              <span
                                className="
                                                                    text-muted
                                                                    small
                                                                "
                              >
                                {
                                  course
                                }
                              </span>

                            </div>

                          </Col>


                          {/* =================================
                                                        Project
                                                    ================================= */}

                          <Col
                            md={4}
                          >

                            <div className="mb-1">

                              <strong
                                className="
                                                                    text-dark
                                                                    small
                                                                "
                              >
                                Project:{" "}
                              </strong>

                              <span
                                className="
                                                                    fw-medium
                                                                    text-primary
                                                                    small
                                                                "
                              >
                                {
                                  projectTitle
                                }
                              </span>

                            </div>


                            <div
                              className="
                                                                d-flex
                                                                gap-1
                                                                flex-wrap
                                                            "
                            >

                              {techStack.length >
                                0 ? (

                                techStack.map(
                                  (
                                    tech
                                  ) => (

                                    <span
                                      key={
                                        tech
                                      }
                                      className="
                                                                                tech-badge-small
                                                                            "
                                    >
                                      {
                                        tech
                                      }
                                    </span>

                                  )
                                )

                              ) : (

                                <span className="text-muted small">

                                  No skills
                                  specified

                                </span>

                              )}

                            </div>

                          </Col>


                          {/* =================================
                                                        Actions
                                                    ================================= */}

                          <Col
                            md={4}
                            className="
                                                            text-md-end
                                                        "
                          >

                            <div
                              className="
                                                                d-flex
                                                                justify-content-md-end
                                                                gap-2
                                                            "
                            >

                              {/* View */}

                              <Button
                                variant="
                                                                    outline-secondary
                                                                "
                                size="sm"
                                className="
                                                                    action-btn
                                                                "
                                disabled={
                                  isProcessing
                                }
                              >

                                <BsEye
                                  className="me-1"
                                />

                                View

                              </Button>


                              {/* Accept */}

                              <Button
                                variant="success"
                                size="sm"
                                className="
                                                                    action-btn
                                                                "
                                disabled={
                                  isProcessing
                                }
                                onClick={() =>
                                  handleAccept(
                                    requestId
                                  )
                                }
                              >

                                {isProcessing ? (

                                  <Spinner
                                    animation="border"
                                    size="sm"
                                  />

                                ) : (

                                  <>
                                    <BsCheckLg
                                      className="me-1"
                                    />

                                    Accept
                                  </>

                                )}

                              </Button>


                              {/* Reject */}

                              <Button
                                variant="
                                                                    outline-danger
                                                                "
                                size="sm"
                                className="
                                                                    action-btn
                                                                "
                                disabled={
                                  isProcessing
                                }
                                onClick={() =>
                                  handleReject(
                                    requestId
                                  )
                                }
                              >

                                <BsXLg />

                              </Button>

                            </div>


                            <div
                              className="
                                                                text-muted
                                                                small
                                                                d-flex
                                                                justify-content-md-end
                                                                align-items-center
                                                                gap-1
                                                                mt-2
                                                            "
                            >

                              <BsClockHistory
                                size={12}
                              />

                              Requested{" "}

                              {request.createdAt
                                ? new Date(
                                  request.createdAt
                                ).toLocaleDateString()
                                : "recently"}

                            </div>

                          </Col>

                        </Row>

                      </div>

                    );

                  }
                )

              ) : (

                <div
                  className="
                                        text-center
                                        p-5
                                        text-muted
                                    "
                >

                  <BsClockHistory
                    size={32}
                    className="mb-3"
                  />

                  <p className="mb-0">

                    No new project requests
                    at the moment.

                  </p>

                </div>

              )}

            </Card.Body>

          </Card>

        </Container>

      </div>

    </div>

  );

};


export default Requests;