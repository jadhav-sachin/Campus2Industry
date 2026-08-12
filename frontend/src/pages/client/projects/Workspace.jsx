import { useEffect, useState } from "react";
import {
    Container,
    Spinner,
    Alert,
} from "react-bootstrap";
import {
    useNavigate,
    useParams,
} from "react-router-dom";
import axios from "axios";

import WorkspaceLayout from "../../project/components/WorkspaceLayout";
import ClientRoleSection from "./ClientRoleSection";


const ClientWorkspace = () => {

    const navigate = useNavigate();

    const { id } = useParams();


    // ========================================
    // State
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


                if (!token) {

                    setError(
                        "Authentication token not found."
                    );

                    return;
                }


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
                    response.data?.data || null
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


        if (id) {
            fetchProject();
        }

    }, [id]);


    // ========================================
    // View Applicants
    // ========================================

    const handleViewApplicants = (project) => {

        navigate(
            `/client/applicants?projectId=${project._id}`
        );

    };


    // ========================================
    // View Progress
    // ========================================

    const handleViewProgress = (project) => {

        console.log(
            "View progress:",
            project._id
        );

        // Progress functionality will be
        // connected later.

    };


    // ========================================
    // Loading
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
    // Error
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
                    The requested project could not be found.
                </p>

            </Container>
        );

    }


    // ========================================
    // Render
    // ========================================

    return (

        <WorkspaceLayout
            project={project}
            role="client"
            onBack={() => navigate(-1)}
        >

            <ClientRoleSection
                project={project}
                onViewApplicants={
                    handleViewApplicants
                }
                onViewProgress={
                    handleViewProgress
                }
            />

        </WorkspaceLayout>

    );

};


export default ClientWorkspace;