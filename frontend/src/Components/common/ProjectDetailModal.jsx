import { Modal, Button, Badge, Row, Col } from "react-bootstrap";
import "../../assets/css/components/common/ProjectDetailsModel.css";

const ProjectDetailsModal = ({ show, onHide, project, role }) => {
  if (!project) return null;
  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      scrollable
    >
      <Modal.Header closeButton>
        <div className="d-flex align-items-center gap-3">
          <img
            src={project.companyLogo}
            alt={project.company}
            className="modal-company-logo"
          />

          <div>
            <h6 className="mb-1">{project.company}</h6>
            <h4 className="mb-0">{project.title}</h4>
          </div>
        </div>
      </Modal.Header>

      <Modal.Body>

        {/* Description */}

        <section className="mb-4">
          <h5>Description</h5>
          <p>{project.description}</p>
        </section>

        {/* Skills */}

        <section className="mb-4">
          <h5>Required Skills</h5>

          <div className="d-flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <Badge bg="primary" pill key={skill}>
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* Basic Info */}

        <Row className="mb-4">

          <Col md={6}>
            <h6>Duration</h6>
            <p>{project.duration}</p>
          </Col>

          <Col md={6}>
            <h6>Team Size</h6>
            <p>{project.teamSize}</p>
          </Col>

        </Row>

        {/* Objectives */}

        <section className="mb-4">
          <h5>Objectives</h5>

          <ul>
            {project.objectives.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Eligibility */}

        <section className="mb-4">
          <h5>Eligibility</h5>

          <ul>
            {project.eligibility.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Deliverables */}

        <section>
          <h5>Deliverables</h5>

          <ul>
            {project.deliverables.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

      </Modal.Body>

      <Modal.Footer>

        <Button variant="outline-secondary" onClick={onHide}>
          Close
        </Button>

        {role === "student" && (
          <Button variant="primary">
            Apply Now
          </Button>
        )}

        {role === "client" && (
          <>
            <Button variant="warning">
              Edit Project
            </Button>

            <Button variant="primary">
              View Applicants
            </Button>
          </>
        )}

        {role === "mentor" && (
          <Button variant="success">
            View Students
          </Button>
        )}

      </Modal.Footer>
    </Modal>
  );
};

export default ProjectDetailsModal;