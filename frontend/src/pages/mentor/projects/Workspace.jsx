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
import MentorRoleSection from "./MentorRoleSection";


const MentorWorkspace = () => {

    const navigate = useNavigate();

    const { id } = useParams();


    // ========================================
    // Project State
    // ========================================

    const [project, setProject] =
        useState(null);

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
                    localStorage.getItem(
                        "token"
                    );


                if (!token) {

                    setError(
                        "Please login to continue."
                    );

                    return;

                }


                const response =
                    await axios.get(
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


        if (id) {

            fetchProject();

        }

    }, [id]);


    // ========================================
    // Loading
    // ========================================

    if (loading) {

        return (

            <Container className="py-5">

                <div className="text-center">

                    <Spinner
                        animation="border"
                    />

                </div>

            </Container>

        );

    }


    // ========================================
    // Error / Not Found
    // ========================================

    if (error || !project) {

        return (

            <Container className="py-5">

                <Alert
                    variant="danger"
                >

                    {error ||
                        "Project not found."}

                </Alert>

            </Container>

        );

    }


    // ========================================
    // Workspace
    // ========================================

    return (

        <WorkspaceLayout
            project={project}
            role="mentor"
            onBack={() =>
                navigate(-1)
            }
        >

            <MentorRoleSection
                project={project}
            />

        </WorkspaceLayout>

    );

};


export default MentorWorkspace;