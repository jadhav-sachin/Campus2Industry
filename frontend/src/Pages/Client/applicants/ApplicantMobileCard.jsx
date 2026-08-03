import React from "react";
import { Card, Badge, Button, Image } from "react-bootstrap";
import {
  BsBuilding,
  BsCalendarEvent,
  BsBriefcase,
} from "react-icons/bs";

const ApplicantMobileCard = ({ applicants }) => {
  return (
    <>
      {applicants.map((applicant) => (
        <Card
          key={applicant.id}
          className="border-0 shadow-sm mb-3 applicant-mobile-card"
        >
          <Card.Body>
            {/* Top */}
            <div className="d-flex align-items-center">
              <Image
                src={applicant.avatar}
                roundedCircl
                width={60}
                height={60}
              />
              <div className="ms-3 flex-grow-1">
                <h6 className="fw-bold mb-1">
                  {applicant.name}
                </h6>
                <p className="text-muted mb-1">
                  {applicant.branch}
                </p>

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

              </div>

            </div>

            <hr />

            {/* College */}

            <div className="mb-2">

              <BsBuilding className="me-2 text-primary" />

              {applicant.college}

            </div>

            {/* Experience */}

            <div className="mb-2">

              <BsBriefcase className="me-2 text-success" />

              {applicant.experience}

            </div>

            {/* Applied */}

            <div className="mb-3">

              <BsCalendarEvent className="me-2 text-danger" />

              Applied : {applicant.appliedOn}

            </div>

            {/* Skills */}

            <div className="mb-3">

              {applicant.skills.map((skill, index) => (

                <Badge
                  key={index}
                  bg="light"
                  text="dark"
                  className="skill-badge me-1 mb-1"
                >
                  {skill}
                </Badge>

              ))}

            </div>

            {/* Buttons */}

            <div className="d-grid gap-2">

              <Button variant="outline-primary">
                View Profile
              </Button>

              <Button
                variant="success"
                disabled={applicant.status === "Assigned"}
              >
                Assign
              </Button>

              <Button
                variant="outline-danger"
                disabled={applicant.status === "Rejected"}
              >
                Reject
              </Button>

            </div>

          </Card.Body>
        </Card>
      ))}
    </>
  );
};

export default ApplicantMobileCard;