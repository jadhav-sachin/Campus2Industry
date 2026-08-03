import { Card, Button } from "react-bootstrap";

const ClientRoleSection = ({ project }) => {

    return (

        <Card className="shadow-sm mt-4">

            <Card.Body>

                <Card.Title>

                    Client Actions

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

                        <Button variant="primary">

                            View Progress

                        </Button>

                    </>

                ) : (

                    <>

                        <p>

                            No student has been assigned yet.

                        </p>

                        <Button variant="success">

                            View Applicants

                        </Button>

                    </>

                )}

            </Card.Body>

        </Card>

    );

};

export default ClientRoleSection;