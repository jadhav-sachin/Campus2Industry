import React, { useEffect, useState } from "react";
import {
  Container,
  Spinner,
  Alert,
} from "react-bootstrap";
import axios from "axios";

import ProjectApplicantsCard from "./ProjectApplicantsCard";

import "../../../assets/css/pages/Client/Applicants/applicants.css";

const API_BASE_URL = "http://localhost:8080";

const Applicants = () => {
  // =====================================================
  // STATE
  // =====================================================

  const [projectsData, setProjectsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // =====================================================
  // TEMPORARY CLIENT ID
  // =====================================================
  // We are keeping this temporarily because your current
  // backend route requires:
  //
  // /api/applications/client/:clientId
  //
  // Later we will remove this and get the client from
  // req.user.id through protected authentication.

  const clientId = "6a710162d34e9688e81a1798";


  // =====================================================
  // AUTH HEADERS
  // =====================================================

  const getAuthConfig = () => {
    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };


  // =====================================================
  // FETCH APPLICANTS
  // =====================================================

  const fetchApplicants = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_BASE_URL}/api/applications/client/${clientId}`,
        getAuthConfig()
      );

      if (response.data?.success) {
        setProjectsData(response.data.data || []);
      } else {
        setProjectsData([]);
        setError(
          response.data?.message ||
          "Failed to load applicants."
        );
      }
    } catch (err) {
      console.error(
        "Error fetching applicants:",
        err
      );

      setError(
        err.response?.data?.message ||
        "Failed to load applicants data."
      );
    } finally {
      setLoading(false);
    }
  };


  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    fetchApplicants();
  }, []);


  // =====================================================
  // REJECT APPLICANT
  // =====================================================

  const handleReject = async (
    projectId,
    applicationId
  ) => {
    try {
      await axios.delete(
        `${API_BASE_URL}/api/applications/${applicationId}`,
        getAuthConfig()
      );

      await fetchApplicants();

    } catch (err) {
      console.error(
        "Error rejecting applicant:",
        err
      );

      alert(
        err.response?.data?.message ||
        "Could not reject applicant."
      );
    }
  };


  // =====================================================
  // ASSIGN APPLICANT
  // =====================================================

  const handleAssignApplicant = async (
    projectId,
    applicationId
  ) => {
    try {
      /*
       * Your current backend only needs the application ID.
       *
       * Backend:
       * PUT /api/applications/:id/assign
       *
       * It automatically:
       * - changes status to "hired"
       * - removes the other applications
       */

      await axios.put(
        `${API_BASE_URL}/api/applications/${applicationId}/assign`,
        {},
        getAuthConfig()
      );

      await fetchApplicants();

    } catch (err) {
      console.error(
        "Error assigning applicant:",
        err
      );

      alert(
        err.response?.data?.message ||
        "Could not assign applicant."
      );
    }
  };


  // =====================================================
  // LOADING STATE
  // =====================================================

  if (loading) {
    return (
      <Container className="applicants-page">

        <div className="applicants-state">

          <Spinner
            animation="border"
            role="status"
          />

          <p className="mt-3 mb-0">
            Loading applicants...
          </p>

        </div>

      </Container>
    );
  }


  // =====================================================
  // ERROR STATE
  // =====================================================

  if (error) {
    return (
      <Container className="applicants-page">

        <Alert
          variant="danger"
          className="mb-0"
        >
          <strong>
            Unable to load applicants
          </strong>

          <div className="mt-1">
            {error}
          </div>
        </Alert>

      </Container>
    );
  }


  // =====================================================
  // PAGE
  // =====================================================

  return (
    <Container
      fluid
      className="applicants-page"
    >

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="applicants-page-header">

        <div>

          <h2 className="applicants-page-title">
            Applicants
          </h2>

          <p className="applicants-page-subtitle">
            View and manage all applicants
            for your projects.
          </p>

        </div>

      </div>


      {/* =================================================
          EMPTY STATE
      ================================================= */}

      {projectsData.length === 0 ? (

        <div className="applicants-empty-state">

          <div className="applicants-empty-icon">
            👥
          </div>

          <h5>
            No applicants yet
          </h5>

          <p>
            Applicants for your projects
            will appear here.
          </p>

        </div>

      ) : (

        /* =================================================
           PROJECT APPLICANT LIST
        ================================================= */

        <div className="applicants-project-list">

          {projectsData.map((project) => {

            const projectId =
              project?._id ||
              project?.id;


            return (
              <ProjectApplicantsCard
                key={projectId}
                project={project}

                /*
                 * Assign
                 *
                 * The child may currently call:
                 *
                 * onAssign(applicationId)
                 *
                 * or:
                 *
                 * onAssign(projectId, applicationId)
                 *
                 * We support both while we refine
                 * the child components.
                 */

                onAssign={(
                  projectIdParam,
                  applicationIdParam
                ) => {

                  const hasBothIds =
                    applicationIdParam !==
                    undefined;

                  const finalProjectId =
                    hasBothIds
                      ? projectIdParam
                      : projectId;

                  const finalApplicationId =
                    hasBothIds
                      ? applicationIdParam
                      : projectIdParam;

                  handleAssignApplicant(
                    finalProjectId,
                    finalApplicationId
                  );
                }}

                /*
                 * Reject
                 */

                onReject={handleReject}
              />
            );
          })}

        </div>

      )}

    </Container>
  );
};

export default Applicants;