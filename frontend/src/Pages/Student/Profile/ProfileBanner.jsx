import React, { useState, useEffect } from "react";
import {
  Card,
  Row,
  Col,
  Image,
  Button,
  Badge,
  Modal,
  Form,
} from "react-bootstrap";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGraduationCap,
} from "react-icons/fa";
import axios from "axios";

import "../../../assets/CSS/Pages/Student/Profile/ProfileBanner.css";

const ProfileBanner = () => {
  const [show, setShow] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "Vaishnavi Lahudkar",
    designation: "Computer Engineering Student",
    email: "vaishnavi@gmail.com",
    phone: "+91 9876543210",
    location: "Maharashtra",
    college: "Government Polytechnic Khamgaon",
    skills: "React, Node.js, MongoDB",
  });

  useEffect(() => {
    // Uncomment when backend is ready

    /*
    const getProfile = async () => {
      try {
        const email = localStorage.getItem("email");

        const res = await axios.get(
          `http://localhost:8080/getUser/${email}`
        );

        setProfile(res.data);

      } catch (err) {
        console.log(err);
      }
    };

    getProfile();
    */
  }, []);

  const handleUpdate = async () => {
    try {
      // await axios.put("http://localhost:8080/updateProfile", profile);

      alert("Profile Updated Successfully");
      setShow(false);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Card className="profile-banner shadow-sm">

        <Card.Body>

          <Row className="align-items-center">

            <Col lg={2} className="text-center">

              <Image
                src="https://i.pravatar.cc/180"
                roundedCircle
                className="profile-img"
              />

            </Col>

            <Col lg={7}>

              <h2>{profile.fullName}</h2>

              <p className="designation">
                {profile.designation}
              </p>

              <div className="profile-details">

                <span>
                  <FaGraduationCap /> {profile.college}
                </span>

                <span>
                  <FaMapMarkerAlt /> {profile.location}
                </span>

              </div>

              <div className="profile-details">

                <span>
                  <FaEnvelope /> {profile.email}
                </span>

                <span>
                  <FaPhone /> {profile.phone}
                </span>

              </div>

              <div className="mt-3">

                {profile.skills.split(",").map((skill, index) => (
                  <Badge
                    key={index}
                    className="skill-badge"
                  >
                    {skill.trim()}
                  </Badge>
                ))}

              </div>

            </Col>

            <Col lg={3} className="text-lg-end text-center mt-4 mt-lg-0">

              <Button
                className="edit-btn"
                onClick={() => setShow(true)}
              >
                Edit Profile
              </Button>

            </Col>

          </Row>

        </Card.Body>

      </Card>

      {/* Modal */}

      <Modal
        show={show}
        onHide={() => setShow(false)}
        centered
      >
        <Modal.Header closeButton>

          <Modal.Title>Edit Profile</Modal.Title>

        </Modal.Header>

        <Modal.Body>

          <Form>

            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>

              <Form.Control
                value={profile.fullName}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    fullName: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Designation</Form.Label>

              <Form.Control
                value={profile.designation}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    designation: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>

              <Form.Control
                value={profile.location}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    location: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Skills</Form.Label>

              <Form.Control
                value={profile.skills}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    skills: e.target.value,
                  })
                }
              />
            </Form.Group>

          </Form>

        </Modal.Body>

        <Modal.Footer>

          <Button
            variant="secondary"
            onClick={() => setShow(false)}
          >
            Cancel
          </Button>

          <Button
            variant="primary"
            onClick={handleUpdate}
          >
            Save
          </Button>

        </Modal.Footer>

      </Modal>
    </>
  );
};

export default ProfileBanner;