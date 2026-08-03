import React from "react";
import ApplicantTable from "./ApplicantTable";
import ApplicantMobileCard from "./ApplicantMobileCard";
import {
    Card,
    Button,
    Badge,
    Table,
    Image,
} from "react-bootstrap";
import {
    BsBriefcase,
    BsPeople,
    BsCalendarEvent,
    BsThreeDotsVertical,
    BsPerson,
} from "react-icons/bs";

const ProjectApplicantsCard = ({ project }) => {
    return (
        <Card className="project-card shadow-sm border-0 mb-4">
            {/* Project Header */}
            <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-4">
                    <div className="d-flex">
                        <div className="project-icon">
                            <BsBriefcase size={28} />
                        </div>
                        <div className="ms-3">
                            <div className="d-flex align-items-center gap-2">
                                <h5 className="mb-0 fw-bold">{project.projectName}</h5>
                                <Badge bg="success">
                                    {project.status}
                                </Badge>
                            </div>
                            <p className="text-muted small mb-3">
                                Applicants for this project
                            </p>
                            <div className="d-flex flex-wrap gap-4 small text-muted">
                                <span>
                                    <BsBriefcase className="me-1" />
                                    {project.projectId}
                                </span>
                                <span>
                                    <BsPeople className="me-1" />
                                    Applied : {project.applied}
                                </span>
                                <span>
                                    <BsCalendarEvent className="me-1" />
                                    Duration : {project.duration}
                                </span>
                            </div>
                        </div>
                    </div>
                    <Button variant="outline-primary">
                        View Project
                    </Button>
                </div>

                {/* Applicants Table */}

                {/* Desktop */}
                <div className="d-none d-lg-block">
                    <ApplicantTable applicants={project.applicants} />
                </div>

                {/* Mobile */}
                <div className="d-block d-lg-none">
                    <ApplicantMobileCard applicants={project.applicants} />
                </div>

            </Card.Body>

        </Card>
    );
};

export default ProjectApplicantsCard;