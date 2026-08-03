import { Card, Button } from "react-bootstrap";

const MentorRoleSection = ({ project }) => {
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
              View Student
            </Button>
          </>
        ) : (
          <p className="text-muted">
            Student has not been assigned.
          </p>
        )}

      </Card.Body>
    </Card>
  );
};

export default MentorRoleSection;