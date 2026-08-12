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

    // No project selected
    if (!project) {
        return null;
    }

    const skills = project.requiredSkills || [];

    const clientName =
        project.client?.name || "Client";

    const clientEmail =
        project.client?.email || "";

    return (
        <Modal
            show={show}
            onHide={onHide}
            size="lg"
            centered
        >

            {/* =========================
                Header
            ========================= */}

            <Modal.Header closeButton>

                <div>

                    <div className="mb-2">

                        <Badge
                            bg={
                                project.status === "Available"
                                    ? "success"
                                    : project.status === "Active"
                                    ? "primary"
                                    : "secondary"
                            }
                            className="text-capitalize"
                        >
                            {project.status}
                        </Badge>

                    </div>

                    <h4 className="mb-1">
                        {project.title}
                    </h4>

                    <p className="text-muted mb-0">
                        {clientName}
                    </p>

                </div>

            </Modal.Header>


            {/* =========================
                Body
            ========================= */}

            <Modal.Body>

                {/* Description */}

                <section className="mb-4">

                    <h5>
                        Description
                    </h5>

                    <p className="text-muted">
                        {project.description}
                    </p>

                </section>


                {/* Required Skills */}

                <section className="mb-4">

                    <h5>
                        Required Skills
                    </h5>

                    <div className="d-flex flex-wrap gap-2">

                        {skills.length > 0 ? (
                            skills.map((skill) => (
                                <Badge
                                    bg="primary"
                                    pill
                                    key={skill}
                                >
                                    {skill}
                                </Badge>
                            ))
                        ) : (
                            <p className="text-muted mb-0">
                                No specific skills listed.
                            </p>
                        )}

                    </div>

                </section>


                {/* Project Information */}

                <section className="mb-4">

                    <h5>
                        Project Information
                    </h5>

                    <Row className="mt-3">

                        <Col
                            md={6}
                            className="mb-3"
                        >
                            <h6>
                                Duration
                            </h6>

                            <p className="text-muted mb-0">
                                {project.duration}
                            </p>
                        </Col>


                        <Col
                            md={6}
                            className="mb-3"
                        >
                            <h6>
                                Team Size
                            </h6>

                            <p className="text-muted mb-0">
                                {project.teamSize}
                            </p>
                        </Col>


                        <Col
                            md={6}
                            className="mb-3"
                        >
                            <h6>
                                Status
                            </h6>

                            <p className="text-muted mb-0 text-capitalize">
                                {project.status}
                            </p>
                        </Col>


                        <Col
                            md={6}
                            className="mb-3"
                        >
                            <h6>
                                Posted
                            </h6>

                            <p className="text-muted mb-0">
                                {project.createdAt
                                    ? new Date(
                                          project.createdAt
                                      ).toLocaleDateString()
                                    : "N/A"}
                            </p>
                        </Col>

                    </Row>

                </section>


                {/* Client Information */}

                <section className="mb-4">

                    <h5>
                        Client
                    </h5>

                    <p className="mb-1">
                        <strong>
                            {clientName}
                        </strong>
                    </p>

                    {clientEmail && (
                        <p className="text-muted mb-0">
                            {clientEmail}
                        </p>
                    )}

                </section>


                {/* Assigned Student */}

                {project.assignedStudent && (
                    <section className="mb-4">

                        <h5>
                            Assigned Student
                        </h5>

                        <p className="mb-0">
                            {project.assignedStudent.name}
                        </p>

                    </section>
                )}


                {/* Mentor */}

                {project.mentor && (
                    <section>

                        <h5>
                            Mentor
                        </h5>

                        <p className="mb-0">
                            {project.mentor.name}
                        </p>

                    </section>
                )}

            </Modal.Body>


            {/* =========================
                Footer
            ========================= */}

            <Modal.Footer>

                <Button
                    variant="outline-secondary"
                    onClick={onHide}
                >
                    Close
                </Button>


                {/* Student */}

                {role === "student" &&
                    project.status === "Available" && (

                        <Button
                            variant="primary"
                            onClick={() =>
                                onApply?.(project)
                            }
                        >
                            Apply Now
                        </Button>

                    )}


                {/* Client */}

                {role === "client" && (
                    <>
                        <Button
                            variant="warning"
                            onClick={() =>
                                onEdit?.(project)
                            }
                        >
                            Edit Project
                        </Button>

                        <Button
                            variant="primary"
                            onClick={() =>
                                onViewApplicants?.(
                                    project
                                )
                            }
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