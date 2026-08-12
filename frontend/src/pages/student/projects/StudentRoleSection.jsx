import {
  Alert,
  Button,
  Card,
  Form,
  Modal,
} from "react-bootstrap";

import {
  useNavigate,
} from "react-router-dom";

import {
  useState,
} from "react";

import axios from "axios";


const StudentRoleSection = ({ project }) => {

  const navigate = useNavigate();


  // ========================================
  // Related Users
  // ========================================

  const mentor = project?.mentor;
  const client = project?.client;


  // ========================================
  // Completion Modal
  // ========================================

  const [
    showCompleteModal,
    setShowCompleteModal,
  ] = useState(false);


  const [
    githubUrl,
    setGithubUrl,
  ] = useState(
    project?.delivery?.githubUrl || ""
  );


  const [
    liveUrl,
    setLiveUrl,
  ] = useState(
    project?.delivery?.liveUrl || ""
  );


  const [
    completing,
    setCompleting,
  ] = useState(false);


  const [
    completionError,
    setCompletionError,
  ] = useState("");


  // ========================================
  // View Mentor Profile
  // ========================================

  const handleViewMentor = () => {

    if (!mentor?._id) {
      return;
    }

    navigate(
      `/student/mentors/${mentor._id}`
    );

  };


  // ========================================
  // View Client Profile
  // ========================================

  const handleViewClient = () => {

    if (!client?._id) {
      return;
    }

    navigate(
      `/student/clients/${client._id}`
    );

  };


  // ========================================
  // Request Mentor
  // ========================================

  const handleRequestMentor = () => {

    if (!project?._id) {
      return;
    }

    navigate(
      `/student/projects/${project._id}/mentors`
    );

  };


  // ========================================
  // Open Completion Modal
  // ========================================

  const handleOpenCompleteModal = () => {

    setCompletionError("");

    setShowCompleteModal(true);

  };


  // ========================================
  // Close Completion Modal
  // ========================================

  const handleCloseCompleteModal = () => {

    if (completing) {
      return;
    }

    setShowCompleteModal(false);

    setCompletionError("");

  };


  // ========================================
  // Can Student Complete?
  // ========================================

  const canStudentComplete =
    !mentor ||
    project?.mentorMarkedComplete === true;


  // ========================================
  // Mark Project Complete
  // ========================================

  const handleMarkProjectComplete =
    async () => {

      try {

        setCompleting(true);

        setCompletionError("");


        const token =
          localStorage.getItem(
            "token"
          );


        if (!token) {

          setCompletionError(
            "Please login to continue."
          );

          return;

        }


        await axios.patch(
          `http://localhost:8080/api/project/${project._id}/student-complete`,
          {
            githubUrl:
              githubUrl.trim(),

            liveUrl:
              liveUrl.trim(),
          },
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );


        setShowCompleteModal(false);


        /*
         * The project status has now changed
         * to Completed on the backend.
         *
         * Refresh the current route so the
         * workspace fetches the latest project.
         */

        navigate(0);

      } catch (error) {

        console.error(
          "Failed to complete project:",
          error
        );


        setCompletionError(
          error.response?.data?.message ||
          "Failed to complete project."
        );

      } finally {

        setCompleting(false);

      }

    };


  // ========================================
  // Completed Project
  // ========================================

  if (
    project?.status === "Completed"
  ) {

    return (

      <Card className="shadow-sm mt-4">

        <Card.Body>

          <Card.Title>
            Project Completion
          </Card.Title>

          <hr />


          <Alert
            variant="success"
          >
            This project has been
            completed.
          </Alert>


          {/* ====================================
                        Client Contact
                    ==================================== */}

          {client && (

            <div className="mb-4">

              <h6>
                Client
              </h6>

              <p className="mb-1">
                <strong>
                  {client.name}
                </strong>
              </p>

              {client.email && (
                <p className="text-muted mb-1">
                  {client.email}
                </p>
              )}
              {client.phone && (
                <p className="text-muted mb-1">
                  Contact: {client.phone}
                </p>
              )}

            </div>

          )}


          {/* ====================================
                        Mentor Contact
                    ==================================== */}

          {mentor && (

            <div className="mb-4">

              <h6>
                Mentor
              </h6>

              <p className="mb-1">
                <strong>
                  {mentor.name}
                </strong>
              </p>

              {mentor.email && (
                <p className="text-muted mb-1">
                  {mentor.email}
                </p>
              )}
              {mentor.phone && (
                <p className="text-muted mb-1">
                  Contact: {mentor.phone}
                </p>
              )}
            </div>

          )}


          {/* ====================================
                        Project Delivery
                    ==================================== */}

          {(
            project?.delivery?.githubUrl ||
            project?.delivery?.liveUrl
          ) && (

              <div>

                <h6>
                  Project Delivery
                </h6>


                {project?.delivery?.githubUrl && (

                  <p className="mb-2">

                    <a
                      href={
                        project.delivery.githubUrl
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub Repository
                    </a>

                  </p>

                )}


                {project?.delivery?.liveUrl && (

                  <p className="mb-0">

                    <a
                      href={
                        project.delivery.liveUrl
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Project
                    </a>

                  </p>

                )}

              </div>

            )}

        </Card.Body>

      </Card>

    );

  }


  // ========================================
  // Active Project
  // ========================================

  if (
    project?.status === "Active"
  ) {

    return (

      <>

        <Card className="shadow-sm mt-4">

          <Card.Body>

            <Card.Title>
              Student Dashboard
            </Card.Title>

            <hr />


            {/* ====================================
                            Client Contact
                        ==================================== */}

            {client && (

              <div className="mb-4">

                <h6>
                  Client
                </h6>

                <p className="mb-1">
                  <strong>
                    {client.name}
                  </strong>
                </p>

                {client.email && (
                  <p className="text-muted mb-1">
                    {client.email}
                  </p>
                )}
                {client.phone && (
                  <p className="text-muted mb-1">
                    Contact: {client.phone}
                  </p>
                )}

              </div>

            )}


            {/* ====================================
                            Mentor Contact
                        ==================================== */}

            {mentor ? (

              <div className="mb-4">

                <h6>
                  Mentor
                </h6>

                <p className="mb-1">
                  <strong>
                    {mentor.name}
                  </strong>
                </p>

                {mentor.email && (
                  <p className="text-muted mb-1">
                    {mentor.email}
                  </p>
                )}
                {mentor.phone && (
                  <p className="text-muted mb-1">
                    Contact: {mentor.phone}
                  </p>
                )}

              </div>

            ) : (

              <div className="mb-4">

                <h6>
                  Mentor
                </h6>

                <p className="text-muted">

                  No mentor has been
                  assigned to this
                  project yet.

                </p>


                <Button
                  variant="primary"
                  onClick={
                    handleRequestMentor
                  }
                >
                  Request Mentor
                </Button>


                <p className="small text-muted mt-3 mb-0">

                  Mentor support is
                  optional for this
                  project.

                </p>

              </div>

            )}


            {/* ====================================
                            Mentor Completion Status
                        ==================================== */}

            {mentor && (

              <div className="mb-4">

                <h6>
                  Completion Status
                </h6>


                {project.mentorMarkedComplete ? (

                  <Alert
                    variant="success"
                    className="mb-0"
                  >
                    Your mentor has
                    marked this project
                    ready for completion.
                  </Alert>

                ) : (

                  <Alert
                    variant="light"
                    className="mb-0"
                  >
                    Your mentor must mark
                    this project complete
                    before you can finish
                    the project.
                  </Alert>

                )}

              </div>

            )}


            {/* ====================================
                            Student Completion
                        ==================================== */}

            <div>

              <Button
                variant="success"
                onClick={
                  handleOpenCompleteModal
                }
                disabled={
                  !canStudentComplete
                }
              >
                Mark Project Complete
              </Button>


              {!canStudentComplete && (

                <p className="small text-muted mt-2 mb-0">

                  You can mark the project
                  complete after your mentor
                  marks it complete.

                </p>

              )}

            </div>

          </Card.Body>

        </Card>


        {/* ========================================
                    Completion Modal
                ======================================== */}

        <Modal
          show={showCompleteModal}
          onHide={
            handleCloseCompleteModal
          }
          centered
        >

          <Modal.Header
            closeButton={
              !completing
            }
          >

            <Modal.Title>
              Mark Project Complete
            </Modal.Title>

          </Modal.Header>


          <Modal.Body>

            <p className="text-muted">

              Your project is ready to
              be completed. You can
              optionally provide links
              to your source code or
              live project.

            </p>


            {completionError && (

              <Alert
                variant="danger"
              >
                {completionError}
              </Alert>

            )}


            {/* GitHub URL */}

            <Form.Group
              className="mb-3"
            >

              <Form.Label>
                GitHub Repository URL
              </Form.Label>

              <Form.Control
                type="url"
                placeholder="https://github.com/..."
                value={githubUrl}
                onChange={(event) =>
                  setGithubUrl(
                    event.target.value
                  )
                }
                disabled={
                  completing
                }
              />

              <Form.Text
                className="text-muted"
              >
                Optional
              </Form.Text>

            </Form.Group>


            {/* Live URL */}

            <Form.Group
              className="mb-3"
            >

              <Form.Label>
                Live Project URL
              </Form.Label>

              <Form.Control
                type="url"
                placeholder="https://your-project.vercel.app"
                value={liveUrl}
                onChange={(event) =>
                  setLiveUrl(
                    event.target.value
                  )
                }
                disabled={
                  completing
                }
              />

              <Form.Text
                className="text-muted"
              >
                Optional — Vercel,
                Netlify, or another
                HTTPS URL.
              </Form.Text>

            </Form.Group>

          </Modal.Body>


          <Modal.Footer>

            <Button
              variant="secondary"
              onClick={
                handleCloseCompleteModal
              }
              disabled={
                completing
              }
            >
              Cancel
            </Button>


            <Button
              variant="success"
              onClick={
                handleMarkProjectComplete
              }
              disabled={
                completing
              }
            >

              {completing
                ? "Completing..."
                : "Mark Project Complete"}

            </Button>

          </Modal.Footer>

        </Modal>

      </>

    );

  }


  // ========================================
  // Other Project States
  // ========================================

  return null;

};


export default StudentRoleSection;