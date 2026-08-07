import { Container } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";

import { projects } from "../../../data/projectsData";

import WorkspaceLayout from "../../project/components/WorkspaceLayout";
import StudentRoleSection from "./StudentRoleSection";

const StudentWorkspace = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const project = projects.find(
        (item) => item.id === Number(id)
    );

    if (!project) {
        return (
            <Container className="py-5">
                <h2>Project Not Found</h2>
            </Container>
        );
    }

    return (
        <WorkspaceLayout
            project={project}
            role="student"
            onBack={() => navigate(-1)}
        >
            <StudentRoleSection project={project} />
        </WorkspaceLayout>
    );
};

export default StudentWorkspace;