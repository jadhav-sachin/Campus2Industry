import { useEffect, useState } from "react";
import { Container, Spinner, Alert } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import WorkspaceLayout from "../../project/components/WorkspaceLayout";
import StudentRoleSection from "./StudentRoleSection";

const StudentWorkspace = () => {

    const navigate = useNavigate();
    const { id } = useParams();


    // ========================================
    // Project State
    // ========================================

    const [project, setProject] = useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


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
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

                setProject(
                    response.data.data
                );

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


        fetchProject();

    }, [id]);


    // ========================================
    // Loading State
    // ========================================

    if (loading) {

        return (
            <Container className="py-5 text-center">

                <Spinner animation="border" />

                <p className="text-muted mt-3">
                    Loading project...
                </p>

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

                <h2>
                    Project Not Found
                </h2>

                <p className="text-muted">
                    The requested project could
                    not be found.
                </p>

            </Container>
        );
    }


    // ========================================
    // Workspace
    // ========================================

    return (

        <WorkspaceLayout
            project={project}
            role="student"
            onBack={() => navigate(-1)}
        >

            <StudentRoleSection
                project={project}
            />

        </WorkspaceLayout>

    );
};

export default StudentWorkspace;