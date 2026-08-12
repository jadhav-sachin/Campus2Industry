import React, { useEffect, useState } from "react";
import {
    Card,
    Button,
    Form,
    Spinner,
} from "react-bootstrap";

import {
    FaLinkedin,
    FaGithub,
    FaGlobe,
    FaExternalLinkAlt,
    FaEdit,
    FaSave,
    FaTimes,
} from "react-icons/fa";

import axios from "axios";

import "../../../assets/CSS/Pages/Student/Profile/SE.css";

const SocialLinks = ({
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
        linkedIn: "",
        github: "",
        portfolioLink: "",
    });


    // ========================================
    // Load Profile Data
    // ========================================

    useEffect(() => {

        if (!profile) {
            return;
        }

        setFormData({
            linkedIn:
                profile.linkedIn || "",

            github:
                profile.github || "",

            portfolioLink:
                profile.portfolioLink || "",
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

    const handleEdit = () => {

        if (isReadOnly) {
            return;
        }

        setError("");

        setFormData({
            linkedIn:
                profile.linkedIn || "",

            github:
                profile.github || "",

            portfolioLink:
                profile.portfolioLink || "",
        });

        setIsEditing(true);

    };


    // ========================================
    // Cancel
    // ========================================

    const handleCancel = () => {

        setError("");

        setFormData({
            linkedIn:
                profile.linkedIn || "",

            github:
                profile.github || "",

            portfolioLink:
                profile.portfolioLink || "",
        });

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
                        linkedIn:
                            formData.linkedIn.trim(),

                        github:
                            formData.github.trim(),

                        portfolioLink:
                            formData.portfolioLink.trim(),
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
                "Failed to update social links:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to update social links."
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
    // Social Links
    // ========================================

    const socialLinks = [

        {
            title: "LinkedIn",
            icon: <FaLinkedin />,
            value: profile.linkedIn,
            color: "linkedin",
        },

        {
            title: "GitHub",
            icon: <FaGithub />,
            value: profile.github,
            color: "github",
        },

        {
            title: "Portfolio",
            icon: <FaGlobe />,
            value: profile.portfolioLink,
            color: "portfolio",
        },

    ];


    // ========================================
    // URL Helper
    // ========================================

    const getUrl = (url) => {

        if (!url) {
            return "";
        }

        return (
            url.startsWith("http://") ||
            url.startsWith("https://")
        )
            ? url
            : `https://${url}`;

    };


    // ========================================
    // Render
    // ========================================

    return (

        <Card>

            <Card.Body>

                {/* ====================================
                    Header
                ==================================== */}

                <div className="
                    d-flex
                    justify-content-between
                    align-items-center
                    mb-4
                ">

                    <h5 className="mb-0">
                        Social Links
                    </h5>


                    {!isReadOnly &&
                        !isEditing && (

                        <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={handleEdit}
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
                    View Mode
                ==================================== */}

                {!isEditing ? (

                    <>

                        {socialLinks.map(
                            (item) => (

                                <div
                                    key={item.title}
                                    className="social-item"
                                >

                                    <div
                                        className={`
                                            social-icon
                                            ${item.color}
                                        `}
                                    >

                                        {item.icon}

                                    </div>


                                    <div className="social-content">

                                        <h6>
                                            {item.title}
                                        </h6>

                                        <small>

                                            {item.value ||
                                                "Not added"}

                                        </small>

                                    </div>


                                    {item.value && (

                                        <a
                                            href={
                                                getUrl(
                                                    item.value
                                                )
                                            }
                                            target="_blank"
                                            rel="
                                                noopener noreferrer
                                            "
                                        >

                                            <FaExternalLinkAlt
                                                className="
                                                    social-arrow
                                                "
                                            />

                                        </a>

                                    )}

                                </div>

                            )
                        )}

                    </>

                ) : (

                    /* ====================================
                       Edit Mode
                    ==================================== */

                    <Form>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                LinkedIn
                            </Form.Label>

                            <Form.Control
                                type="url"
                                name="linkedIn"
                                value={
                                    formData.linkedIn
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="
                                    https://linkedin.com/in/username
                                "
                            />

                        </Form.Group>


                        <Form.Group className="mb-3">

                            <Form.Label>
                                GitHub
                            </Form.Label>

                            <Form.Control
                                type="url"
                                name="github"
                                value={
                                    formData.github
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="
                                    https://github.com/username
                                "
                            />

                        </Form.Group>


                        <Form.Group className="mb-3">

                            <Form.Label>
                                Portfolio
                            </Form.Label>

                            <Form.Control
                                type="url"
                                name="portfolioLink"
                                value={
                                    formData.portfolioLink
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="
                                    https://example.com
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

                                    <FaSave className="me-1" />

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

export default SocialLinks;