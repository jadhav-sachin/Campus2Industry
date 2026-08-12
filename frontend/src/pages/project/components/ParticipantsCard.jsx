import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

// ========================================
// Reusable User Card
// ========================================

const UserCard = ({
  title,
  user,
  onViewProfile,
}) => {

  if (!user) {
    return null;
  }

  return (

    <div className="mb-4">

      <h6>
        {title}
      </h6>

      <p className="mb-1 fw-semibold">
        {user.name}
      </p>

      {user.email && (
        <small className="text-muted d-block mb-2">
          {user.email}
        </small>
      )}

      <Button
        variant="outline-primary"
        size="sm"
        onClick={() =>
          onViewProfile?.(user)
        }
      >
        View Profile
      </Button>

    </div>
  );
};


// ========================================
// Participants Card
// ========================================

const ParticipantsCard = ({
  project,
  role,
}) => {

  const navigate = useNavigate();


  // ========================================
  // Role-aware participants
  // ========================================

  const showClient =
    role !== "client";

  const showStudent =
    role !== "student";

  const showMentor =
    role !== "mentor";


  // ========================================
  // View Profile
  // ========================================

  const handleViewProfile = (
    participant,
    participantRole
  ) => {

    if (!participant?._id) {
      return;
    }


    // ====================================
    // Student
    // ====================================

    if (
      participantRole === "student"
    ) {

      if (role === "student") {

        navigate(
          `/student/students/${participant._id}`
        );

      } else if (
        role === "client"
      ) {

        navigate(
          `/client/students/${participant._id}`
        );

      } else if (
        role === "mentor"
      ) {

        navigate(
          `/mentor/students/${participant._id}`
        );

      }

      return;
    }


    // ====================================
    // Client
    // ====================================

    if (
      participantRole === "client"
    ) {

      // Client profile route will be
      // connected next.

      if (role === "student") {

        navigate(
          `/student/clients/${participant._id}`
        );

      } else if (
        role === "mentor"
      ) {

        navigate(
          `/mentor/clients/${participant._id}`
        );

      }

      return;
    }


    // ====================================
    // Mentor
    // ====================================

    if (
      participantRole === "mentor"
    ) {

      // Mentor profile route will be
      // connected next.

      if (role === "student") {

        navigate(
          `/student/mentors/${participant._id}`
        );

      } else if (
        role === "client"
      ) {

        navigate(
          `/client/mentors/${participant._id}`
        );

      }

    }

  };


  // ========================================
  // Render
  // ========================================

  return (

    <Card className="shadow-sm h-100">

      <Card.Body>

        <h5 className="mb-4">
          Participants
        </h5>


        {/* ====================================
                    Client
                ==================================== */}

        {showClient && (

          <UserCard
            title="Client"
            user={project?.client}
            onViewProfile={() =>
              handleViewProfile(
                project?.client,
                "client"
              )
            }
          />

        )}


        {/* ====================================
                    Student
                ==================================== */}

        {showStudent && (

          <UserCard
            title="Student"
            user={
              project?.assignedStudent
            }
            onViewProfile={() =>
              handleViewProfile(
                project?.assignedStudent,
                "student"
              )
            }
          />

        )}


        {/* ====================================
                    Mentor
                ==================================== */}

        {showMentor && (

          <UserCard
            title="Mentor"
            user={project?.mentor}
            onViewProfile={() =>
              handleViewProfile(
                project?.mentor,
                "mentor"
              )
            }
          />

        )}

      </Card.Body>

    </Card>
  );
};


export default ParticipantsCard;