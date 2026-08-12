import React from "react";
import {
    Card,
    Badge,
    Button,
} from "react-bootstrap";

import "./ProjectCard.css";


const ProjectCard = ({
    project,
    role,
    tab,
    isSaved,
    onCardClick,
    onSave,
    onApply,
    onRemoveSaved,
    onEdit,
    onDelete,
}) => {


    // ========================================
    // Card Click
    // ========================================

    const handleCardClick = () => {

        onCardClick?.(project);

    };


    // ========================================
    // Student Actions
    // ========================================

    const renderStudentActions = () => {

        if (
            tab === "available"
        ) {

            return (
                <>
                    <Button
                        variant={
                            isSaved
                                ? "secondary"
                                : "outline-primary"
                        }
                        disabled={
                            isSaved
                        }
                        onClick={(e) => {

                            e.stopPropagation();

                            if (!isSaved) {

                                onSave?.(
                                    project
                                );

                            }

                        }}
                    >
                        {isSaved
                            ? "Saved"
                            : "Save"}
                    </Button>


                    <Button
                        variant="primary"
                        onClick={(e) => {

                            e.stopPropagation();

                            onApply?.(
                                project
                            );

                        }}
                    >
                        Apply
                    </Button>

                </>
            );

        }


        if (
            tab === "saved"
        ) {

            return (
                <>
                    <Button
                        variant="outline-danger"
                        onClick={(e) => {

                            e.stopPropagation();

                            onRemoveSaved?.(
                                project
                            );

                        }}
                    >
                        Remove
                    </Button>


                    <Button
                        variant="primary"
                        onClick={(e) => {

                            e.stopPropagation();

                            onCardClick?.(
                                project
                            );

                        }}
                    >
                        View Project
                    </Button>

                </>
            );

        }


        return (
            <Button
                variant="primary"
                onClick={(e) => {

                    e.stopPropagation();

                    onCardClick?.(
                        project
                    );

                }}
            >
                View Project
            </Button>
        );

    };


    // ========================================
    // Client Actions
    // ========================================

    const renderClientActions = () => {

        if (
            tab === "available"
        ) {

            return (
                <>
                    <Button
                        variant="warning"
                        onClick={(e) => {

                            e.stopPropagation();

                            onEdit?.(
                                project
                            );

                        }}
                    >
                        Edit Project
                    </Button>


                    <Button
                        variant="outline-danger"
                        onClick={(e) => {

                            e.stopPropagation();

                            onDelete?.(
                                project
                            );

                        }}
                    >
                        Delete
                    </Button>

                </>
            );

        }


        return (
            <Button
                variant="primary"
                onClick={(e) => {

                    e.stopPropagation();

                    onCardClick?.(
                        project
                    );

                }}
            >
                View Project
            </Button>
        );

    };


    // ========================================
    // Mentor Actions
    // ========================================

    const renderMentorActions = () => {

        return (
            <Button
                variant="primary"
                onClick={(e) => {

                    e.stopPropagation();

                    onCardClick?.(
                        project
                    );

                }}
            >
                View Project
            </Button>
        );

    };


    // ========================================
    // Status
    // ========================================

    const getStatusVariant = () => {

        switch (
        project.status
        ) {

            case "Available":
                return "primary";

            case "Active":
                return "success";

            case "Completed":
                return "secondary";

            default:
                return "secondary";

        }

    };


    // ========================================
    // Render
    // ========================================

    return (

        <Card
            className="project-card h-100 shadow-sm"
            onClick={
                handleCardClick
            }
            style={{
                cursor: "pointer",
            }}
        >

            <Card.Body>

                <div
                    className="
                        d-flex
                        justify-content-between
                        align-items-center
                        mb-3
                    "
                >

                    <Badge
                        bg={
                            getStatusVariant()
                        }
                        className="text-capitalize"
                    >
                        {project.status}
                    </Badge>


                    <small className="text-muted">

                        {project.createdAt
                            ? new Date(
                                project.createdAt
                            ).toLocaleDateString()
                            : ""}

                    </small>

                </div>


                <Card.Title>
                    {project.title}
                </Card.Title>


                <Card.Subtitle
                    className="mb-2 text-muted"
                >
                    {project.client?.name ||
                        "Client"}
                </Card.Subtitle>


                <Card.Text>
                    {project.description}
                </Card.Text>


                <div className="mb-3">

                    {project.requiredSkills?.map(
                        (skill) => (

                            <Badge
                                bg="light"
                                text="dark"
                                className="me-2 mb-2"
                                key={skill}
                            >
                                {skill}
                            </Badge>

                        )
                    )}

                </div>


                <div
                    className="
                        small
                        text-muted
                        mb-3
                    "
                >

                    <div>

                        <strong>
                            Duration:
                        </strong>{" "}

                        {project.duration ||
                            "Not specified"}

                    </div>


                    <div>

                        <strong>
                            Team Size:
                        </strong>{" "}

                        {project.teamSize ||
                            1}

                    </div>

                </div>


                <div className="d-flex gap-2">

                    {role === "student" &&
                        renderStudentActions()
                    }

                    {role === "client" &&
                        renderClientActions()
                    }

                    {role === "mentor" &&
                        renderMentorActions()
                    }

                </div>

            </Card.Body>

        </Card>

    );

};


export default ProjectCard;