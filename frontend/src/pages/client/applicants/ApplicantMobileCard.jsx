import React from "react";
import { Card, Badge, Button } from "react-bootstrap";

import {
  BsBuilding,
  BsCalendarEvent,
  BsBriefcase,
  BsEye,
  BsCheckCircle,
  BsXCircle,
} from "react-icons/bs";


// =====================================================
// GET INITIALS
// =====================================================

const getInitials = (name = "") => {
  const cleanName = name.trim();

  if (!cleanName) {
    return "NA";
  }

  const parts = cleanName.split(/\s+/);

  if (parts.length === 1) {
    return parts[0]
      .substring(0, 2)
      .toUpperCase();
  }

  return (
    parts[0].charAt(0) +
    parts[parts.length - 1].charAt(0)
  ).toUpperCase();
};


// =====================================================
// STATUS LABEL
// =====================================================

const getStatusLabel = (status) => {
  switch (status?.toLowerCase()) {
    case "pending":
      return "Pending";

    case "reviewed":
      return "Reviewed";

    case "hired":
      return "Assigned";

    case "rejected":
      return "Rejected";

    default:
      return "Pending";
  }
};


// =====================================================
// STATUS VARIANT
// =====================================================

const getStatusVariant = (status) => {
  switch (status?.toLowerCase()) {
    case "pending":
      return "warning";

    case "reviewed":
      return "primary";

    case "hired":
      return "success";

    case "rejected":
      return "danger";

    default:
      return "secondary";
  }
};


// =====================================================
// MOBILE APPLICANT CARD
// =====================================================

const ApplicantMobileCard = ({
  applicants = [],
  projectId,
  onAssign,
  onReject,
}) => {
  return (
    <div className="applicant-mobile-list">

      {applicants.length === 0 ? (

        <div className="applicant-mobile-empty">
          No applicants for this project yet.
        </div>

      ) : (

        applicants.map((applicant) => {

          const applicationId =
            applicant?._id ||
            applicant?.id;

          const applicantName =
            applicant?.name ||
            "Unknown Student";

          const branch =
            applicant?.branch ||
            "Branch not provided";

          const college =
            applicant?.college ||
            "College not provided";

          const experience =
            applicant?.experience ||
            "Experience not provided";

          const skills =
            Array.isArray(applicant?.skills)
              ? applicant.skills
              : [];

          const status =
            applicant?.status ||
            "pending";

          const isAssigned =
            status.toLowerCase() === "hired";

          const isRejected =
            status.toLowerCase() === "rejected";


          return (
            <Card
              key={applicationId}
              className="applicant-mobile-card border-0 mb-3"
            >

              <Card.Body className="p-3">

                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="applicant-mobile-header">

                  <div className="applicant-mobile-person">

                    <div className="applicant-mobile-avatar">
                      {getInitials(applicantName)}
                    </div>

                    <div>

                      <h6 className="applicant-mobile-name">
                        {applicantName}
                      </h6>

                      <p className="applicant-mobile-branch">
                        {branch}
                      </p>

                    </div>

                  </div>


                  <Badge
                    bg={getStatusVariant(status)}
                    className="applicant-mobile-status"
                  >
                    {getStatusLabel(status)}
                  </Badge>

                </div>


                {/* =================================================
                    INFORMATION
                ================================================= */}

                <div className="applicant-mobile-info">

                  <div className="applicant-mobile-info-row">

                    <BsBuilding />

                    <span>
                      {college}
                    </span>

                  </div>


                  <div className="applicant-mobile-info-row">

                    <BsBriefcase />

                    <span>
                      {experience}
                    </span>

                  </div>


                  <div className="applicant-mobile-info-row">

                    <BsCalendarEvent />

                    <span>
                      Applied:{" "}
                      {applicant?.appliedOn ||
                        "Date unavailable"}
                    </span>

                  </div>

                </div>


                {/* =================================================
                    SKILLS
                ================================================= */}

                <div className="applicant-mobile-skills">

                  {skills.length > 0 ? (

                    skills
                      .slice(0, 6)
                      .map((skill, index) => (

                        <Badge
                          key={`${skill}-${index}`}
                          className="applicant-mobile-skill"
                        >
                          {skill}
                        </Badge>

                      ))

                  ) : (

                    <span className="no-skills">
                      No skills added
                    </span>

                  )}

                </div>


                {/* =================================================
                    ACTIONS
                ================================================= */}

                <div className="applicant-mobile-actions">

                  {/* VIEW */}

                  <Button
                    variant="outline-primary"
                    className="w-100"
                    onClick={() => {
                      // Applicant profile/modal
                      // will be implemented later.
                    }}
                  >
                    <BsEye className="me-2" />

                    View Profile
                  </Button>


                  {/* ASSIGN */}

                  {!isRejected && (

                    <Button
                      variant={
                        isAssigned
                          ? "success"
                          : "primary"
                      }
                      className="w-100"
                      disabled={isAssigned}
                      onClick={() =>
                        onAssign(
                          applicationId
                        )
                      }
                    >

                      <BsCheckCircle className="me-2" />

                      {isAssigned
                        ? "Assigned"
                        : "Assign"}

                    </Button>

                  )}


                  {/* REJECT */}

                  {!isAssigned &&
                    !isRejected && (

                      <Button
                        variant="outline-danger"
                        className="w-100"
                        onClick={() =>
                          onReject(
                            projectId,
                            applicationId
                          )
                        }
                      >

                        <BsXCircle className="me-2" />

                        Reject

                      </Button>

                    )}

                </div>

              </Card.Body>

            </Card>
          );
        })

      )}

    </div>
  );
};

export default ApplicantMobileCard;