import React from "react";
import { Card, Button, Badge } from "react-bootstrap";
import ApplicantTable from "./ApplicantTable"
import ApplicantMobileCard from "./ApplicantMobileCard"
import {
  BsBriefcase,
  BsPeople,
  BsCalendarEvent,
  BsArrowRight,
} from "react-icons/bs";

const ProjectApplicantsCard = ({
  project,
  onAssign,
  onReject,
}) => {
  // =====================================================
  // PROJECT ID
  // =====================================================

  const projectId =
    project?._id || project?.id;


  // =====================================================
  // PROJECT DATA
  // =====================================================

  const projectName =
    project?.projectName || "Untitled Project";

  const projectStatus =
    project?.status || "Active";

  const applicantCount =
    project?.applied ??
    project?.applicants?.length ??
    0;

  const duration =
    project?.duration || "Not specified";


  // =====================================================
  // STATUS DISPLAY
  // =====================================================

  const normalizedStatus =
    projectStatus.toLowerCase();

  const getStatusVariant = () => {
    switch (normalizedStatus) {
      case "active":
        return "success";

      case "available":
        return "primary";

      case "completed":
        return "secondary";

      case "cancelled":
        return "danger";

      default:
        return "dark";
    }
  };


  return (
    <Card className="project-card border-0 mb-4">

      <Card.Body className="p-4">

        {/* =================================================
            PROJECT HEADER
        ================================================= */}

        <div className="project-applicants-header">

          {/* LEFT SIDE */}

          <div className="project-header-info">

            {/* PROJECT ICON */}

            <div className="project-icon">

              <BsBriefcase size={24} />

            </div>


            {/* PROJECT DETAILS */}

            <div className="project-header-content">

              <div className="project-title-row">

                <h5 className="project-title">
                  {projectName}
                </h5>

                <Badge
                  bg={getStatusVariant()}
                  className="project-status-badge"
                >
                  {projectStatus}
                </Badge>

              </div>


              <p className="project-applicant-label">
                Applicants for this project
              </p>


              {/* PROJECT META */}

              <div className="project-meta">

                <span>

                  <BsPeople />

                  <strong>
                    {applicantCount}
                  </strong>

                  {applicantCount === 1
                    ? " Applicant"
                    : " Applicants"}

                </span>


                <span>

                  <BsCalendarEvent />

                  Duration:

                  <strong>
                    {duration}
                  </strong>

                </span>

              </div>

            </div>

          </div>


          {/* VIEW PROJECT */}

          {/* <Button
            variant="outline-primary"
            className="view-project-btn"
          >
            View Project

            <BsArrowRight />

          </Button> */}

        </div>


        {/* =================================================
            DIVIDER
        ================================================= */}

        <div className="project-card-divider" />


        {/* =================================================
            APPLICANTS
        ================================================= */}

        <div className="project-applicants-section">

          <div className="applicants-section-title">

            <div>

              <h6>
                Applicants
              </h6>

              <p>
                Review candidates who applied
                to this project.
              </p>

            </div>

            <span className="applicant-count-label">

              {applicantCount}

              {applicantCount === 1
                ? " Applicant"
                : " Applicants"}

            </span>

          </div>


          {/* =================================================
              DESKTOP TABLE
          ================================================= */}

          <div className="d-none d-lg-block">

            <ApplicantTable
              applicants={
                project?.applicants || []
              }
              projectId={projectId}
              onAssign={onAssign}
              onReject={onReject}
            />

          </div>


          {/* =================================================
              MOBILE CARDS
          ================================================= */}

          <div className="d-block d-lg-none">

            <ApplicantMobileCard
              applicants={
                project?.applicants || []
              }
              projectId={projectId}
              onAssign={onAssign}
              onReject={onReject}
            />

          </div>

        </div>

      </Card.Body>

    </Card>
  );
};

export default ProjectApplicantsCard;