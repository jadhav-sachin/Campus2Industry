import React, { useEffect, useState } from "react";
import {
    Modal,
    Button,
    Form,
    Row,
    Col,
    Alert,
    Spinner,
} from "react-bootstrap";
import axios from "axios";
import {
    FaUser,
    FaGraduationCap,
    FaCode,
    FaCertificate,
    FaLink,
} from "react-icons/fa";

const API_URL = "http://localhost:8080/api";

const EditProfileModal = ({
    show,
    profile,
    onClose,
    onProfileUpdated,
}) => {
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        location: "",

        collegeName: "",
        department: "",
        academicYear: "",

        bio: "",
        languages: "",
        skills: "",

        certifications: [],

        resume: "",
        portfolioLink: "",
        linkedIn: "",
        github: "",

        profileImage: "",
    });

    useEffect(() => {
        if (!profile) {
            return;
        }

        setFormData({
            name: profile.user?.name || "",
            email: profile.user?.email || "",
            phone: profile.phone || "",
            location: profile.location || "",

            collegeName: profile.collegeName || "",
            department: profile.department || "",
            academicYear: profile.academicYear || "",

            bio: profile.bio || "",
            languages:
                profile.languages?.join(", ") || "",

            skills:
                profile.skills?.join(", ") || "",

            certifications:
                profile.certifications || [],

            resume: profile.resume || "",
            portfolioLink:
                profile.portfolioLink || "",
            linkedIn:
                profile.linkedIn || "",
            github:
                profile.github || "",

            profileImage:
                profile.profileImage || "",
        });

        setError("");
    }, [profile, show]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleCertificateChange = (
        index,
        field,
        value
    ) => {
        setFormData((previous) => ({
            ...previous,
            certifications:
                previous.certifications.map(
                    (certificate, i) =>
                        i === index
                            ? {
                                ...certificate,
                                [field]: value,
                            }
                            : certificate
                ),
        }));
    };

    const addCertificate = () => {
        setFormData((previous) => ({
            ...previous,
            certifications: [
                ...previous.certifications,
                {
                    title: "",
                    provider: "",
                    certificateUrl: "",
                },
            ],
        }));
    };

    const removeCertificate = (index) => {
        setFormData((previous) => ({
            ...previous,
            certifications:
                previous.certifications.filter(
                    (_, i) => i !== index
                ),
        }));
    };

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
                formData.certifications
                    .map((certificate) => ({
                        title:
                            certificate.title?.trim(),
                        provider:
                            certificate.provider?.trim(),
                        certificateUrl:
                            certificate.certificateUrl?.trim() ||
                            "",
                    }))
                    .filter(
                        (certificate) =>
                            certificate.title &&
                            certificate.provider
                    );

            const data = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                location:
                    formData.location.trim(),

                collegeName:
                    formData.collegeName.trim(),

                department:
                    formData.department.trim(),

                academicYear:
                    formData.academicYear.trim(),

                bio: formData.bio.trim(),

                languages:
                    formData.languages
                        .split(",")
                        .map((item) =>
                            item.trim()
                        )
                        .filter(Boolean),

                skills:
                    formData.skills
                        .split(",")
                        .map((item) =>
                            item.trim()
                        )
                        .filter(Boolean),

                certifications:
                    cleanedCertificates,

                resume:
                    formData.resume.trim(),

                portfolioLink:
                    formData.portfolioLink.trim(),

                linkedIn:
                    formData.linkedIn.trim(),

                github:
                    formData.github.trim(),

                profileImage:
                    formData.profileImage.trim(),
            };

            const response = await axios.put(
                `${API_URL}/student/profile`,
                data,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            onProfileUpdated(
                response.data?.data
            );

            onClose();
        } catch (err) {
            console.error(
                "Failed to update student profile:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Failed to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <Modal
            show={show}
            onHide={saving ? undefined : onClose}
            size="lg"
            centered
            scrollable
        >
            <Modal.Header closeButton={!saving}>
                <Modal.Title>
                    <FaUser className="me-2 text-primary" />
                    Edit Profile
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {error && (
                    <Alert
                        variant="danger"
                        className="mb-4"
                    >
                        {error}
                    </Alert>
                )}

                <div className="edit-profile-section">
                    <div className="edit-profile-heading">
                        <FaUser />
                        <span>Basic Information</span>
                    </div>

                    <Row className="g-3">
                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    Full Name
                                </Form.Label>

                                <Form.Control
                                    name="name"
                                    value={formData.name}
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter your name"
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    Email
                                </Form.Label>

                                <Form.Control
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter email"
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    Phone
                                </Form.Label>

                                <Form.Control
                                    name="phone"
                                    maxLength={10}
                                    value={formData.phone}
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter phone number"
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    Location
                                </Form.Label>

                                <Form.Control
                                    name="location"
                                    value={formData.location}
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Nashik, Maharashtra"
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                </div>

                <div className="edit-profile-section">
                    <div className="edit-profile-heading">
                        <FaGraduationCap />
                        <span>Education</span>
                    </div>

                    <Row className="g-3">
                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    College Name
                                </Form.Label>

                                <Form.Control
                                    name="collegeName"
                                    value={
                                        formData.collegeName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter college name"
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    Department / Branch
                                </Form.Label>

                                <Form.Control
                                    name="department"
                                    value={
                                        formData.department
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Computer Engineering"
                                />
                            </Form.Group>
                        </Col>

                        <Col md={12}>
                            <Form.Group>
                                <Form.Label>
                                    Academic Year
                                </Form.Label>

                                <Form.Control
                                    name="academicYear"
                                    value={
                                        formData.academicYear
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="2024 - 2027"
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                </div>

                <div className="edit-profile-section">
                    <div className="edit-profile-heading">
                        <FaUser />
                        <span>About Me</span>
                    </div>

                    <Form.Group>
                        <Form.Label>
                            Bio
                        </Form.Label>

                        <Form.Control
                            as="textarea"
                            rows={4}
                            name="bio"
                            value={formData.bio}
                            onChange={
                                handleChange
                            }
                            placeholder="Tell something about yourself..."
                        />
                    </Form.Group>

                    <Form.Group className="mt-3">
                        <Form.Label>
                            Languages
                        </Form.Label>

                        <Form.Control
                            name="languages"
                            value={
                                formData.languages
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="English, Hindi, Marathi"
                        />

                        <Form.Text>
                            Separate languages with commas.
                        </Form.Text>
                    </Form.Group>
                </div>

                <div className="edit-profile-section">
                    <div className="edit-profile-heading">
                        <FaCode />
                        <span>
                            Technical Skills
                        </span>
                    </div>

                    <Form.Group>
                        <Form.Label>
                            Skills
                        </Form.Label>

                        <Form.Control
                            name="skills"
                            value={
                                formData.skills
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="React, Node.js, Express, MongoDB"
                        />

                        <Form.Text>
                            Separate skills with commas.
                        </Form.Text>
                    </Form.Group>
                </div>

                <div className="edit-profile-section">
                    <div className="edit-profile-heading">
                        <FaCertificate />
                        <span>
                            Certificates
                        </span>
                    </div>

                    {formData.certifications.map(
                        (certificate, index) => (
                            <div
                                className="certificate-edit-item"
                                key={index}
                            >
                                <Row className="g-3">
                                    <Col md={6}>
                                        <Form.Group>
                                            <Form.Label>
                                                Certificate
                                                Name
                                            </Form.Label>

                                            <Form.Control
                                                value={
                                                    certificate.title ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleCertificateChange(
                                                        index,
                                                        "title",
                                                        e.target
                                                            .value
                                                    )
                                                }
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group>
                                            <Form.Label>
                                                Provider
                                            </Form.Label>

                                            <Form.Control
                                                value={
                                                    certificate.provider ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleCertificateChange(
                                                        index,
                                                        "provider",
                                                        e.target
                                                            .value
                                                    )
                                                }
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col md={10}>
                                        <Form.Group>
                                            <Form.Label>
                                                Certificate URL
                                            </Form.Label>

                                            <Form.Control
                                                value={
                                                    certificate.certificateUrl ||
                                                    ""
                                                }
                                                onChange={(e) =>
                                                    handleCertificateChange(
                                                        index,
                                                        "certificateUrl",
                                                        e.target
                                                            .value
                                                    )
                                                }
                                                placeholder="https://..."
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col
                                        md={2}
                                        className="d-flex align-items-end"
                                    >
                                        <Button
                                            variant="outline-danger"
                                            className="w-100"
                                            onClick={() =>
                                                removeCertificate(
                                                    index
                                                )
                                            }
                                        >
                                            Remove
                                        </Button>
                                    </Col>
                                </Row>
                            </div>
                        )
                    )}

                    <Button
                        variant="outline-primary"
                        className="mt-3"
                        onClick={
                            addCertificate
                        }
                    >
                        + Add Certificate
                    </Button>
                </div>

                <div className="edit-profile-section">
                    <div className="edit-profile-heading">
                        <FaLink />
                        <span>
                            Links & Portfolio
                        </span>
                    </div>

                    <Row className="g-3">
                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    LinkedIn
                                </Form.Label>

                                <Form.Control
                                    name="linkedIn"
                                    value={
                                        formData.linkedIn
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="https://linkedin.com/in/..."
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    GitHub
                                </Form.Label>

                                <Form.Control
                                    name="github"
                                    value={
                                        formData.github
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="https://github.com/..."
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    Portfolio
                                </Form.Label>

                                <Form.Control
                                    name="portfolioLink"
                                    value={
                                        formData.portfolioLink
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="https://..."
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group>
                                <Form.Label>
                                    Resume
                                </Form.Label>

                                <Form.Control
                                    name="resume"
                                    value={
                                        formData.resume
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Resume URL"
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                </div>
            </Modal.Body>

            <Modal.Footer>
                <Button
                    variant="secondary"
                    onClick={onClose}
                    disabled={saving}
                >
                    Cancel
                </Button>

                <Button
                    variant="primary"
                    onClick={handleSave}
                    disabled={saving}
                >
                    {saving ? (
                        <>
                            <Spinner
                                size="sm"
                                className="me-2"
                            />
                            Saving...
                        </>
                    ) : (
                        "Save Changes"
                    )}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default EditProfileModal;