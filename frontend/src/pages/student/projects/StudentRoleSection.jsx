import { Card, Button, ListGroup } from "react-bootstrap";

const StudentRoleSection = ({ project }) => {
  const { mentor } = project;

  // Temporary dummy mentors
  const availableMentors = [
    {
      id: 1,
      name: "Dr. Rajesh Sharma",
      specialization: "MERN Stack",
    },
    {
      id: 2,
      name: "Prof. Neha Patel",
      specialization: "Artificial Intelligence",
    },
  ];

  return (
    <Card className="workspace-card mt-4">
      <Card.Body>

        <h4 className="mb-4">
          Mentor
        </h4>

        {mentor ? (
          <>
            <h5>{mentor.name}</h5>

            <p className="text-muted">
              {mentor.specialization}
            </p>

            <Button
              variant="outline-primary"
            >
              View Profile
            </Button>
          </>
        ) : (
          <>
            <p className="text-muted">
              No mentor assigned yet.
            </p>

            <ListGroup className="mt-3">

              {availableMentors.map((item) => (
                <ListGroup.Item
                  key={item.id}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div>
                    <strong>{item.name}</strong>

                    <div className="small text-muted">
                      {item.specialization}
                    </div>
                  </div>

                  <Button size="sm">
                    Request Mentor
                  </Button>

                </ListGroup.Item>
              ))}

            </ListGroup>
          </>
        )}

      </Card.Body>
    </Card>
  );
};

export default StudentRoleSection;