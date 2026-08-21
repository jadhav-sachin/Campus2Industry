import React, { useEffect, useState } from "react";
import {
    Search,
    Person,
    People,
    Building,
    Eye,
    Pencil,
    Trash,
} from "react-bootstrap-icons";

import {
    Modal,
    Button,
    Form,
} from "react-bootstrap";
import axios from "axios";

import "../assets/css/pages/Users.css";


const Users = () => {

    const [activeTab, setActiveTab] =
        useState("students");

    const [search, setSearch] =
        useState("");

    const [students, setStudents] =
        useState([]);

    const [mentors, setMentors] =
        useState([]);

    const [clients, setClients] =
        useState([]);

    const [counts, setCounts] = useState({
        total: 0,
        students: 0,
        mentors: 0,
        clients: 0,
    });

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    // ========================================
    // EDIT USER MODAL
    // ========================================

    const [showEditModal, setShowEditModal] =
        useState(false);

    const [selectedUser, setSelectedUser] =
        useState(null);

    const [editData, setEditData] =
        useState({});


    // ========================================
    // VIEW USER MODAL
    // ========================================

    const [showViewModal, setShowViewModal] =
        useState(false);

    const [viewUser, setViewUser] =
        useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);


    const fetchUsers = async () => {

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
                    "http://localhost:8080/api/admin/users",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );

            const data =
                response.data.data;

            setStudents(
                data.students || []
            );

            setMentors(
                data.mentors || []
            );

            setClients(
                data.clients || []
            );

            setCounts(
                data.counts || {
                    total: 0,
                    students: 0,
                    mentors: 0,
                    clients: 0,
                }
            );

        } catch (error) {

            console.error(
                "Error fetching admin users:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to load users."
            );

        } finally {

            setLoading(false);

        }
    };


    const getData = () => {

        if (activeTab === "students") {
            return students;
        }

        if (activeTab === "mentors") {
            return mentors;
        }

        return clients;
    };


    const filteredData =
        getData().filter((user) => {

            const values =
                Object.values(user)
                    .flat()
                    .join(" ")
                    .toLowerCase();

            return values.includes(
                search.toLowerCase()
            );
        });



    // ========================================
    // EDIT USER
    // ========================================

    const handleEdit = (user) => {

        setSelectedUser(user);

        if (activeTab === "students") {

            setEditData({
                name: user.name || "",
                email: user.email || "",
                college: user.college || "",
                department: user.department || "",
                academicYear: user.academicYear || "",
                status: user.status || "",
            });

        } else if (activeTab === "mentors") {

            setEditData({
                name: user.name || "",
                email: user.email || "",
                expertise: Array.isArray(user.expertise)
                    ? user.expertise.join(", ")
                    : user.expertise || "",
                experience: user.experience || "",
                status: user.status || "",
            });

        } else {

            setEditData({
                company: user.company || "",
                email: user.email || "",
                industry: user.industry || "",
                location: user.location || "",
                status: user.status || "",
            });
        }

        setShowEditModal(true);
    };

    const handleEditChange = (e) => {

        const { name, value } = e.target;

        setEditData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // ========================================
    // UPDATE USER
    // ========================================

    const handleUpdate = async () => {

        try {

            if (!selectedUser) {
                return;
            }

            const token =
                localStorage.getItem("token");

            if (!token) {
                alert("Authentication token not found.");
                return;
            }

            const updatedData = {
                ...editData,
            };

            // Convert mentor expertise
            if (
                activeTab === "mentors" &&
                typeof updatedData.expertise === "string"
            ) {

                updatedData.expertise =
                    updatedData.expertise
                        .split(",")
                        .map((item) => item.trim())
                        .filter(Boolean);
            }

            await axios.put(
                `http://localhost:8080/api/admin/users/${selectedUser.id}`,
                updatedData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("User updated successfully.");

            setShowEditModal(false);
            setSelectedUser(null);
            setEditData({});

            // Fetch fresh data
            await fetchUsers();

        } catch (error) {

            console.error(
                "Update user error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to update user."
            );
        }
    };

    // ========================================
    // DELETE USER
    // ========================================

    const handleDelete = async (user) => {

    const userName =
        activeTab === "clients"
            ? user.company
            : user.name;

    const confirmDelete = window.confirm(
        `Are you sure you want to delete ${userName || "this user"}?`
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Authentication token not found.");
            return;
        }

        const userId = user.id || user._id;

        console.log("Deleting user ID:", userId);

        if (!userId) {
            alert("User ID not found.");
            return;
        }

        await axios.delete(
            `http://localhost:8080/api/admin/users/${userId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        alert("User deleted successfully.");

        await fetchUsers();

    } catch (error) {

        console.error("Delete user error:", error);

        console.log(
            "Backend response:",
            error.response?.data
        );

        alert(
            error.response?.data?.message ||
            "Failed to delete user."
        );
    }
};

    const handleView = (user) => {

        setViewUser(user);

        setShowViewModal(true);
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
        <div className="users-page">

            {/* HEADER */}

            <div className="users-header">

                <div>

                    <h1>Users</h1>

                    <p>
                        Manage students, mentors and
                        clients registered on
                        Campus2Industry.
                    </p>

                </div>


                <div className="total-users">

                    <span>
                        Total Users
                    </span>

                    <strong>
                        {counts.total}
                    </strong>

                </div>

            </div>


            {/* ERROR */}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}


            {/* USER TYPE CARDS */}

            <div className="user-type-cards">

                <button
                    className={`user-type-card students-card ${activeTab === "students"
                        ? "selected"
                        : ""
                        }`}
                    onClick={() => {
                        setActiveTab("students");
                        setSearch("");
                    }}
                >

                    <div className="user-type-icon">
                        <People size={25} />
                    </div>

                    <div>

                        <span>
                            Students
                        </span>

                        <strong>
                            {counts.students}
                        </strong>

                    </div>

                </button>


                <button
                    className={`user-type-card mentors-card ${activeTab === "mentors"
                        ? "selected"
                        : ""
                        }`}
                    onClick={() => {
                        setActiveTab("mentors");
                        setSearch("");
                    }}
                >

                    <div className="user-type-icon">
                        <Person size={25} />
                    </div>

                    <div>

                        <span>
                            Mentors
                        </span>

                        <strong>
                            {counts.mentors}
                        </strong>

                    </div>

                </button>


                <button
                    className={`user-type-card clients-card ${activeTab === "clients"
                        ? "selected"
                        : ""
                        }`}
                    onClick={() => {
                        setActiveTab("clients");
                        setSearch("");
                    }}
                >

                    <div className="user-type-icon">
                        <Building size={25} />
                    </div>

                    <div>

                        <span>
                            Clients
                        </span>

                        <strong>
                            {counts.clients}
                        </strong>

                    </div>

                </button>

            </div>


            {/* TABLE */}

            <div className="users-table-card">

                <div className="table-top">

                    <div>

                        <h2>
                            {activeTab === "students" &&
                                "Student Details"}

                            {activeTab === "mentors" &&
                                "Mentor Details"}

                            {activeTab === "clients" &&
                                "Client Details"}
                        </h2>

                        <p>
                            View registered{" "}
                            {activeTab} on
                            Campus2Industry.
                        </p>

                    </div>


                    <div className="user-search">

                        <Search size={18} />

                        <input
                            type="text"
                            placeholder={
                                `Search ${activeTab}...`
                            }
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                </div>


                {loading ? (

                    <div className="no-users">

                        Loading users...

                    </div>

                ) : (

                    <>

                        {/* STUDENTS */}

                        {activeTab === "students" && (

                            <div className="table-responsive">

                                <table className="users-table">

                                    <thead>

                                        <tr>
                                            <th>#</th>
                                            <th>Student</th>
                                            <th>Email</th>
                                            <th>College</th>
                                            <th>Department</th>
                                            <th>Academic Year</th>
                                            <th>Skills</th>
                                            <th>Projects</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>

                                    </thead>


                                    <tbody>

                                        {filteredData.map(
                                            (student, index) => (

                                                <tr
                                                    key={
                                                        student.id
                                                    }
                                                >

                                                    <td>
                                                        {index + 1}
                                                    </td>


                                                    <td>

                                                        <div className="person-info">

                                                            <div className="avatar">
                                                                {getInitial(
                                                                    student.name
                                                                )}
                                                            </div>

                                                            <strong>
                                                                {
                                                                    student.name
                                                                }
                                                            </strong>

                                                        </div>

                                                    </td>


                                                    <td>
                                                        {
                                                            student.email
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            student.college
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            student.department
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            student.academicYear
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            student.skills
                                                                ?.length
                                                                ? student.skills.join(
                                                                    ", "
                                                                )
                                                                : "-"
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            student.projects
                                                        }
                                                    </td>


                                                    <td>

                                                        <span
                                                            className={`status ${student.status.toLowerCase()
                                                                }`}
                                                        >
                                                            {
                                                                student.status
                                                            }
                                                        </span>

                                                    </td>


                                                    <td>

                                                        <div className="action-buttons">

                                                            <button
                                                                className="view-btn"
                                                                title="View"
                                                                onClick={() => handleView(student)}
                                                            >
                                                                <Eye />
                                                            </button>

                                                            <button
                                                                className="edit-btn"
                                                                title="Edit"
                                                                onClick={() => handleEdit(student)}
                                                            >
                                                                <Pencil />
                                                            </button>

                                                            <button
                                                                className="delete-btn"
                                                                title="Delete"
                                                                onClick={() => handleDelete(student)}
                                                            >
                                                                <Trash />
                                                            </button>

                                                        </div>

                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}


                        {/* MENTORS */}

                        {activeTab === "mentors" && (

                            <div className="table-responsive">

                                <table className="users-table">

                                    <thead>

                                        <tr>
                                            <th>#</th>
                                            <th>Mentor</th>
                                            <th>Email</th>
                                            <th>Expertise</th>
                                            <th>Experience</th>
                                            <th>Projects</th>
                                            <th>Students</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>

                                    </thead>


                                    <tbody>

                                        {filteredData.map(
                                            (mentor, index) => (

                                                <tr
                                                    key={
                                                        mentor.id
                                                    }
                                                >

                                                    <td>
                                                        {index + 1}
                                                    </td>


                                                    <td>

                                                        <div className="person-info">

                                                            <div className="avatar mentor-avatar">
                                                                {getInitial(
                                                                    mentor.name
                                                                )}
                                                            </div>

                                                            <strong>
                                                                {
                                                                    mentor.name
                                                                }
                                                            </strong>

                                                        </div>

                                                    </td>


                                                    <td>
                                                        {
                                                            mentor.email
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            Array.isArray(
                                                                mentor.expertise
                                                            )
                                                                ? mentor.expertise.join(
                                                                    ", "
                                                                )
                                                                : mentor.expertise
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            mentor.experience
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            mentor.projects
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            mentor.students
                                                        }
                                                    </td>


                                                    <td>

                                                        <span
                                                            className={`status ${mentor.status.toLowerCase()
                                                                }`}
                                                        >
                                                            {
                                                                mentor.status
                                                            }
                                                        </span>

                                                    </td>


                                                    <td>

                                                        <div className="action-buttons">

                                                            <button
                                                                className="view-btn"
                                                                title="View"
                                                                onClick={() => handleView(mentor)}
                                                            >
                                                                <Eye />
                                                            </button>

                                                            <button
                                                                className="edit-btn"
                                                                title="Edit"
                                                                onClick={() => handleEdit(mentor)}
                                                            >
                                                                <Pencil />
                                                            </button>

                                                            <button
                                                                className="delete-btn"
                                                                title="Delete"
                                                                onClick={() => handleDelete(mentor)}
                                                            >
                                                                <Trash />
                                                            </button>

                                                        </div>

                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}


                        {/* CLIENTS */}

                        {activeTab === "clients" && (

                            <div className="table-responsive">

                                <table className="users-table">

                                    <thead>

                                        <tr>
                                            <th>#</th>
                                            <th>Client</th>
                                            <th>Email</th>
                                            <th>Industry</th>
                                            <th>Total Projects</th>
                                            <th>Active Projects</th>
                                            <th>Location</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>

                                    </thead>


                                    <tbody>

                                        {filteredData.map(
                                            (client, index) => (

                                                <tr
                                                    key={
                                                        client.id
                                                    }
                                                >

                                                    <td>
                                                        {index + 1}
                                                    </td>


                                                    <td>

                                                        <div className="person-info">

                                                            <div className="avatar client-avatar">
                                                                {getInitial(
                                                                    client.company
                                                                )}
                                                            </div>

                                                            <strong>
                                                                {
                                                                    client.company
                                                                }
                                                            </strong>

                                                        </div>

                                                    </td>


                                                    <td>
                                                        {
                                                            client.email
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            client.industry
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            client.projects
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            client.activeProjects
                                                        }
                                                    </td>


                                                    <td>
                                                        {
                                                            client.location
                                                        }
                                                    </td>


                                                    <td>

                                                        <span
                                                            className={`status ${client.status.toLowerCase()
                                                                }`}
                                                        >
                                                            {
                                                                client.status
                                                            }
                                                        </span>

                                                    </td>

                                                    <td>

                                                        <div className="action-buttons">

                                                            <button
                                                                className="view-btn"
                                                                title="View"
                                                                onClick={() => handleView(client)}
                                                            >
                                                                <Eye />
                                                            </button>

                                                            <button
                                                                className="edit-btn"
                                                                title="Edit"
                                                                onClick={() => handleEdit(client)}
                                                            >
                                                                <Pencil />
                                                            </button>

                                                            <button
                                                                className="delete-btn"
                                                                title="Delete"
                                                                onClick={() => handleDelete(client)}
                                                            >
                                                                <Trash />
                                                            </button>

                                                        </div>

                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}


                        {filteredData.length === 0 && (

                            <div className="no-users">
                                No {activeTab} found.
                            </div>

                        )}

                    </>

                )}

            </div>

            {/* =========================================
    EDIT USER MODAL
========================================= */}

            <Modal
                show={showEditModal}
                onHide={() => setShowEditModal(false)}
                centered
            >
                <Modal.Header closeButton>

                    <Modal.Title>
                        Edit {
                            activeTab === "students"
                                ? "Student"
                                : activeTab === "mentors"
                                    ? "Mentor"
                                    : "Client"
                        }
                    </Modal.Title>

                </Modal.Header>


                <Modal.Body>

                    <Form>

                        {/* ==============================
                STUDENT
            ============================== */}

                        {activeTab === "students" && (
                            <>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Name
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={editData.name || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Email
                                    </Form.Label>

                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={editData.email || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        College
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="college"
                                        value={editData.college || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Department
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="department"
                                        value={editData.department || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Academic Year
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="academicYear"
                                        value={editData.academicYear || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Status
                                    </Form.Label>

                                    <Form.Select
                                        name="status"
                                        value={editData.status || ""}
                                        onChange={handleEditChange}
                                    >

                                        <option value="">
                                            Select Status
                                        </option>

                                        <option value="Active">
                                            Active
                                        </option>

                                        <option value="Inactive">
                                            Inactive
                                        </option>

                                    </Form.Select>

                                </Form.Group>

                            </>
                        )}


                        {/* ==============================
                MENTOR
            ============================== */}

                        {activeTab === "mentors" && (
                            <>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Name
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={editData.name || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Email
                                    </Form.Label>

                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={editData.email || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Expertise
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="expertise"
                                        value={editData.expertise || ""}
                                        onChange={handleEditChange}
                                        placeholder="React, Node.js, MongoDB"
                                    />

                                    <Form.Text>
                                        Separate skills with commas.
                                    </Form.Text>

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Experience
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="experience"
                                        value={editData.experience || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Status
                                    </Form.Label>

                                    <Form.Select
                                        name="status"
                                        value={editData.status || ""}
                                        onChange={handleEditChange}
                                    >

                                        <option value="">
                                            Select Status
                                        </option>

                                        <option value="Active">
                                            Active
                                        </option>

                                        <option value="Inactive">
                                            Inactive
                                        </option>

                                    </Form.Select>

                                </Form.Group>

                            </>
                        )}


                        {/* ==============================
                CLIENT
            ============================== */}

                        {activeTab === "clients" && (
                            <>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Company
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="company"
                                        value={editData.company || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Email
                                    </Form.Label>

                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={editData.email || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Industry
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="industry"
                                        value={editData.industry || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Location
                                    </Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="location"
                                        value={editData.location || ""}
                                        onChange={handleEditChange}
                                    />

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Status
                                    </Form.Label>

                                    <Form.Select
                                        name="status"
                                        value={editData.status || ""}
                                        onChange={handleEditChange}
                                    >

                                        <option value="">
                                            Select Status
                                        </option>

                                        <option value="Active">
                                            Active
                                        </option>

                                        <option value="Inactive">
                                            Inactive
                                        </option>

                                    </Form.Select>

                                </Form.Group>

                            </>
                        )}

                    </Form>

                </Modal.Body>


                <Modal.Footer>

                    <Button
                        variant="secondary"
                        onClick={() => {
                            setShowEditModal(false);
                            setSelectedUser(null);
                            setEditData({});
                        }}
                    >
                        Cancel
                    </Button>


                    <Button
                        variant="primary"
                        onClick={handleUpdate}
                    >
                        Update
                    </Button>

                </Modal.Footer>

            </Modal>

            {/* =========================================
    VIEW USER MODAL
========================================= */}

            <Modal
                show={showViewModal}
                onHide={() => setShowViewModal(false)}
                centered
                size="lg"
            >
                <Modal.Header closeButton>
                    <Modal.Title>
                        User Details
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>

                    {viewUser && (

                        <div>

                            {Object.entries(viewUser).map(
                                ([key, value]) => (

                                    <div
                                        key={key}
                                        className="d-flex justify-content-between border-bottom py-2"
                                    >

                                        <strong>
                                            {key}
                                        </strong>

                                        <span>
                                            {Array.isArray(value)
                                                ? value.join(", ")
                                                : String(value ?? "-")}
                                        </span>

                                    </div>
                                )
                            )}

                        </div>
                    )}

                </Modal.Body>

                <Modal.Footer>

                    <Button
                        variant="secondary"
                        onClick={() =>
                            setShowViewModal(false)
                        }
                    >
                        Close
                    </Button>

                </Modal.Footer>

            </Modal>

        </div>
    );
};


export default Users;