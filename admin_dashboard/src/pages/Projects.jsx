import React, { useEffect, useState } from "react";
import {
    Search,
    Eye,
    Pencil,
    Trash,
    Funnel,
} from "react-bootstrap-icons";
import axios from "axios";

import "../assets/css/pages/Projects.css";


const Projects = () => {

    const [projects, setProjects] =
        useState([]);

    const [stats, setStats] = useState({
        total: 0,
        available: 0,
        active: 0,
        completed: 0,
    });

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("All");

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    useEffect(() => {
        fetchProjects();
    }, []);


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

            const response =
                await axios.get(
                    "http://localhost:8080/api/admin/projects",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

            const data =
                response.data.data;

            setProjects(
                data.projects || []
            );

            setStats(
                data.stats || {
                    total: 0,
                    available: 0,
                    active: 0,
                    completed: 0,
                }
            );

        } catch (error) {

            console.error(
                "Failed to fetch projects:",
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


    const filteredProjects =
        projects.filter((project) => {

            const searchText = [
                project.title,

                project.client?.name,

                project.student?.name,

                project.mentor?.name,

                ...(project.requiredSkills || []),

                project.duration,

                project.status,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();


            const matchesSearch =
                searchText.includes(
                    search.toLowerCase()
                );


            const matchesStatus =
                statusFilter === "All" ||
                project.status === statusFilter;


            return (
                matchesSearch &&
                matchesStatus
            );
        });


    const formatDate = (date) => {

        if (!date) {
            return "-";
        }

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );
    };


    const getInitial = (name) => {

        if (!name) {
            return "?";
        }

        return name
            .charAt(0)
            .toUpperCase();
    };


    return (

        <div className="projects-page">

            {/* ================= HEADER ================= */}

            <div className="projects-header">

                <div>

                    <h1>
                        Projects
                    </h1>

                    <p>
                        View and manage all projects
                        available on Campus2Industry.
                    </p>

                </div>


                <div className="project-count">

                    <span>
                        Total Projects
                    </span>

                    <strong>
                        {stats.total}
                    </strong>

                </div>

            </div>


            {/* ================= ERROR ================= */}

            {error && (

                <div className="alert alert-danger">
                    {error}
                </div>

            )}


            {/* ================= STATS ================= */}

            <div className="project-stats">

                <div className="project-stat-card total">

                    <span>
                        Total Projects
                    </span>

                    <strong>
                        {stats.total}
                    </strong>

                </div>


                <div className="project-stat-card active">

                    <span>
                        Active Projects
                    </span>

                    <strong>
                        {stats.active}
                    </strong>

                </div>


                <div className="project-stat-card completed">

                    <span>
                        Completed Projects
                    </span>

                    <strong>
                        {stats.completed}
                    </strong>

                </div>


                <div className="project-stat-card pending">

                    <span>
                        Available Projects
                    </span>

                    <strong>
                        {stats.available}
                    </strong>

                </div>

            </div>


            {/* ================= TABLE CARD ================= */}

            <div className="projects-table-card">

                {/* TABLE HEADER */}

                <div className="projects-table-top">

                    <div>

                        <h2>
                            All Projects
                        </h2>

                        <p>
                            Complete list of projects
                            registered on the platform.
                        </p>

                    </div>


                    {/* SEARCH + FILTER */}

                    <div className="project-controls">

                        <div className="project-search">

                            <Search size={18} />

                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                        <div className="project-filter">

                            <Funnel size={17} />

                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="All">
                                    All
                                </option>

                                <option value="Available">
                                    Available
                                </option>

                                <option value="Active">
                                    Active
                                </option>

                                <option value="Completed">
                                    Completed
                                </option>

                            </select>

                        </div>

                    </div>

                </div>


                {/* ================= LOADING ================= */}

                {loading ? (

                    <div className="no-projects">

                        <h3>
                            Loading projects...
                        </h3>

                    </div>

                ) : (

                    <>

                        {/* ================= TABLE ================= */}

                        <div className="projects-table-wrapper">

                            <table className="projects-table">

                                <thead>

                                    <tr>

                                        <th>
                                            #
                                        </th>

                                        <th>
                                            Project
                                        </th>

                                        <th>
                                            Student
                                        </th>

                                        <th>
                                            Client
                                        </th>

                                        <th>
                                            Mentor
                                        </th>

                                        <th>
                                            Skills
                                        </th>

                                        <th>
                                            Duration
                                        </th>

                                        <th>
                                            Created
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        {/* <th>
                                            Actions
                                        </th> */}

                                    </tr>

                                </thead>


                                <tbody>

                                    {filteredProjects.map(
                                        (project, index) => (

                                            <tr
                                                key={
                                                    project.id
                                                }
                                            >

                                                {/* NUMBER */}

                                                <td>
                                                    {index + 1}
                                                </td>


                                                {/* PROJECT */}

                                                <td>

                                                    <div className="project-name">

                                                        <div className="project-icon">
                                                            P
                                                        </div>

                                                        <strong>
                                                            {
                                                                project.title
                                                            }
                                                        </strong>

                                                    </div>

                                                </td>


                                                {/* STUDENT */}

                                                <td>

                                                    {project.student ? (

                                                        <div className="person-info">

                                                            <div className="avatar">
                                                                {getInitial(
                                                                    project.student.name
                                                                )}
                                                            </div>

                                                            <span>
                                                                {
                                                                    project.student.name
                                                                }
                                                            </span>

                                                        </div>

                                                    ) : (

                                                        <span className="text-muted">
                                                            Not assigned
                                                        </span>

                                                    )}

                                                </td>


                                                {/* CLIENT */}

                                                <td>

                                                    {project.client ? (

                                                        <div className="person-info">

                                                            <div className="avatar client-avatar">
                                                                {getInitial(
                                                                    project.client.name
                                                                )}
                                                            </div>

                                                            <span>
                                                                {
                                                                    project.client.name
                                                                }
                                                            </span>

                                                        </div>

                                                    ) : (

                                                        <span className="text-muted">
                                                            -
                                                        </span>

                                                    )}

                                                </td>


                                                {/* MENTOR */}

                                                <td>

                                                    {project.mentor ? (

                                                        <div className="person-info">

                                                            <div className="avatar mentor-avatar">
                                                                {getInitial(
                                                                    project.mentor.name
                                                                )}
                                                            </div>

                                                            <span>
                                                                {
                                                                    project.mentor.name
                                                                }
                                                            </span>

                                                        </div>

                                                    ) : (

                                                        <span className="text-muted">
                                                            Not assigned
                                                        </span>

                                                    )}

                                                </td>


                                                {/* SKILLS */}

                                                <td>

                                                    <div className="project-skills">

                                                        {project.requiredSkills
                                                            ?.length ? (

                                                            project.requiredSkills
                                                                .slice(0, 2)
                                                                .map(
                                                                    (
                                                                        skill
                                                                    ) => (

                                                                        <span
                                                                            key={
                                                                                skill
                                                                            }
                                                                            className="technology"
                                                                        >
                                                                            {
                                                                                skill
                                                                            }
                                                                        </span>

                                                                    )
                                                                )

                                                        ) : (

                                                            <span className="text-muted">
                                                                -
                                                            </span>

                                                        )}

                                                        {project.requiredSkills
                                                            ?.length > 2 && (

                                                                <span className="technology">
                                                                    +
                                                                    {project
                                                                        .requiredSkills
                                                                        .length -
                                                                        2}
                                                                </span>

                                                            )}

                                                    </div>

                                                </td>


                                                {/* DURATION */}

                                                <td>
                                                    {
                                                        project.duration ||
                                                        "-"
                                                    }
                                                </td>


                                                {/* CREATED */}

                                                <td>
                                                    {formatDate(
                                                        project.createdAt
                                                    )}
                                                </td>


                                                {/* STATUS */}

                                                <td>

                                                    <span
                                                        className={`project-status ${project.status.toLowerCase()}`}
                                                    >
                                                        {
                                                            project.status
                                                        }
                                                    </span>

                                                </td>


                                                {/* ACTIONS */}

                                                <td>

                                                    {/* <div className="project-actions">

                                                        <button
                                                            className="project-view"
                                                            title="View Project"
                                                        >
                                                            <Eye />
                                                        </button>


                                                        <button
                                                            className="project-edit"
                                                            title="Edit Project"
                                                        >
                                                            <Pencil />
                                                        </button>


                                                        <button
                                                            className="project-delete"
                                                            title="Delete Project"
                                                        >
                                                            <Trash />
                                                        </button>

                                                    </div> */}

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>


                            {/* NO RESULTS */}

                            {filteredProjects.length === 0 && (

                                <div className="no-projects">

                                    <h3>
                                        No projects found
                                    </h3>

                                    <p>
                                        Try changing your
                                        search or filter.
                                    </p>

                                </div>

                            )}

                        </div>

                    </>

                )}

            </div>

        </div>
    );
};


export default Projects;