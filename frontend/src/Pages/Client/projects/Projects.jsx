import { useMemo, useState } from "react";
import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import ProjectNav from "../../project/ProjectNav";
import ProjectFilters from "../../project/ProjectFilters";
import ProjectCard from "../../project/ProjectCard";
import ProjectDetailsModal from "../../project/ProjectDetailsModal";
import Footer from "../../public/Footer"

import { projects } from "../../../data/projectsData";

const ClientProjects = () => {
    console.log("CLIENT PROJECTS");
    const navigate = useNavigate();

    /* ---------------- Tabs ---------------- */

    const tabs = [
        { key: "available", label: "Available" },
        { key: "active", label: "Active" },
        { key: "completed", label: "Completed" },
    ];

    const [activeTab, setActiveTab] = useState("available");

    /* ---------------- Filters ---------------- */

    const [search, setSearch] = useState("");
    const [skill, setSkill] = useState("");
    const [duration, setDuration] = useState("");
    const [sort, setSort] = useState("");

    /* ---------------- Modal ---------------- */

    const [showModal, setShowModal] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    /* ---------------- Actions ---------------- */

    const handleCardClick = (project) => {

        if (activeTab === "available") {
            setSelectedProject(project);
            setShowModal(true);
            return;
        }

        navigate(`/client/projects/${project.id}`);
    };

    const handleEdit = (project) => {
        console.log("Edit Project", project);
    };

    const handleViewApplicants = (project) => {
        navigate("/client/applicants");
    };

    /* ---------------- Filter Projects ---------------- */

    const filteredProjects = useMemo(() => {

        let data = projects.filter(
            (project) => project.status === activeTab
        );

        if (search) {
            data = data.filter((project) =>
                project.title
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        if (skill) {
            data = data.filter((project) =>
                project.skills.includes(skill)
            );
        }

        if (duration) {
            data = data.filter(
                (project) => project.duration === duration
            );
        }

        if (sort === "latest") {
            data = [...data].reverse();
        }

        return data;

    }, [activeTab, search, skill, duration, sort]);

    return (
        <>
            <div>
                <ProjectNav
                    tabs={tabs}
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                />

                <div className="mt-4" />

                <ProjectFilters
                    search={search}
                    setSearch={setSearch}
                    skill={skill}
                    setSkill={setSkill}
                    duration={duration}
                    setDuration={setDuration}
                    sort={sort}
                    setSort={setSort}
                />

                <Row className="g-4 mt-2">

                    {filteredProjects.map((project) => (

                        <Col
                            xl={4}
                            lg={6}
                            md={6}
                            xs={12}
                            key={project.id}
                        >

                            <ProjectCard
                                project={project}
                                role="client"
                                tab={activeTab}
                                onCardClick={handleCardClick}
                                onEdit={handleEdit}
                            />

                        </Col>

                    ))}

                </Row>

                <ProjectDetailsModal
                    show={showModal}
                    onHide={() => setShowModal(false)}
                    project={selectedProject}
                    role="client"
                    onEdit={handleEdit}
                    onViewApplicants={handleViewApplicants}
                />
                <Footer/>
            </div>

        </>
    );
};

export default ClientProjects;