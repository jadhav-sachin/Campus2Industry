import { Container, Row, Col } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

import { projects } from "../../data/projectsData";

import ProjectHeader from "./components/ProjectHeader";
import ProjectSummary from "./components/ProjectSummary";
import ParticipantsCard from "./components/ParticipantsCard";

import StudentRoleSection from "./components/StudentRoleSection";
import ClientRoleSection from "./components/ClientRoleSection";
import MentorRoleSection from "./components/MentorRoleSection";

const ProjectWorkspace = ({ role }) => {
    const navigate = useNavigate();
    const { id } = useParams();

    // Later this will come from API
    const project = projects.find((p) => p.id === Number(id));

    if (!project) {
        return (
            <Container className="py-5">
                <h3>Project not found</h3>
            </Container>
        );
    }

    const renderRoleSection = () => {
        switch (role) {
            case "student":
                return <StudentRoleSection project={project} />;

            case "client":
                return <ClientRoleSection project={project} />;

            case "mentor":
                return <MentorRoleSection project={project} />;

            default:
                return null;
        }
    };

    return (
        <Container fluid className="project-workspace py-4">

            <Row className="mb-4">
                <Col>

                    <ProjectHeader
                        project={project}
                        onBack={() => navigate(-1)}
                    />

                </Col>
            </Row>

            <Row className="g-4">

                {/* Left */}

                <Col lg={8}>

                    <ProjectSummary
                        project={project}
                    />

                    {renderRoleSection()}

                </Col>

                {/* Right */}

                <Col lg={4}>

                    <ParticipantsCard
                        project={project}
                        role={role}
                    />

                </Col>

            </Row>

        </Container>
    );
};

export default ProjectWorkspace;