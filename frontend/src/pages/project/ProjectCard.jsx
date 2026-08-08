import React from "react";
import { Card, Badge, Button } from "react-bootstrap";
import "./ProjectCard.css";

const ProjectCard = ({
    project,
    role,
    tab,
    onCardClick,
    onSave,
    onApply,
    onEdit,
}) => {

    /* ---------------- Card Click ---------------- */

    const handleCardClick = () => {
        onCardClick?.(project);
    };

    /* ---------------- Student Actions ---------------- */

    const renderStudentActions = () => {

        if (tab === "available") {
            return (
                <>
                    <Button
                        variant="outline-primary"
                        onClick={(e) => {
                            e.stopPropagation();
                            onSave?.(project);
                        }}
                    >
                        Save
                    </Button>

                    <Button
                        variant="primary"
                        onClick={(e) => {
                            e.stopPropagation();
                            onApply?.(project);
                        }}
                    >
                        Apply
                    </Button>
                </>
            );
        }

        return (
            <Button
                variant="primary"
                onClick={(e) => {
                    e.stopPropagation();
                    onCardClick?.(project);
                }}
            >
                View Project
            </Button>
        );
    };

    /* ---------------- Client Actions ---------------- */

    const renderClientActions = () => {

        if (tab === "available") {
            return (
                <Button
                    variant="warning"
                    onClick={(e) => {
                        e.stopPropagation();
                        onEdit?.(project);
                    }}
                >
                    Edit Project
                </Button>
            );
        }

        return (
            <Button
                variant="primary"
                onClick={(e) => {
                    e.stopPropagation();
                    onCardClick?.(project);
                }}
            >
                View Project
            </Button>
        );
    };

    /* ---------------- Mentor Actions ---------------- */

    const renderMentorActions = () => (
        <Button
            variant="primary"
            onClick={(e) => {
                e.stopPropagation();
                onCardClick?.(project);
            }}
        >
            View Project
        </Button>
    );

    return (
        <Card
            className="project-card h-100 shadow-sm"
            onClick={handleCardClick}
            style={{ cursor: "pointer" }}
        >
            <Card.Body>

                {/* Status */}

                <div className="d-flex justify-content-between align-items-center mb-3">

                    <Badge bg="success">
                        {project.status}
                    </Badge>

                    <small className="text-muted">
                        {project.postedAt}
                    </small>

                </div>

                {/* Title */}

                <Card.Title>
                    {project.title}
                </Card.Title>

                {/* Company */}

                <Card.Subtitle className="mb-2 text-muted">
                    {project.client.company}
                </Card.Subtitle>

                {/* Description */}

                <Card.Text>
                    {project.shortDescription}
                </Card.Text>

                {/* Skills */}

                <div className="mb-3">

                    {project.skills.map((skill) => (

                        <Badge
                            bg="light"
                            text="dark"
                            className="me-2 mb-2"
                            key={skill}
                        >
                            {skill}
                        </Badge>

                    ))}

                </div>

                {/* Info */}

                <div className="small text-muted mb-3">

                    <div>

                        <strong>Mode:</strong>{" "}
                        {project.mode}

                    </div>

                    <div>

                        <strong>Duration:</strong>{" "}
                        {project.duration}

                    </div>

                    <div>

                        <strong>Openings:</strong>{" "}
                        {project.openings}

                    </div>

                </div>

                {/* Actions */}

                <div className="d-flex gap-2">

                    {role === "student" &&
                        renderStudentActions()}

                    {role === "client" &&
                        renderClientActions()}

                    {role === "mentor" &&
                        renderMentorActions()}

                </div>

            </Card.Body>
        </Card>
    );
};

export default ProjectCard;