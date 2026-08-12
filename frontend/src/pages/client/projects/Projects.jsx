import { useEffect, useMemo, useState } from "react";
import { Row, Col, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import ProjectNav from "../../project/ProjectNav";
import ProjectFilters from "../../project/ProjectFilters";
import ProjectCard from "../../project/ProjectCard";
import ProjectDetailsModal from "../../project/ProjectDetailsModal";
import EditProjectModal from "./EditProjectModal";
import DeleteProjectModal from "./DeleteProjectModal";

const ClientProjects = () => {

    const navigate = useNavigate();


    // ========================================
    // Projects
    // ========================================

    const [projects, setProjects] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [projectToDelete, setProjectToDelete] = useState(null);
    // ========================================
    // Tabs
    // ========================================

    const tabs = [
        {
            key: "available",
            label: "Available",
        },
        {
            key: "active",
            label: "Active",
        },
        {
            key: "completed",
            label: "Completed",
        },
    ];


    const [activeTab, setActiveTab] =
        useState("available");


    // ========================================
    // Filters
    // ========================================

    const [search, setSearch] = useState("");

    const [skill, setSkill] = useState("");

    const [duration, setDuration] = useState("");

    const [sort, setSort] = useState("");


    // ========================================
    // Details Modal
    // ========================================

    const [showModal, setShowModal] =
        useState(false);

    const [selectedProject, setSelectedProject] =
        useState(null);


    // ========================================
    // Edit Modal
    // ========================================

    const [showEditModal, setShowEditModal] =
        useState(false);

    const [projectToEdit, setProjectToEdit] =
        useState(null);



    const handleDelete = (project) => {

        setProjectToDelete(project);

        setShowDeleteModal(true);

    };


    const handleCloseDeleteModal = () => {

        setShowDeleteModal(false);

        setProjectToDelete(null);

    };


    const handleProjectDeleted = (projectId) => {

        setProjects((previousProjects) =>
            previousProjects.filter(
                (project) => project._id !== projectId
            )
        );

        setProjectToDelete(null);

        setShowDeleteModal(false);

    };

    // ========================================
    // Fetch Client Projects
    // ========================================

    const fetchProjects = async () => {

        try {

            setLoading(true);

            setError("");


            const token =
                localStorage.getItem("token");


            if (!token) {

                setError(
                    "Authentication token not found."
                );

                return;
            }


            const response = await axios.get(
                "http://localhost:8080/api/project/client",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );


            setProjects(
                response.data?.data || []
            );


        } catch (error) {

            console.error(
                "Failed to fetch client projects:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to load projects."
            );


        } finally {

            setLoading(false);

        }

    };


    // ========================================
    // Initial Load
    // ========================================

    useEffect(() => {

        fetchProjects();

    }, []);


    // ========================================
    // Card Click
    // ========================================

    const handleCardClick = (project) => {

        if (activeTab === "available") {

            setSelectedProject(project);

            setShowModal(true);

            return;
        }


        navigate(
            `/client/projects/${project._id}`
        );

    };


    // ========================================
    // Edit Project
    // ========================================

    const handleEdit = (project) => {

        // Close details modal if it is open

        setShowModal(false);


        // Store selected project

        setProjectToEdit(project);


        // Open edit modal

        setShowEditModal(true);

    };


    // ========================================
    // Project Updated
    // ========================================

    const handleProjectUpdated = (
        updatedProject
    ) => {

        setProjects((previousProjects) =>
            previousProjects.map((project) =>
                project._id === updatedProject._id
                    ? updatedProject
                    : project
            )
        );


        // Clear edit state

        setProjectToEdit(null);

        setShowEditModal(false);

    };


    // ========================================
    // Close Edit Modal
    // ========================================

    const handleCloseEditModal = () => {

        setShowEditModal(false);

        setProjectToEdit(null);

    };


    // ========================================
    // View Applicants
    // ========================================

    const handleViewApplicants = (project) => {

        navigate(
            `/client/applicants?projectId=${project._id}`
        );

    };


    // ========================================
    // Filter Projects
    // ========================================

    const filteredProjects = useMemo(() => {

        let data = projects.filter(
            (project) =>
                project.status?.toLowerCase() ===
                activeTab
        );


        // --------------------------------
        // Search
        // --------------------------------

        if (search) {

            data = data.filter(
                (project) =>
                    project.title
                        ?.toLowerCase()
                        .includes(
                            search.toLowerCase()
                        )
            );

        }


        // --------------------------------
        // Skill
        // --------------------------------

        if (skill) {

            data = data.filter(
                (project) =>
                    project.requiredSkills?.some(
                        (projectSkill) =>
                            projectSkill.toLowerCase() ===
                            skill.toLowerCase()
                    )
            );

        }


        // --------------------------------
        // Duration
        // --------------------------------

        if (duration) {

            data = data.filter(
                (project) =>
                    project.duration === duration
            );

        }


        // --------------------------------
        // Sort
        // --------------------------------

        if (sort === "latest") {

            data = [...data].sort(
                (a, b) =>
                    new Date(b.createdAt) -
                    new Date(a.createdAt)
            );

        }


        if (sort === "duration-low") {

            data = [...data].sort(
                (a, b) =>
                    getDurationValue(a.duration) -
                    getDurationValue(b.duration)
            );

        }


        if (sort === "duration-high") {

            data = [...data].sort(
                (a, b) =>
                    getDurationValue(b.duration) -
                    getDurationValue(a.duration)
            );

        }


        return data;

    }, [
        projects,
        activeTab,
        search,
        skill,
        duration,
        sort,
    ]);


    // ========================================
    // Duration Helper
    // ========================================

    const getDurationValue = (duration) => {

        if (!duration) {
            return 0;
        }


        const value = parseInt(
            duration,
            10
        );


        return Number.isNaN(value)
            ? 0
            : value;

    };


    // ========================================
    // Loading
    // ========================================

    if (loading) {

        return (
            <div className="py-5 text-center">

                <Spinner animation="border" />

                <p className="text-muted mt-3">
                    Loading projects...
                </p>

            </div>
        );

    }


    return (

        <>

            <div>

                {/* ========================================
                    Error
                ======================================== */}

                {error && (

                    <Alert
                        variant="danger"
                        className="mb-4"
                    >
                        {error}
                    </Alert>

                )}


                {/* ========================================
                    Project Navigation
                ======================================== */}

                <ProjectNav
                    tabs={tabs}
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                />


                <div className="mt-4" />


                {/* ========================================
                    Filters
                ======================================== */}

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


                {/* ========================================
                    Project Cards
                ======================================== */}

                <Row className="g-4 mt-2">

                    {filteredProjects.map(
                        (project) => (

                            <Col
                                xl={4}
                                lg={6}
                                md={6}
                                xs={12}
                                key={project._id}
                            >

                                <ProjectCard
                                    project={project}
                                    role="client"
                                    tab={activeTab}
                                    onCardClick={handleCardClick}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />

                            </Col>

                        )
                    )}

                </Row>


                {/* ========================================
                    Empty State
                ======================================== */}

                {filteredProjects.length === 0 && (

                    <div className="text-center py-5">

                        <h5>
                            No projects found
                        </h5>

                        <p className="text-muted mb-0">

                            {search ||
                                skill ||
                                duration
                                ? "Try changing your filters."
                                : `You don't have any ${activeTab} projects yet.`
                            }

                        </p>

                    </div>

                )}


                {/* ========================================
                    Project Details Modal
                ======================================== */}

                <ProjectDetailsModal
                    show={showModal}
                    onHide={() =>
                        setShowModal(false)
                    }
                    project={selectedProject}
                    role="client"
                    onEdit={handleEdit}
                    onViewApplicants={
                        handleViewApplicants
                    }
                />


                {/* ========================================
                    Edit Project Modal
                ======================================== */}

                <EditProjectModal
                    show={showEditModal}
                    onHide={
                        handleCloseEditModal
                    }
                    project={projectToEdit}
                    onProjectUpdated={
                        handleProjectUpdated
                    }
                />

                <DeleteProjectModal
                    show={showDeleteModal}
                    onHide={handleCloseDeleteModal}
                    project={projectToDelete}
                    onProjectDeleted={handleProjectDeleted}
                />
            </div>

        </>

    );

};


export default ClientProjects;