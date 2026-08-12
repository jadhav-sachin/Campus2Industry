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
    FaCertificate,
    FaExternalLinkAlt,
    FaEdit,
    FaSave,
    FaTimes,
} from "react-icons/fa";

import axios from "axios";

import "../../../assets/CSS/Pages/Student/Profile/SE.css";

const Certificate = ({
    profile,
    onProfileUpdated,
    mode = "edit",
}) => {

    const isReadOnly = mode === "view";

    const [isEditing, setIsEditing] =
        useState(false);

    const [certifications, setCertifications] =
        useState([]);

    const [saving, setSaving] =
        useState(false);

    const [error, setError] =
        useState("");


    // ========================================
    // Load Certifications
    // ========================================

    useEffect(() => {

        if (!profile) {
            return;
        }

        setCertifications(
            profile.certifications || []
        );

    }, [profile]);


    // ========================================
    // Handle Change
    // ========================================

    const handleChange = (
        index,
        field,
        value
    ) => {

        setCertifications((prev) =>
            prev.map(
                (certificate, i) =>
                    i === index
                        ? {
                            ...certificate,
                            [field]: value,
                        }
                        : certificate
            )
        );

    };


    // ========================================
    // Add Certificate
    // ========================================

    const handleAddCertificate = () => {

        if (isReadOnly) {
            return;
        }

        setCertifications((prev) => [
            ...prev,
            {
                title: "",
                provider: "",
                certificateUrl: "",
            },
        ]);

    };


    // ========================================
    // Remove Certificate
    // ========================================

    const handleRemoveCertificate = (
        index
    ) => {

        if (isReadOnly) {
            return;
        }

        setCertifications((prev) =>
            prev.filter(
                (_, i) => i !== index
            )
        );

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

        setCertifications(
            profile.certifications || []
        );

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


            const cleanedCertificates =
                certifications

                    .map((certificate) => ({
                        title:
                            certificate.title?.trim(),

                        provider:
                            certificate.provider?.trim(),

                        certificateUrl:
                            certificate
                                .certificateUrl
                                ?.trim() || "",
                    }))

                    .filter(
                        (certificate) =>
                            certificate.title &&
                            certificate.provider
                    );


            const response =
                await axios.put(
                    "http://localhost:8080/api/student/profile",
                    {
                        certifications:
                            cleanedCertificates,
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
                "Failed to update certificates:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to update certificates."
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

                {/* ====================================
                    Header
                ==================================== */}

                <div className="
                    d-flex
                    justify-content-between
                    align-items-center
                    mb-4
                ">

                    <h5 className="card-title mb-0">

                        <FaCertificate
                            className="me-2 text-warning"
                        />

                        Certificates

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
                    View Mode
                ==================================== */}

                {!isEditing ? (

                    <Row className="g-3">

                        {certifications.length > 0 ? (

                            certifications.map(
                                (
                                    certificate,
                                    index
                                ) => (

                                    <Col
                                        md={12}
                                        key={index}
                                    >

                                        <div className="
                                            certificate-item
                                        ">

                                            <div>

                                                <h6>
                                                    {
                                                        certificate.title
                                                    }
                                                </h6>

                                                <p>
                                                    {
                                                        certificate.provider
                                                    }
                                                </p>

                                            </div>


                                            <div className="text-end">

                                                {certificate.certificateUrl && (

                                                    <div>

                                                        <Button
                                                            size="sm"
                                                            variant="link"
                                                            className="certificate-btn"
                                                            href={
                                                                certificate.certificateUrl
                                                            }
                                                            target="_blank"
                                                            rel="
                                                                noopener noreferrer
                                                            "
                                                        >

                                                            View

                                                            <FaExternalLinkAlt
                                                                className="ms-1"
                                                            />

                                                        </Button>

                                                    </div>

                                                )}

                                            </div>

                                        </div>

                                    </Col>

                                )
                            )

                        ) : (

                            <Col>

                                <p className="
                                    text-muted
                                    mb-0
                                ">

                                    No certificates
                                    added yet.

                                </p>

                            </Col>

                        )}

                    </Row>

                ) : (

                    /* ====================================
                       Edit Mode
                    ==================================== */

                    <div>

                        {certifications.map(
                            (
                                certificate,
                                index
                            ) => (

                                <Card
                                    key={index}
                                    className="mb-3"
                                >

                                    <Card.Body>

                                        <div className="
                                            d-flex
                                            justify-content-between
                                            align-items-center
                                            mb-3
                                        ">

                                            <h6 className="mb-0">

                                                Certificate{" "}
                                                {index + 1}

                                            </h6>


                                            <Button
                                                variant="
                                                    outline-danger
                                                "
                                                size="sm"
                                                onClick={() =>
                                                    handleRemoveCertificate(
                                                        index
                                                    )
                                                }
                                            >

                                                <FaTimes />

                                            </Button>

                                        </div>


                                        {/* Title */}

                                        <Form.Group className="mb-3">

                                            <Form.Label>
                                                Certificate Title
                                            </Form.Label>

                                            <Form.Control
                                                type="text"
                                                value={
                                                    certificate.title ||
                                                    ""
                                                }
                                                placeholder="
                                                    e.g. React Complete Guide
                                                "
                                                onChange={(e) =>
                                                    handleChange(
                                                        index,
                                                        "title",
                                                        e.target.value
                                                    )
                                                }
                                            />

                                        </Form.Group>


                                        {/* Provider */}

                                        <Form.Group className="mb-3">

                                            <Form.Label>
                                                Provider
                                            </Form.Label>

                                            <Form.Control
                                                type="text"
                                                value={
                                                    certificate.provider ||
                                                    ""
                                                }
                                                placeholder="
                                                    e.g. Udemy
                                                "
                                                onChange={(e) =>
                                                    handleChange(
                                                        index,
                                                        "provider",
                                                        e.target.value
                                                    )
                                                }
                                            />

                                        </Form.Group>


                                        {/* Certificate URL */}

                                        <Form.Group className="mb-2">

                                            <Form.Label>
                                                Certificate Link
                                            </Form.Label>

                                            <Form.Control
                                                type="url"
                                                value={
                                                    certificate.certificateUrl ||
                                                    ""
                                                }
                                                placeholder="
                                                    Google Drive or certificate URL
                                                "
                                                onChange={(e) =>
                                                    handleChange(
                                                        index,
                                                        "certificateUrl",
                                                        e.target.value
                                                    )
                                                }
                                            />

                                            <Form.Text className="text-muted">

                                                Add a Google Drive
                                                link or certificate
                                                URL.

                                            </Form.Text>

                                        </Form.Group>

                                    </Card.Body>

                                </Card>

                            )
                        )}


                        {/* Add Certificate */}

                        <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={
                                handleAddCertificate
                            }
                        >

                            + Add Certificate

                        </Button>

                    </div>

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

export default Certificate;