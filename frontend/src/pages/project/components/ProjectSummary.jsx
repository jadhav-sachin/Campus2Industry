import { Card, Row, Col, Badge, Button } from "react-bootstrap";

const ProjectSummary = ({ project }) => {
  return (
    <Card className="workspace-card mb-4">

      <Card.Body>

        <div className="d-flex justify-content-between align-items-center mb-3">

          <h4>Project Summary</h4>

          <Button
            variant="outline-primary"
            size="sm"
          >
            View Details
          </Button>

        </div>

        <p>{project.description}</p>

        <Row className="mt-4">

          <Col md={6}>
            <strong>Mode</strong>
            <p>{project.mode}</p>
          </Col>

          <Col md={6}>
            <strong>Duration</strong>
            <p>{project.duration}</p>
          </Col>

          <Col md={6}>
            <strong>Openings</strong>
            <p>{project.openings}</p>
          </Col>

          <Col md={6}>
            <strong>Posted</strong>
            <p>{project.postedAt}</p>
          </Col>

        </Row>

        <hr />

        <h6>Required Skills</h6>

        <div className="d-flex flex-wrap gap-2 mt-3">

          {project.skills.map((skill) => (
            <Badge
              bg="primary"
              key={skill}
            >
              {skill}
            </Badge>
          ))}

        </div>

      </Card.Body>

    </Card>
  );
};

export default ProjectSummary;