import { Modal, Button, Badge, Row, Col } from "react-bootstrap";

import "./ProjectDetailsModal.css";

const ProjectDetailsModal = ({
  show,
  onHide,
  project,
  role,

  onApply,
  onEdit,
  onViewApplicants,
}) => {
  if (!project) return null;

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      scrollable
    >
      {/* ================= Header ================= */}

      <Modal.Header closeButton>

        <div className="d-flex align-items-center gap-3">

          <img
            src={project.client.logo}
            alt={project.client.company}
            className="modal-company-logo"
          />

          <div>

            <h6 className="mb-1">
              {project.client.company}
            </h6>

            <h4 className="mb-0">
              {project.title}
            </h4>

          </div>

        </div>

      </Modal.Header>

      {/* ================= Body ================= */}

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

              <Badge
                bg="primary"
                pill
                key={skill}
              >
                {skill}
              </Badge>

            ))}

          </div>

        </section>

        {/* Information */}

        <Row className="mb-4">

          <Col md={6}>

            <h6>Duration</h6>

            <p>{project.duration}</p>

          </Col>

          <Col md={6}>

            <h6>Mode</h6>

            <p>{project.mode}</p>

          </Col>

          <Col md={6}>

            <h6>Open Positions</h6>

            <p>{project.openings}</p>

          </Col>

          <Col md={6}>

            <h6>Status</h6>

            <p className="text-capitalize">
              {project.status}
            </p>

          </Col>

        </Row>

        {/* Client */}

        <section className="mb-4">

          <h5>Client</h5>

          <p>

            <strong>{project.client.company}</strong>

            <br />

            {project.client.industry}

            <br />

            {project.client.location}

          </p>

        </section>

        {/* Objectives */}

        <section className="mb-4">

          <h5>Objectives</h5>

          <ul>

            {project.objectives.map((item) => (

              <li key={item}>
                {item}
              </li>

            ))}

          </ul>

        </section>

        {/* Eligibility */}

        <section className="mb-4">

          <h5>Eligibility</h5>

          <ul>

            {project.eligibility.map((item) => (

              <li key={item}>
                {item}
              </li>

            ))}

          </ul>

        </section>

        {/* Deliverables */}

        <section>

          <h5>Deliverables</h5>

          <ul>

            {project.deliverables.map((item) => (

              <li key={item}>
                {item}
              </li>

            ))}

          </ul>

        </section>

      </Modal.Body>

      {/* ================= Footer ================= */}

      <Modal.Footer>

        <Button
          variant="outline-secondary"
          onClick={onHide}
        >
          Close
        </Button>

        {role === "student" && (

          <Button
            onClick={() => onApply?.(project)}
          >
            Apply Now
          </Button>

        )}

        {role === "client" && (

          <>
            <Button
              variant="warning"
              onClick={() => onEdit?.(project)}
            >
              Edit Project
            </Button>

            <Button
              onClick={() => onViewApplicants?.(project)}
            >
              View Applicants
            </Button>
          </>

        )}

      </Modal.Footer>

    </Modal>
  );
};

export default ProjectDetailsModal;