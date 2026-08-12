import { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import ProjectHeader from "./components/ProjectHeader";
import ProjectSummary from "./components/ProjectSummary";
import ParticipantsCard from "./components/ParticipantsCard";

import StudentRoleSection from "./components/StudentRoleSection";
import ClientRoleSection from "./components/ClientRoleSection";
import MentorRoleSection from "./components/MentorRoleSection";

const ProjectWorkspace = ({ role }) => {
    const navigate = useNavigate();
    const { id } = useParams();

    // ========================================
    // Project State
    // ========================================

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ========================================
    // Fetch Project
    // ========================================

    useEffect(() => {
        const fetchProject = async () => {
            try {
                setLoading(true);
                setError("");

                const token =
                    localStorage.getItem("token");

                const response = await axios.get(
                    `http://localhost:8080/api/project/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setProject(response.data.data);

            } catch (error) {
                console.error(
                    "Failed to fetch project:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                        "Failed to load project."
                );

            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProject();
        }
    }, [id]);

    // ========================================
    // Loading State
    // ========================================

    if (loading) {
        return (
            <Container className="py-5">

                <div className="d-flex justify-content-center">

                    <Spinner animation="border" />

                </div>

            </Container>
        );
    }

    // ========================================
    // Error State
    // ========================================

    if (error) {
        return (
            <Container className="py-5">

                <Alert variant="danger">
                    {error}
                </Alert>

            </Container>
        );
    }

    // ========================================
    // Project Not Found
    // ========================================

    if (!project) {
        return (
            <Container className="py-5">

                <Alert variant="warning">
                    Project not found.
                </Alert>

            </Container>
        );
    }

    // ========================================
    // Role Section
    // ========================================

    const renderRoleSection = () => {

        switch (role) {

            case "student":
                return (
                    <StudentRoleSection
                        project={project}
                    />
                );

            case "client":
                return (
                    <ClientRoleSection
                        project={project}
                    />
                );

            case "mentor":
                return (
                    <MentorRoleSection
                        project={project}
                    />
                );

            default:
                return null;
        }
    };

    // ========================================
    // UI
    // ========================================

    return (
        <Container
            fluid
            className="project-workspace py-4"
        >

            {/* ==============================
                Header
            ============================== */}

            <Row className="mb-4">

                <Col>

                    <ProjectHeader
                        project={project}
                        onBack={() => navigate(-1)}
                    />

                </Col>

            </Row>


            {/* ==============================
                Workspace Content
            ============================== */}

            <Row className="g-4">

                {/* ==========================
                    Main Content
                ========================== */}

                <Col lg={8}>

                    <ProjectSummary
                        project={project}
                    />

                    {renderRoleSection()}

                </Col>


                {/* ==========================
                    Participants
                ========================== */}

                <Col lg={4}>

                    <ParticipantsCard
                        project={project}
                        role={role}
                    />

                </Col>

            </Row>

        </Container>
    );
};

export default ProjectWorkspace;