import React, { useEffect, useState } from "react";
import {
    Card,
    Row,
    Col,
    Badge,
    Button,
    Spinner,
    Alert,
} from "react-bootstrap";

import {
    FaGithub,
    FaExternalLinkAlt,
} from "react-icons/fa";

import axios from "axios";

import "../../../assets/CSS/Pages/Student/Profile/FeaturedProjects.css";


const FeaturedProjects = ({ profile }) => {

    const [projects, setProjects] = useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // ========================================
    // Fetch Student Completed Projects
    // ========================================

    useEffect(() => {

        const fetchProjects = async () => {

            try {

                setLoading(true);
                setError("");


                const token =
                    localStorage.getItem("token");


                if (!token) {

                    setError(
                        "You are not authenticated."
                    );

                    return;
                }


                /*
                 * profile.user._id = User ID
                 *
                 * This is the student whose
                 * profile we are viewing.
                 */

                const userId =
                    profile?.user?._id;


                if (!userId) {

                    setProjects([]);

                    return;
                }


                const response =
                    await axios.get(
                        `http://localhost:8080/api/project/student/${userId}?status=Completed`,
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`,
                            },
                        }
                    );


                const completedProjects =
                    response.data?.data || [];


                setProjects(
                    completedProjects.slice(0, 3)
                );


            } catch (error) {

                console.error(
                    "Failed to fetch featured projects:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load featured projects."
                );

            } finally {

                setLoading(false);

            }

        };


        if (profile) {
            fetchProjects();
        }

    }, [profile]);


    // ========================================
    // Loading
    // ========================================

    if (loading) {

        return (
            <div className="text-center py-4">

                <Spinner animation="border" />

            </div>
        );

    }


    // ========================================
    // Error
    // ========================================

    if (error) {

        return (
            <Alert variant="danger">
                {error}
            </Alert>
        );

    }


    // ========================================
    // Render
    // ========================================

    return (

        <div>

            <div className="section-title mb-4">

                <h4>
                    Featured Projects
                </h4>

            </div>


            {projects.length === 0 ? (

                <Alert variant="light">

                    No completed projects yet.

                </Alert>

            ) : (

                <Row className="g-4">

                    {projects.map((project) => (

                        <Col
                            lg={4}
                            md={6}
                            key={project._id}
                        >

                            <Card className="project-card h-100">

                                <Card.Body>

                                    <div className="project-top">

                                        <h5>
                                            {project.title}
                                        </h5>

                                        <Badge bg="success">
                                            {project.status}
                                        </Badge>

                                    </div>


                                    <div className="mb-3">

                                        {project.requiredSkills?.length > 0 ? (

                                            project.requiredSkills.map(
                                                (skill, index) => (

                                                    <span
                                                        className="tech-badge me-2"
                                                        key={`${skill}-${index}`}
                                                    >
                                                        {skill}
                                                    </span>

                                                )
                                            )

                                        ) : (

                                            <span className="tech-badge">
                                                Skills not specified
                                            </span>

                                        )}

                                    </div>


                                    <p className="project-desc">

                                        {project.description ||
                                            "No description available."}

                                    </p>


                                    <div className="project-buttons">

                                        {project.delivery?.githubUrl ? (

                                            <Button
                                                variant="outline-primary"
                                                size="sm"
                                                href={
                                                    project.delivery.githubUrl
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <FaGithub className="me-2" />
                                                Code
                                            </Button>

                                        ) : (

                                            <Button
                                                variant="outline-primary"
                                                size="sm"
                                                disabled
                                            >
                                                <FaGithub className="me-2" />
                                                Code
                                            </Button>

                                        )}


                                        {project.delivery?.liveUrl ? (

                                            <Button
                                                variant="primary"
                                                size="sm"
                                                href={
                                                    project.delivery.liveUrl
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <FaExternalLinkAlt className="me-2" />
                                                Demo
                                            </Button>

                                        ) : (

                                            <Button
                                                variant="primary"
                                                size="sm"
                                                disabled
                                            >
                                                <FaExternalLinkAlt className="me-2" />
                                                Demo
                                            </Button>

                                        )}

                                    </div>

                                </Card.Body>

                            </Card>

                        </Col>

                    ))}

                </Row>

            )}

        </div>
    );
};


export default FeaturedProjects;