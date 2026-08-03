import { Card, Button } from "react-bootstrap";

const MentorRoleSection = ({ project }) => {

    return (

        <Card className="shadow-sm mt-4">

            <Card.Body>

                <Card.Title>
                    Mentor Dashboard
                </Card.Title>

                <hr />

                {project.student ? (

                    <>

                        <p>

                            <strong>Assigned Student:</strong>

                        </p>

                        <p>

                            {project.student.name}

                        </p>

                        <div className="d-flex gap-2 flex-wrap">

                            <Button variant="primary">
                                Review Progress
                            </Button>

                            <Button variant="outline-success">
                                Send Feedback
                            </Button>

                        </div>

                    </>

                ) : (

                    <p>
                        No student has been assigned yet.
                    </p>

                )}

            </Card.Body>

        </Card>

    );

};

export default MentorRoleSection;