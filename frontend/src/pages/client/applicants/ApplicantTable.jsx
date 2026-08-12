import React from "react";
import { Table, Badge, Button } from "react-bootstrap";
import {
  BsPerson,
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
// APPLICANT TABLE
// =====================================================

const ApplicantTable = ({
  applicants = [],
  projectId,
  onAssign,
  onReject,
}) => {

  return (
    <div className="applicant-table-wrapper">

      <Table
        responsive
        hover
        className="applicant-table align-middle mb-0"
      >

        {/* =================================================
            TABLE HEADER
        ================================================= */}

        <thead>

          <tr>

            <th>
              Applicant
            </th>

            <th>
              College
            </th>

            <th>
              Skills
            </th>

            <th>
              Applied On
            </th>

            <th>
              Status
            </th>

            <th className="text-end">
              Actions
            </th>

          </tr>

        </thead>


        {/* =================================================
            TABLE BODY
        ================================================= */}

        <tbody>

          {applicants.length === 0 ? (

            <tr>

              <td
                colSpan="6"
                className="text-center applicant-table-empty"
              >
                <BsPerson size={28} />

                <div className="mt-2">
                  No applicants for this project yet.
                </div>

              </td>

            </tr>

          ) : (

            applicants.map((applicant) => {

              const applicationId =
                applicant?._id ||
                applicant?.id;

              const applicantName =
                applicant?.name ||
                "Unknown Student";

              const college =
                applicant?.college ||
                "College not provided";

              const branch =
                applicant?.branch ||
                "Branch not provided";

              const skills =
                Array.isArray(applicant?.skills)
                  ? applicant.skills
                  : [];

              const status =
                applicant?.status ||
                "pending";

              const isAssigned =
                status.toLowerCase() ===
                "hired";

              const isRejected =
                status.toLowerCase() ===
                "rejected";


              return (
                <tr key={applicationId}>

                  {/* =================================================
                      APPLICANT
                  ================================================= */}

                  <td>

                    <div className="applicant-info">

                      <div className="applicant-avatar">

                        {getInitials(
                          applicantName
                        )}

                      </div>


                      <div>

                        <div className="applicant-name">
                          {applicantName}
                        </div>

                        <div className="applicant-branch">
                          {branch}
                        </div>

                      </div>

                    </div>

                  </td>


                  {/* =================================================
                      COLLEGE
                  ================================================= */}

                  <td>

                    <span className="applicant-college">
                      {college}
                    </span>

                  </td>


                  {/* =================================================
                      SKILLS
                  ================================================= */}

                  <td>

                    {skills.length > 0 ? (

                      <div className="applicant-skills">

                        {skills
                          .slice(0, 4)
                          .map((skill, index) => (

                            <Badge
                              key={`${skill}-${index}`}
                              className="applicant-skill"
                            >
                              {skill}
                            </Badge>

                          ))}

                        {skills.length > 4 && (

                          <span className="more-skills">
                            +{skills.length - 4}
                          </span>

                        )}

                      </div>

                    ) : (

                      <span className="no-skills">
                        No skills added
                      </span>

                    )}

                  </td>


                  {/* =================================================
                      APPLIED DATE
                  ================================================= */}

                  <td>

                    <span className="applicant-date">
                      {applicant?.appliedOn ||
                        "Date unavailable"}
                    </span>

                  </td>


                  {/* =================================================
                      STATUS
                  ================================================= */}

                  <td>

                    <Badge
                      bg={getStatusVariant(status)}
                      className="applicant-status"
                    >
                      {getStatusLabel(status)}
                    </Badge>

                  </td>


                  {/* =================================================
                      ACTIONS
                  ================================================= */}

                  <td>

                    <div className="applicant-actions">

                      {/* VIEW */}

                      <Button
                        size="sm"
                        variant="outline-primary"
                        className="applicant-action-btn"
                        onClick={() => {
                          // Applicant profile/modal
                          // will be implemented later.
                        }}
                      >
                        <BsEye />

                        <span>
                          View
                        </span>
                      </Button>


                      {/* ASSIGN */}

                      {!isRejected && (

                        <Button
                          size="sm"
                          variant={
                            isAssigned
                              ? "success"
                              : "primary"
                          }
                          className="applicant-action-btn"
                          disabled={isAssigned}
                          onClick={() =>
                            onAssign(
                              applicationId
                            )
                          }
                        >

                          <BsCheckCircle />

                          <span>
                            {isAssigned
                              ? "Assigned"
                              : "Assign"}
                          </span>

                        </Button>

                      )}


                      {/* REJECT */}

                      {!isAssigned &&
                        !isRejected && (

                          <Button
                            size="sm"
                            variant="outline-danger"
                            className="applicant-action-btn"
                            onClick={() =>
                              onReject(
                                projectId,
                                applicationId
                              )
                            }
                          >

                            <BsXCircle />

                            <span>
                              Reject
                            </span>

                          </Button>

                        )}

                    </div>

                  </td>

                </tr>
              );
            })

          )}

        </tbody>

      </Table>

    </div>
  );
};

export default ApplicantTable;