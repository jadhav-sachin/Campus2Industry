import { Card, Button } from "react-bootstrap";

const UserCard = ({ title, user }) => {
  if (!user) return null;

  return (
    <div className="participant-card mb-4">

      <h6>{title}</h6>

      <p className="mb-1 fw-semibold">
        {user.name}
      </p>

      {user.specialization && (
        <small className="text-muted d-block mb-2">
          {user.specialization}
        </small>
      )}

      <Button
        variant="outline-primary"
        size="sm"
      >
        View Profile
      </Button>

    </div>
  );
};

const ParticipantsCard = ({ project, role }) => {
  return (
    <Card className="workspace-card">

      <Card.Body>

        <h5 className="mb-4">
          Participants
        </h5>

        <UserCard
          title="Client"
          user={project.client}
        />

        {role !== "student" && (
          <UserCard
            title="Student"
            user={project.student}
          />
        )}

        <UserCard
          title="Mentor"
          user={project.mentor}
        />

      </Card.Body>

    </Card>
  );
};

export default ParticipantsCard;