import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Spinner,
  Alert,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import {
  BsGeoAlt,
  BsGlobe,
  BsEnvelope,
  BsTelephone,
  BsPencil,
  BsFolder,
  BsPlayCircle,
  BsCheckCircle,
  BsLinkedin,
  BsFacebook,
  BsTwitter,
  BsInstagram,
} from "react-icons/bs";
import axios from "axios";
import "../../../assets/css/pages/Client/Profile.css";

const Profile = () => {
  const { id } = useParams();

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

  const isOwner = !id;

  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [error, setError] = useState("");
  const [projectsError, setProjectsError] = useState("");
  const [success, setSuccess] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    industry: "",
    description: "",
    location: "",
    website: "",
    companySize: "",
    foundedYear: "",
    linkedin: "",
    facebook: "",
    twitter: "",
    instagram: "",
  });

  const getConfig = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("You are not authenticated.");
    }

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  const fetchProfile = async () => {
    try {
      const endpoint = isOwner
        ? `${API_BASE_URL}/api/client/profile`
        : `${API_BASE_URL}/api/client/${id}`;

      const response = await axios.get(
        endpoint,
        getConfig()
      );

      setProfile(response.data?.data || null);
    } catch (err) {
      console.error("Failed to fetch client profile:", err);

      setError(
        err.response?.data?.message ||
        "Failed to load client profile."
      );
    }
  };

  const fetchProjects = async () => {
    try {
      setProjectsLoading(true);
      setProjectsError("");

      const endpoint = isOwner
        ? `${API_BASE_URL}/api/project/client`
        : `${API_BASE_URL}/api/project/client/${id}`;

      const response = await axios.get(
        endpoint,
        getConfig()
      );

      setProjects(response.data?.data || []);
    } catch (err) {
      console.error("Failed to fetch client projects:", err);

      setProjectsError(
        err.response?.data?.message ||
        "Failed to load projects."
      );
    } finally {
      setProjectsLoading(false);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError("");

      await Promise.all([
        fetchProfile(),
        fetchProjects(),
      ]);

      setLoading(false);
    };

    loadData();
  }, [id]);

  const getDisplayName = () => {
    return (
      profile?.companyName ||
      profile?.user?.name ||
      "Client"
    );
  };

  const getInitials = () => {
    const name = getDisplayName().trim();

    if (!name) {
      return "C";
    }

    const words = name.split(/\s+/);

    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase();
    }

    return (
      words[0].charAt(0) +
      words[words.length - 1].charAt(0)
    ).toUpperCase();
  };

  const handleEdit = () => {
    if (!isOwner || !profile) {
      return;
    }

    setError("");
    setSuccess("");

    setFormData({
      name: profile.user?.name || "",
      email: profile.user?.email || "",
      phone: profile.phone || "",
      companyName: profile.companyName || "",
      industry: profile.industry || "",
      description: profile.description || "",
      location: profile.location || "",
      website: profile.website || "",
      companySize: profile.companySize || "",
      foundedYear: profile.foundedYear || "",
      linkedin:
        profile.socialLinks?.linkedin || "",
      facebook:
        profile.socialLinks?.facebook || "",
      twitter:
        profile.socialLinks?.twitter || "",
      instagram:
        profile.socialLinks?.instagram || "",
    });

    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (!isOwner) {
      return;
    }

    try {
      setSaving(true);
      setError("");

      const data = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        companyName: formData.companyName.trim(),
        industry: formData.industry.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
        website: formData.website.trim(),
        companySize: formData.companySize,
        foundedYear: formData.foundedYear
          ? Number(formData.foundedYear)
          : null,
        socialLinks: {
          linkedin: formData.linkedin.trim(),
          facebook: formData.facebook.trim(),
          twitter: formData.twitter.trim(),
          instagram: formData.instagram.trim(),
        },
      };

      const response = await axios.put(
        `${API_BASE_URL}/api/client/profile`,
        data,
        getConfig()
      );

      setProfile(response.data?.data || null);
      setShowModal(false);

      setSuccess(
        "Profile updated successfully."
      );

      setTimeout(() => {
        setSuccess("");
      }, 3000);
    } catch (err) {
      console.error(
        "Failed to update client profile:",
        err
      );

      setError(
        err.response?.data?.message ||
        "Failed to update client profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const totalProjects = projects.length;

  const activeProjects = projects.filter(
    (project) =>
      project.status?.toLowerCase() === "active"
  );

  const completedProjects = projects.filter(
    (project) =>
      project.status?.toLowerCase() ===
      "completed"
  );

  const featuredProjects =
    completedProjects.slice(0, 3);

  if (loading) {
    return (
      <div className="client-profile-loading">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="client-profile-message">
        <Alert variant="danger">
          {error}
        </Alert>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="client-profile-message">
        <Alert variant="warning">
          Client profile not found.
        </Alert>
      </div>
    );
  }

  const displayName = getDisplayName();
  const initials = getInitials();

  return (
    <div className="client-page-container">
      <Container
        fluid
        className="client-profile-container"
      >
        {success && (
          <Alert
            variant="success"
            dismissible
            onClose={() => setSuccess("")}
          >
            <BsCheckCircle className="me-2" />
            {success}
          </Alert>
        )}

        {error && profile && (
          <Alert
            variant="danger"
            dismissible
            onClose={() => setError("")}
          >
            {error}
          </Alert>
        )}

        <Card className="client-banner-card">
          <div className="client-profile-banner">
            <Row className="align-items-center">
              <Col
                xs={12}
                lg={2}
                className="text-center"
              >
                {profile.logo ? (
                  <img
                    src={profile.logo}
                    alt={displayName}
                    className="client-profile-image"
                  />
                ) : (
                  <div className="client-profile-initials">
                    {initials}
                  </div>
                )}
              </Col>

              <Col xs={12} lg={7}>
                <h2 className="client-profile-name">
                  {displayName}
                </h2>

                {profile.industry && (
                  <p className="client-profile-industry">
                    {profile.industry}
                  </p>
                )}

                <div className="client-profile-details">
                  {profile.location && (
                    <span>
                      <BsGeoAlt />
                      {profile.location}
                    </span>
                  )}

                  {profile.user?.email && (
                    <span>
                      <BsEnvelope />
                      {profile.user.email}
                    </span>
                  )}

                  {profile.phone && (
                    <span>
                      <BsTelephone />
                      {profile.phone}
                    </span>
                  )}
                </div>

                {profile.website && (
                  <div className="client-profile-website">
                    <a
                      href={profile.website}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <BsGlobe />
                      {profile.website}
                    </a>
                  </div>
                )}
              </Col>

              <Col
                xs={12}
                lg={3}
                className="text-lg-end text-center mt-4 mt-lg-0"
              >
                {isOwner && (
                  <Button
                    className="client-edit-btn"
                    onClick={handleEdit}
                  >
                    <BsPencil className="me-2" />
                    Edit Profile
                  </Button>
                )}
              </Col>
            </Row>
          </div>
        </Card>

        <Row className="client-stats-row">
          <Col
            xs={12}
            md={4}
            className="mb-3 mb-md-0"
          >
            <Card className="client-stat-card">
              <div className="client-stat-icon projects-icon">
                <BsFolder />
              </div>

              <div>
                <h3>{totalProjects}</h3>
                <p>Projects Posted</p>
              </div>
            </Card>
          </Col>

          <Col
            xs={12}
            md={4}
            className="mb-3 mb-md-0"
          >
            <Card className="client-stat-card">
              <div className="client-stat-icon active-icon">
                <BsPlayCircle />
              </div>

              <div>
                <h3>
                  {activeProjects.length}
                </h3>
                <p>Active Projects</p>
              </div>
            </Card>
          </Col>

          <Col xs={12} md={4}>
            <Card className="client-stat-card">
              <div className="client-stat-icon completed-icon">
                <BsCheckCircle />
              </div>

              <div>
                <h3>
                  {completedProjects.length}
                </h3>
                <p>Completed Projects</p>
              </div>
            </Card>
          </Col>
        </Row>

        <Row className="g-4">
          <Col xs={12} lg={8}>
            <Card className="client-content-card">
              <div className="client-section-header">
                <h5>About</h5>
              </div>

              <p className="client-description">
                {profile.description ||
                  "No description added yet."}
              </p>

              <Row className="client-about-grid">
                <Col sm={6}>
                  <div>
                    <span>Industry</span>
                    <strong>
                      {profile.industry ||
                        "Not added"}
                    </strong>
                  </div>
                </Col>

                <Col sm={6}>
                  <div>
                    <span>Location</span>
                    <strong>
                      {profile.location ||
                        "Not added"}
                    </strong>
                  </div>
                </Col>

                <Col sm={6}>
                  <div>
                    <span>Website</span>
                    <strong>
                      {profile.website ||
                        "Not added"}
                    </strong>
                  </div>
                </Col>

                <Col sm={6}>
                  <div>
                    <span>
                      Organization Size
                    </span>
                    <strong>
                      {profile.companySize ||
                        "Not added"}
                    </strong>
                  </div>
                </Col>
              </Row>
            </Card>

            <Card className="client-content-card">
              <div className="client-section-header">
                <div>
                  <span className="section-label">
                    WORK
                  </span>

                  <h5>
                    Featured Projects
                  </h5>

                </div>
              </div>

              {projectsLoading ? (
                <div className="client-project-loading">
                  <Spinner
                    animation="border"
                    size="sm"
                  />
                  <span>
                    Loading projects...
                  </span>
                </div>
              ) : projectsError ? (
                <Alert
                  variant="danger"
                  className="mt-3"
                >
                  {projectsError}
                </Alert>
              ) : featuredProjects.length > 0 ? (
                <Row className="g-4">
                  {featuredProjects.map(
                    (project) => (
                      <Col
                        xs={12}
                        md={6}
                        lg={4}
                        key={project._id}
                      >
                        <div className="client-featured-project-card">
                          <div className="client-project-card-header">
                            <div className="client-project-icon">
                              <BsCheckCircle />
                            </div>
                          </div>

                          <h6 className="client-project-title">
                            {project.title ||
                              "Untitled Project"}
                          </h6>

                          <div className="client-project-divider" />

                          <p className="client-project-description">
                            {project.description
                              ? project.description
                                .length > 130
                                ? `${project.description.substring(
                                  0,
                                  130
                                )}...`
                                : project.description
                              : "No project description available."}
                          </p>

                          {project.technologies
                            ?.length > 0 && (
                              <div className="client-project-technologies">
                                {project.technologies
                                  .slice(0, 4)
                                  .map(
                                    (
                                      technology,
                                      index
                                    ) => (
                                      <span
                                        key={index}
                                      >
                                        {typeof technology ===
                                          "string"
                                          ? technology
                                          : technology.name ||
                                          technology.title ||
                                          "Technology"}
                                      </span>
                                    )
                                  )}
                              </div>
                            )}

                          <div className="client-project-footer">
                            <span>
                              Project completed
                            </span>
                          </div>
                        </div>
                      </Col>
                    )
                  )}
                </Row>
              ) : (
                <div className="client-project-empty">
                  <div className="client-project-empty-icon">
                    <BsFolder />
                  </div>

                  <h6>
                    No completed projects yet
                  </h6>

                  <p>
                    Completed projects will
                    appear here.
                  </p>
                </div>
              )}
            </Card>
          </Col>

          <Col xs={12} lg={4}>
            <Card className="client-content-card">
              <h5 className="client-card-title">
                Client Information
              </h5>

              <div className="client-information-list">
                <div>
                  <span>Name</span>
                  <strong>
                    {profile.user?.name ||
                      "Not added"}
                  </strong>
                </div>

                <div>
                  <span>Email</span>
                  <strong>
                    {profile.user?.email ||
                      "Not available"}
                  </strong>
                </div>

                <div>
                  <span>Contact Number</span>
                  <strong>
                    {profile.phone ||
                      "Not added"}
                  </strong>
                </div>

                <div>
                  <span>Industry</span>
                  <strong>
                    {profile.industry ||
                      "Not added"}
                  </strong>
                </div>

                <div>
                  <span>Company Size</span>
                  <strong>
                    {profile.companySize ||
                      "Not added"}
                  </strong>
                </div>

                <div>
                  <span>Founded Year</span>
                  <strong>
                    {profile.foundedYear ||
                      "Not added"}
                  </strong>
                </div>
              </div>
            </Card>

            <Card className="client-content-card">
              <h5 className="client-card-title">
                Social Links
              </h5>

              <div className="client-social-links">
                {profile.socialLinks?.linkedin && (
                  <a
                    href={
                      profile.socialLinks.linkedin
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BsLinkedin />
                    LinkedIn
                  </a>
                )}

                {profile.socialLinks?.facebook && (
                  <a
                    href={
                      profile.socialLinks.facebook
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BsFacebook />
                    Facebook
                  </a>
                )}

                {profile.socialLinks?.twitter && (
                  <a
                    href={
                      profile.socialLinks.twitter
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BsTwitter />
                    Twitter
                  </a>
                )}

                {profile.socialLinks?.instagram && (
                  <a
                    href={
                      profile.socialLinks.instagram
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BsInstagram />
                    Instagram
                  </a>
                )}

                {!profile.socialLinks?.linkedin &&
                  !profile.socialLinks?.facebook &&
                  !profile.socialLinks?.twitter &&
                  !profile.socialLinks?.instagram && (
                    <p className="client-empty-text">
                      No social links added yet.
                    </p>
                  )}
              </div>
            </Card>
          </Col>
        </Row>
      </Container>

      {isOwner && (
        <Modal
          show={showModal}
          onHide={() =>
            !saving && setShowModal(false)
          }
          centered
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title>
              Edit Client Profile
            </Modal.Title>
          </Modal.Header>

          <Modal.Body>
            {error && (
              <Alert variant="danger">
                {error}
              </Alert>
            )}

            <div className="client-modal-section">
              <h6>Personal Information</h6>
            </div>

            <Row className="g-3 mb-4">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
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
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Contact Number
                  </Form.Label>

                  <Form.Control
                    type="tel"
                    name="phone"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter contact number"
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="client-modal-section">
              <h6>
                Client Information
              </h6>
            </div>

            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Company / Organization Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Optional for individuals"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Industry
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Location
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Website
                  </Form.Label>

                  <Form.Control
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://example.com"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Company Size
                  </Form.Label>

                  <Form.Select
                    name="companySize"
                    value={formData.companySize}
                    onChange={handleChange}
                  >
                    <option value="">
                      Select size
                    </option>

                    <option value="1-10">
                      1-10
                    </option>

                    <option value="11-50">
                      11-50
                    </option>

                    <option value="51-200">
                      51-200
                    </option>

                    <option value="201-500">
                      201-500
                    </option>

                    <option value="500+">
                      500+
                    </option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Founded Year
                  </Form.Label>

                  <Form.Control
                    type="number"
                    name="foundedYear"
                    value={formData.foundedYear}
                    onChange={handleChange}
                    placeholder="e.g. 2020"
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group>
                  <Form.Label>
                    Description
                  </Form.Label>

                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Tell students about yourself or your organization..."
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    LinkedIn
                  </Form.Label>

                  <Form.Control
                    type="url"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Facebook
                  </Form.Label>

                  <Form.Control
                    type="url"
                    name="facebook"
                    value={formData.facebook}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Twitter
                  </Form.Label>

                  <Form.Control
                    type="url"
                    name="twitter"
                    value={formData.twitter}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    Instagram
                  </Form.Label>

                  <Form.Control
                    type="url"
                    name="instagram"
                    value={formData.instagram}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>

          <Modal.Footer>
            <Button
              variant="light"
              onClick={() =>
                setShowModal(false)
              }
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
                    animation="border"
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
      )}
    </div>
  );
};

export default Profile;