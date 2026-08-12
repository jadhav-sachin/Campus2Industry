import React, {
  useEffect,
  useState,
} from "react";

import {
  Card,
  Row,
  Col,
  Image,
  Button,
  Modal,
  Form,
  Spinner,
} from "react-bootstrap";

import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGraduationCap,
  FaEdit,
  FaSave,
  FaTimes,
} from "react-icons/fa";

import axios from "axios";

import "../../../assets/CSS/Pages/Student/Profile/ProfileBanner.css";


const ProfileBanner = ({
  profile,
  onProfileUpdated,
  mode = "edit",
}) => {

  const [show, setShow] = useState(false);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");


  // =====================================================
  // FORM DATA
  // =====================================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    collegeName: "",
    skills: "",
  });


  // =====================================================
  // GET INITIALS
  // =====================================================

  const getInitials = (name = "") => {

    const trimmedName =
      name.trim();

    if (!trimmedName) {
      return "S";
    }

    const words =
      trimmedName.split(/\s+/);

    if (words.length === 1) {

      return words[0]
        .charAt(0)
        .toUpperCase();

    }

    return (
      words[0].charAt(0) +
      words[words.length - 1].charAt(0)
    ).toUpperCase();

  };


  // =====================================================
  // LOAD PROFILE DATA INTO FORM
  // =====================================================

  useEffect(() => {

    if (!profile) {
      return;
    }

    setFormData({

      name:
        profile.user?.name || "",

      email:
        profile.user?.email || "",

      phone:
        profile.phone || "",

      location:
        profile.location || "",

      collegeName:
        profile.collegeName || "",

      skills:
        profile.skills?.join(", ") || "",

    });

  }, [profile]);


  // =====================================================
  // OPEN EDIT MODAL
  // =====================================================

  const handleEdit = () => {

    if (mode === "view") {
      return;
    }

    setError("");

    setFormData({

      name:
        profile.user?.name || "",

      email:
        profile.user?.email || "",

      phone:
        profile.phone || "",

      location:
        profile.location || "",

      collegeName:
        profile.collegeName || "",

      skills:
        profile.skills?.join(", ") || "",

    });

    setShow(true);

  };


  // =====================================================
  // HANDLE INPUT CHANGE
  // =====================================================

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


  // =====================================================
  // CLOSE MODAL
  // =====================================================

  const handleCancel = () => {

    if (saving) {
      return;
    }

    setError("");

    setShow(false);

  };


  // =====================================================
  // SAVE PROFILE
  // =====================================================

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


      const updatedData = {

        // User fields

        name:
          formData.name.trim(),

        email:
          formData.email.trim(),


        // Student fields

        phone:
          formData.phone.trim(),

        location:
          formData.location.trim(),

        collegeName:
          formData.collegeName.trim(),

        skills:
          formData.skills
            .split(",")
            .map(
              (skill) =>
                skill.trim()
            )
            .filter(Boolean),

      };


      const response =
        await axios.put(

          "http://localhost:8080/api/student/profile",

          updatedData,

          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }

        );


      // Update parent profile state

      onProfileUpdated(
        response.data.data
      );


      setShow(false);

    } catch (error) {

      console.error(
        "Failed to update student profile:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Failed to update profile."
      );

    } finally {

      setSaving(false);

    }

  };


  // =====================================================
  // NO PROFILE
  // =====================================================

  if (!profile) {
    return null;
  }


  // =====================================================
  // INITIALS
  // =====================================================

  const initials =
    getInitials(
      profile.user?.name
    );


  // =====================================================
  // UI
  // =====================================================

  return (

    <>

      <div
        style={{
          marginBottom: "2%",
        }}
      >

        {/* =================================================
            PROFILE BANNER
        ================================================= */}

        <Card className="profile-banner">

          <Card.Body>

            <Row className="align-items-center">


              {/* =================================================
                  PROFILE IMAGE / INITIALS
              ================================================= */}

              <Col
                lg={2}
                className="text-center"
              >

                {profile.profileImage ? (

                  <Image
                    src={
                      profile.profileImage
                    }
                    roundedCircle
                    className="profile-img"
                    alt={
                      profile.user?.name ||
                      "Student profile"
                    }
                  />

                ) : (

                  <div className="profile-initials">

                    {initials}

                  </div>

                )}

              </Col>


              {/* =================================================
                  PROFILE INFORMATION
              ================================================= */}

              <Col
                lg={
                  mode === "edit"
                    ? 7
                    : 10
                }
              >

                <h2>

                  {profile.user?.name ||
                    "Student"}

                </h2>


                <p className="designation">

                  {profile.department
                    ? `${profile.department} Student`
                    : "Student"}

                </p>


                {/* College + Location */}

                <div className="profile-details">

                  <span>

                    <FaGraduationCap />

                    {profile.collegeName ||
                      "College not added"}

                  </span>


                  <span>

                    <FaMapMarkerAlt />

                    {profile.location ||
                      "Location not added"}

                  </span>

                </div>


                {/* Email + Phone */}

                <div className="profile-details">

                  <span>

                    <FaEnvelope />

                    {profile.user?.email ||
                      "Email not available"}

                  </span>


                  <span>

                    <FaPhone />

                    {profile.phone ||
                      "Phone not added"}

                  </span>

                </div>


                {/* Skills */}

                <div className="mt-3">

                  {profile.skills?.length > 0 ? (

                    profile.skills.map(
                      (skill, index) => (

                        <span
                          key={index}
                          className="skill-badge"
                        >
                          {skill}
                        </span>

                      )
                    )

                  ) : (

                    <span className="no-skills">

                      No skills added

                    </span>

                  )}

                </div>

              </Col>


              {/* =================================================
                  EDIT BUTTON
              ================================================= */}

              {mode === "edit" && (

                <Col
                  lg={3}
                  className="
                    text-lg-end
                    text-center
                    mt-4
                    mt-lg-0
                  "
                >

                  <Button
                    className="edit-btn"
                    onClick={handleEdit}
                  >

                    <FaEdit className="me-1" />

                    Edit Profile

                  </Button>

                </Col>

              )}

            </Row>

          </Card.Body>

        </Card>


        {/* =================================================
            EDIT PROFILE MODAL
        ================================================= */}

        {mode === "edit" && (

          <Modal
            show={show}
            onHide={handleCancel}
            centered
          >

            <Modal.Header closeButton>

              <Modal.Title>
                Edit Profile
              </Modal.Title>

            </Modal.Header>


            <Modal.Body>

              {/* Error */}

              {error && (

                <div className="alert alert-danger">

                  {error}

                </div>

              )}


              {/* =================================================
                  NAME
              ================================================= */}

              <Form.Group className="mb-3">

                <Form.Label>
                  Name
                </Form.Label>

                <Form.Control
                  type="text"
                  name="name"
                  value={
                    formData.name
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter your name"
                />

              </Form.Group>


              {/* =================================================
                  EMAIL
              ================================================= */}

              <Form.Group className="mb-3">

                <Form.Label>
                  Email
                </Form.Label>

                <Form.Control
                  type="email"
                  name="email"
                  value={
                    formData.email
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter your email"
                />

              </Form.Group>


              {/* =================================================
                  PHONE
              ================================================= */}

              <Form.Group className="mb-3">

                <Form.Label>
                  Phone
                </Form.Label>

                <Form.Control
                  type="text"
                  name="phone"
                  value={
                    formData.phone
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter phone number"
                />

              </Form.Group>


              {/* =================================================
                  LOCATION
              ================================================= */}

              <Form.Group className="mb-3">

                <Form.Label>
                  Location
                </Form.Label>

                <Form.Control
                  type="text"
                  name="location"
                  value={
                    formData.location
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter location"
                />

              </Form.Group>


              {/* =================================================
                  COLLEGE
              ================================================= */}

              <Form.Group className="mb-3">

                <Form.Label>
                  College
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
                  placeholder="Enter college name"
                />

              </Form.Group>


              {/* =================================================
                  SKILLS
              ================================================= */}

              <Form.Group className="mb-3">

                <Form.Label>
                  Skills
                </Form.Label>

                <Form.Control
                  type="text"
                  name="skills"
                  value={
                    formData.skills
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="React, Node.js, MongoDB"
                />

                <Form.Text>

                  Separate skills using commas.

                </Form.Text>

              </Form.Group>

            </Modal.Body>


            {/* =================================================
                MODAL FOOTER
            ================================================= */}

            <Modal.Footer>

              <Button
                variant="secondary"
                onClick={handleCancel}
                disabled={saving}
              >

                <FaTimes className="me-1" />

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

                  <>

                    <FaSave className="me-1" />

                    Save

                  </>

                )}

              </Button>

            </Modal.Footer>

          </Modal>

        )}

      </div>

    </>

  );

};

export default ProfileBanner;