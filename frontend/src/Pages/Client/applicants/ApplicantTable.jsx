import React from "react";
import {
  Table,
  Badge,
  Button,
  Image,
} from "react-bootstrap";

const ApplicantTable = ({ applicants }) => {
  return (
    <Table responsive hover className="align-middle applicant-table mb-0">

      <thead>
        <tr>
          <th>Applicant</th>
          <th>College</th>
          <th>Skills</th>
          <th>Experience</th>
          <th>Applied On</th>
          <th>Status</th>
          <th className="text-center">Actions</th>
        </tr>
      </thead>

      <tbody>

        {applicants.map((applicant) => (
          <tr key={applicant.id}>

            {/* Applicant */}

            <td>
              <div className="d-flex align-items-center">
                <Image
                  src={applicant.avatar}
                  roundedCircle
                  width={48}
                  height={48}
                />
                <div className="ms-3">
                  <h6 className="mb-1">
                    {applicant.name}
                  </h6>
                  <small className="text-muted">
                    {applicant.branch}
                  </small>
                </div>
              </div>
            </td>

            {/* College */}

            <td>{applicant.college}</td>

            {/* Skills */}

            <td>
              <div className="d-flex flex-wrap gap-1">
                {applicant.skills.map((skill, index) => (
                  <Badge
                    key={index}
                    bg="light"
                    text="dark"
                    className="skill-badge"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </td>

            {/* Experience */}

            <td>{applicant.experience}</td>

            {/* Applied */}

            <td>{applicant.appliedOn}</td>

            {/* Status */}

            <td>

              <Badge
                pill
                bg={
                  applicant.status === "Assigned"
                    ? "success"
                    : applicant.status === "Rejected"
                    ? "danger"
                    : "warning"
                }
              >
                {applicant.status}
              </Badge>

            </td>

            {/* Actions */}

            <td>

              <div className="d-flex justify-content-center gap-2">

                <Button
                  size="sm"
                  variant="outline-primary"
                >
                  View
                </Button>

                <Button
                  size="sm"
                  variant="success"
                  disabled={applicant.status === "Assigned"}
                >
                  Assign
                </Button>

                <Button
                  size="sm"
                  variant="outline-danger"
                  disabled={applicant.status === "Rejected"}
                >
                  Reject
                </Button>

              </div>

            </td>

          </tr>

        ))}

      </tbody>

    </Table>
  );
};

export default ApplicantTable;