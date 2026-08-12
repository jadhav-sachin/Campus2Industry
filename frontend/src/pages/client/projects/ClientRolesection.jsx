import {
    Alert,
    Card,
    Button,
} from "react-bootstrap";

const ClientRoleSection = ({
    project,
    onViewApplicants,
}) => {

    const student = project?.assignedStudent;

    // ========================================
    // View Applicants
    // ========================================

    const handleViewApplicants = () => {
        onViewApplicants?.(project);
    };


    // ========================================
    // Completed Project
    // Read Only
    // ========================================

    if (project?.status === "Completed") {

        return (
            <Card className="shadow-sm mt-4">

                <Card.Body>

                    <Card.Title>
                        Client Dashboard
                    </Card.Title>

                    <hr />


                    <Alert variant="success">
                        This project has been
                        completed by the student.
                    </Alert>


                    {/* ====================================
                        Student Contact
                    ==================================== */}

                    {student ? (

                        <div className="mb-4">

                            <h6>
                                Assigned Student
                            </h6>

                            <p className="mb-1">
                                <strong>
                                    {student.name}
                                </strong>
                            </p>

                            {student.email && (
                                <p className="text-muted mb-1">
                                    Email: {student.email}
                                </p>
                            )}

                            {student.phone && (
                                <p className="text-muted mb-0">
                                    Contact: {student.phone}
                                </p>
                            )}

                        </div>

                    ) : (

                        <p className="text-muted">
                            No student information
                            is available.
                        </p>

                    )}


                    {/* ====================================
                        Project Delivery
                    ==================================== */}

                    {(project?.delivery?.githubUrl ||
                        project?.delivery?.liveUrl) ? (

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

                    ) : (

                        <p className="text-muted mb-0">
                            No project delivery links
                            were provided.
                        </p>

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
                    Client Dashboard
                </Card.Title>

                <hr />


                {/* ====================================
                    Student Assigned
                ==================================== */}

                {student ? (

                    <div>

                        <h6>
                            Assigned Student
                        </h6>


                        <p className="mb-1">
                            <strong>
                                {student.name}
                            </strong>
                        </p>


                        {student.email && (
                            <p className="text-muted mb-1">
                                Email: {student.email}
                            </p>
                        )}


                        {student.phone && (
                            <p className="text-muted mb-0">
                                Contact: {student.phone}
                            </p>
                        )}

                    </div>

                ) : (

                    <>
                        <p className="text-muted">
                            No student has been assigned
                            yet.
                        </p>

                        <Button
                            variant="success"
                            onClick={handleViewApplicants}
                        >
                            View Applicants
                        </Button>
                    </>

                )}

            </Card.Body>

        </Card>
    );
};

export default ClientRoleSection;