import { Card, Row, Col, Badge, Button } from "react-bootstrap";

const ProjectSummary = ({ project }) => {
  const skills = project.requiredSkills || [];

  const createdDate = project.createdAt
    ? new Date(
      project.createdAt
    ).toLocaleDateString()
    : "N/A";

  return (
    <Card className="shadow-sm">

      <Card.Body>

        {/* =========================
                    Header
                ========================= */}

        <div className="d-flex justify-content-between align-items-center mb-3">

          <h4>
            Project Details
          </h4>

        </div>


        {/* =========================
                    Description
                ========================= */}

        <p>
          {project.description}
        </p>


        {/* =========================
                    Project Information
                ========================= */}

        <Row className="mt-4">

          <Col md={6} className="mb-3">

            <strong>
              Duration
            </strong>

            <p className="text-muted mb-0">
              {project.duration}
            </p>

          </Col>


          <Col md={6} className="mb-3">

            <strong>
              Team Size
            </strong>

            <p className="text-muted mb-0">
              {project.teamSize}
            </p>

          </Col>


          <Col md={6} className="mb-3">

            <strong>
              Status
            </strong>

            <p className="text-muted mb-0 text-capitalize">
              {project.status}
            </p>

          </Col>


          <Col md={6} className="mb-3">

            <strong>
              Posted
            </strong>

            <p className="text-muted mb-0">
              {createdDate}
            </p>

          </Col>

        </Row>


        <hr />


        {/* =========================
                    Required Skills
                ========================= */}

        <h6>
          Required Skills
        </h6>

        <div className="d-flex flex-wrap gap-2 mt-3">

          {skills.length > 0 ? (
            skills.map((skill) => (
              <Badge
                bg="primary"
                key={skill}
              >
                {skill}
              </Badge>
            ))
          ) : (
            <span className="text-muted">
              No skills specified.
            </span>
          )}

        </div>

      </Card.Body>

    </Card>
  );
};

export default ProjectSummary;