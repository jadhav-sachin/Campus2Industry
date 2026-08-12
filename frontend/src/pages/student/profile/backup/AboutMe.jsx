import React, { useEffect, useState } from "react";
import {
    Card,
    Row,
    Col,
    Button,
    Form,
    Spinner,
} from "react-bootstrap";

import {
    FaLanguage,
    FaEdit,
    FaSave,
    FaTimes,
} from "react-icons/fa";

import axios from "axios";

import "../../../assets/CSS/Pages/Student/Profile/AboutMe.css";

const AboutMe = ({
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
        bio: "",
        languages: "",
    });


    // ========================================
    // Load Profile Data
    // ========================================

    useEffect(() => {

        if (!profile) {
            return;
        }

        setFormData({
            bio: profile.bio || "",
            languages:
                profile.languages?.join(", ") || "",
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
            bio: profile.bio || "",
            languages:
                profile.languages?.join(", ") || "",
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
                        bio: formData.bio,

                        languages:
                            formData.languages
                                .split(",")
                                .map(
                                    (language) =>
                                        language.trim()
                                )
                                .filter(Boolean),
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
                "Failed to update About Me:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to update About Me."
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

        <Card
            style={{
                marginBottom: "2%",
            }}
        >

            <Card.Body>

                {/* ====================================
                    Header
                ==================================== */}

                <div className="
                    section-heading
                    d-flex
                    justify-content-between
                    align-items-center
                ">

                    <h4>
                        About Me
                    </h4>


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

                    <div className="alert alert-danger mt-3">

                        {error}

                    </div>

                )}


                {/* ====================================
                    Bio
                ==================================== */}

                {!isEditing ? (

                    <p className="about-description">

                        {profile.bio ||
                            "No bio added yet."}

                    </p>

                ) : (

                    <Form.Group className="mt-3">

                        <Form.Label>
                            About Me
                        </Form.Label>

                        <Form.Control
                            as="textarea"
                            rows={4}
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            placeholder="
                                Tell us about yourself...
                            "
                        />

                    </Form.Group>

                )}


                {/* ====================================
                    Languages
                ==================================== */}

                <Row className="mt-3">

                    <Col md={12}>

                        <div className="info-item">

                            <FaLanguage
                                className="info-icon"
                            />

                            <div className="w-100">

                                <small>
                                    Languages
                                </small>


                                {!isEditing ? (

                                    <h6>

                                        {profile.languages?.length
                                            ? profile.languages.join(", ")
                                            : "Not added"}

                                    </h6>

                                ) : (

                                    <Form.Control
                                        type="text"
                                        name="languages"
                                        value={
                                            formData.languages
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="
                                            English, Hindi, Marathi
                                        "
                                    />

                                )}

                            </div>

                        </div>

                    </Col>

                </Row>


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

                            <FaTimes className="me-1" />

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

export default AboutMe;