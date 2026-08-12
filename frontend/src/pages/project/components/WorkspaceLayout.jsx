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

            {/* ========================================
                Header
            ======================================== */}

            <Row className="mb-4">

                <Col>

                    <ProjectHeader
                        project={project}
                        onBack={onBack}
                    />

                </Col>

            </Row>


            {/* ========================================
                Project Information
                Summary + Participants
            ======================================== */}

            <Row className="g-4 align-items-stretch">

                {/* ------------------------------------
                    Project Summary
                ------------------------------------ */}

                <Col
                    lg={8}
                >
                    <div className="w-100 h-100">
                        <ProjectSummary
                            project={project}
                        />
                    </div>
                </Col>


                {/* ------------------------------------
                    Participants
                ------------------------------------ */}

                <Col
                    lg={4}
                    className="d-flex"
                >
                    <div className="w-100 h-100">
                        <ParticipantsCard
                            project={project}
                            role={role}
                        />
                    </div>
                </Col>

            </Row>


            {/* ========================================
                Role Dashboard
                Full Width
            ======================================== */}

            <Row className="mt-0">

                <Col xs={12}>

                    {children}

                </Col>

            </Row>

        </Container>

    );

};

export default WorkspaceLayout;