import {
    Alert,
    Card,
    Button,
} from "react-bootstrap";

import axios from "axios";

import { useState } from "react";


const MentorRoleSection = ({ project }) => {

    const student = project?.assignedStudent;


    // ========================================
    // Completion State
    // ========================================

    const [
        completing,
        setCompleting,
    ] = useState(false);


    const [
        completionError,
        setCompletionError,
    ] = useState("");


    const [
        completionSuccess,
        setCompletionSuccess,
    ] = useState("");


    // ========================================
    // Mark Project Complete
    // ========================================

    const handleMarkProjectComplete =
        async () => {

            try {

                setCompleting(true);

                setCompletionError("");

                setCompletionSuccess("");


                const token =
                    localStorage.getItem(
                        "token"
                    );


                if (!token) {

                    setCompletionError(
                        "Please login to continue."
                    );

                    return;

                }


                await axios.patch(
                    `http://localhost:8080/api/project/${project._id}/mentor-complete`,
                    {},
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );


                setCompletionSuccess(
                    "You marked this project as complete. The student can now mark the project as completed."
                );


            } catch (error) {

                console.error(
                    "Failed to mark project complete:",
                    error
                );


                setCompletionError(
                    error.response?.data?.message ||
                    "Failed to mark project complete."
                );

            } finally {

                setCompleting(false);

            }

        };


    // ========================================
    // Completed Project
    // ========================================

    if (
        project?.status === "Completed"
    ) {

        return (

            <Card className="shadow-sm mt-4">

                <Card.Body>

                    <Card.Title>
                        Mentor Dashboard
                    </Card.Title>

                    <hr />


                    <Alert
                        variant="success"
                    >
                        This project has been
                        completed.
                    </Alert>


                    {/* ====================================
                        Student Contact
                    ==================================== */}

                    {student && (

                        <div className="mb-4">

                            <h6>
                                Student Contact
                            </h6>

                            <p className="mb-1">
                                <strong>
                                    {student.name}
                                </strong>
                            </p>


                            {student.email && (

                                <p className="text-muted mb-0">
                                    {student.email}
                                </p>

                            )}
                            {student.phone && (

                                <p className="text-muted mb-3">
                                    Contact: {student.phone}
                                </p>

                            )}

                        </div>

                    )}


                    {/* ====================================
                        Project Delivery
                    ==================================== */}

                    {(
                        project?.delivery?.githubUrl ||
                        project?.delivery?.liveUrl
                    ) && (

                            <div>

                                <h6>
                                    Project Delivery
                                </h6>


                                {project?.delivery?.githubUrl && (

                                    <p className="mb-2">

                                        <a
                                            href={
                                                project.delivery.githubUrl
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            GitHub Repository
                                        </a>

                                    </p>

                                )}


                                {project?.delivery?.liveUrl && (

                                    <p className="mb-0">

                                        <a
                                            href={
                                                project.delivery.liveUrl
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Live Project
                                        </a>

                                    </p>

                                )}

                            </div>

                        )}

                </Card.Body>

            </Card>

        );

    }


    // ========================================
    // Active Project
    // ========================================

    return (

        <Card className="shadow-sm mt-4">

            <Card.Body>

                <Card.Title>
                    Mentor Dashboard
                </Card.Title>

                <hr />


                {/* ====================================
                    Student Contact
                ==================================== */}

                {student ? (

                    <>

                        <h6>
                            Student Contact
                        </h6>


                        <p className="mb-1">
                            <strong>
                                {student.name}
                            </strong>
                        </p>


                        {student.email && (

                            <p className="text-muted mb-3">
                                {student.email}
                            </p>

                        )}
                        {student.phone && (

                            <p className="text-muted mb-3">
                                Contact: {student.phone}
                            </p>

                        )}

                    </>

                ) : (

                    <p className="text-muted">
                        No student has been assigned
                        to this project yet.
                    </p>

                )}


                {/* ====================================
                    Completion Messages
                ==================================== */}

                {completionError && (

                    <Alert
                        variant="danger"
                        className="mt-3"
                    >
                        {completionError}
                    </Alert>

                )}


                {completionSuccess && (

                    <Alert
                        variant="success"
                        className="mt-3"
                    >
                        {completionSuccess}
                    </Alert>

                )}


                {/* ====================================
                    Mentor Completion State
                ==================================== */}

                {project?.mentorMarkedComplete ? (

                    <Alert
                        variant="success"
                        className="mt-3 mb-0"
                    >
                        You have marked this project
                        complete. The student can now
                        complete the project.
                    </Alert>

                ) : (

                    <div className="mt-3">

                        <Button
                            variant="success"
                            onClick={
                                handleMarkProjectComplete
                            }
                            disabled={
                                completing ||
                                !student
                            }
                        >

                            {completing
                                ? "Marking..."
                                : "Mark Project Complete"}

                        </Button>


                        {!student && (

                            <p className="small text-muted mt-2 mb-0">
                                A student must be assigned
                                before the project can be
                                marked complete.
                            </p>

                        )}

                    </div>

                )}

            </Card.Body>

        </Card>

    );

};


export default MentorRoleSection;