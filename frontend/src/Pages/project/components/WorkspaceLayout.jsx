import { Container, Row, Col } from "react-bootstrap";

import ProjectHeader from "./ProjectHeader";
import ProjectSummary from "./ProjectSummary";
import ParticipantsCard from "./ParticipantsCard";

const WorkspaceLayout = ({
    project,
    role,
    onBack,
    children,
}) => {

    return (

        <Container fluid className="py-4">

            {/* Header */}

            <Row className="mb-4">

                <Col>

                    <ProjectHeader
                        project={project}
                        onBack={onBack}
                    />

                </Col>

            </Row>

            {/* Content */}

            <Row className="g-4">

                <Col lg={8}>

                    <ProjectSummary
                        project={project}
                    />

                    {/* Student / Client / Mentor */}

                    {children}

                </Col>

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

export default WorkspaceLayout;