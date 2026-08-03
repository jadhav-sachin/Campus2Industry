import { Card, Button } from "react-bootstrap";

const ClientRoleSection = ({ project }) => {
  const { student } = project;

  return (
    <Card className="workspace-card mt-4">
      <Card.Body>

        <h4 className="mb-4">
          Assigned Student
        </h4>

        {student ? (
          <>
            <h5>{student.name}</h5>

            <Button
              variant="outline-primary"
            >
              View Profile
            </Button>
          </>
        ) : (
          <>
            <p className="text-muted">
              No student assigned yet.
            </p>

            <Button>
              View Applicants
            </Button>
          </>
        )}

      </Card.Body>
    </Card>
  );
};

export default ClientRoleSection;