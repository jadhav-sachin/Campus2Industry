import React, { useEffect, useState } from "react";
import {
    Card,
    Button,
    Form,
    Spinner,
} from "react-bootstrap";

import {
    FaGraduationCap,
    FaCalendarAlt,
    FaEdit,
    FaSave,
    FaTimes,
} from "react-icons/fa";

import axios from "axios";

import "../../../assets/CSS/Pages/Student/Profile/SE.css";

const Education = ({
    profile,
    onProfileUpdated,
    mode = "edit",
}) => {

    const isReadOnly = mode === "view";

    const [isEditing, setIsEditing] =
        useState(false);

    const [saving, setSaving] =
        useState(false);

    const [error, setError] =
        useState("");

    const [formData, setFormData] = useState({
        collegeName: "",
        department: "",
        academicYear: "",
    });


    // ========================================
    // Load Profile Data
    // ========================================

    useEffect(() => {

        if (!profile) {
            return;
        }

        setFormData({
            collegeName:
                profile.collegeName || "",

            department:
                profile.department || "",

            academicYear:
                profile.academicYear || "",
        });

    }, [profile]);


    // ========================================
    // Handle Change
    // ========================================

    const handleChange = (e) => {

        const {
            name,
            value,
        } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

    };


    // ========================================
    // Start Editing
    // ========================================

    const handleStartEditing = () => {

        if (isReadOnly) {
            return;
        }

        setError("");
        setIsEditing(true);

    };


    // ========================================
    // Cancel
    // ========================================

    const handleCancel = () => {

        setFormData({
            collegeName:
                profile.collegeName || "",

            department:
                profile.department || "",

            academicYear:
                profile.academicYear || "",
        });

        setError("");
        setIsEditing(false);

    };


    // ========================================
    // Save
    // ========================================

    const handleSave = async () => {

        try {

            setSaving(true);
            setError("");

            const token =
                localStorage.getItem("token");


            if (!token) {

                setError(
                    "You are not authenticated."
                );

                return;
            }


            const response =
                await axios.put(
                    "http://localhost:8080/api/student/profile",
                    {
                        collegeName:
                            formData.collegeName,

                        department:
                            formData.department,

                        academicYear:
                            formData.academicYear,
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    }
                );


            onProfileUpdated(
                response.data.data
            );

            setIsEditing(false);

        } catch (error) {

            console.error(
                "Failed to update education:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to update education."
            );

        } finally {

            setSaving(false);

        }

    };


    // ========================================
    // Safety
    // ========================================

    if (!profile) {
        return null;
    }


    // ========================================
    // Render
    // ========================================

    return (

        <Card>

            <Card.Body>

                <div className="
                    d-flex
                    justify-content-between
                    align-items-center
                    mb-4
                ">

                    <h5 className="card-title mb-0">

                        <FaGraduationCap
                            className="me-2 text-primary"
                        />

                        Education

                    </h5>


                    {!isReadOnly &&
                        !isEditing && (

                        <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={
                                handleStartEditing
                            }
                        >

                            <FaEdit className="me-1" />

                            Edit

                        </Button>

                    )}

                </div>


                {/* ====================================
                    Error
                ==================================== */}

                {error && (

                    <div className="alert alert-danger">

                        {error}

                    </div>

                )}


                {/* ====================================
                    Display Mode
                ==================================== */}

                {!isEditing ? (

                    <div className="education-item">

                        <div className="education-dot"></div>

                        <div className="education-content">

                            <h5>

                                {profile.collegeName ||
                                    "College not added"}

                            </h5>


                            <h6>

                                {profile.department ||
                                    "Department not added"}

                            </h6>


                            <div className="education-meta">

                                <span>

                                    <FaCalendarAlt
                                        className="me-2"
                                    />

                                    {profile.academicYear ||
                                        "Academic year not added"}

                                </span>

                            </div>

                        </div>

                    </div>

                ) : (

                    <Form>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                College Name
                            </Form.Label>

                            <Form.Control
                                type="text"
                                name="collegeName"
                                value={
                                    formData.collegeName
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="
                                    Enter college name
                                "
                            />

                        </Form.Group>


                        <Form.Group className="mb-3">

                            <Form.Label>
                                Department / Branch
                            </Form.Label>

                            <Form.Control
                                type="text"
                                name="department"
                                value={
                                    formData.department
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="
                                    Enter department
                                "
                            />

                        </Form.Group>


                        <Form.Group className="mb-3">

                            <Form.Label>
                                Academic Year
                            </Form.Label>

                            <Form.Control
                                type="text"
                                name="academicYear"
                                value={
                                    formData.academicYear
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="
                                    e.g. 2024 - 2027
                                "
                            />

                        </Form.Group>

                    </Form>

                )}


                {/* ====================================
                    Save / Cancel
                ==================================== */}

                {isEditing && (

                    <div className="
                        d-flex
                        justify-content-end
                        gap-2
                        mt-4
                    ">

                        <Button
                            variant="secondary"
                            onClick={
                                handleCancel
                            }
                            disabled={saving}
                        >

                            <FaTimes
                                className="me-1"
                            />

                            Cancel

                        </Button>


                        <Button
                            variant="primary"
                            onClick={
                                handleSave
                            }
                            disabled={saving}
                        >

                            {saving ? (

                                <>

                                    <Spinner
                                        animation="border"
                                        size="sm"
                                        className="me-2"
                                    />

                                    Saving...

                                </>

                            ) : (

                                <>

                                    <FaSave
                                        className="me-1"
                                    />

                                    Save

                                </>

                            )}

                        </Button>

                    </div>

                )}

            </Card.Body>

        </Card>
    );
};

export default Education;