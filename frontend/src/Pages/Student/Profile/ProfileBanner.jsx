import React, { useState } from "react";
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
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/ProfileBanner.css";

const ProfileBanner = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      {/* Profile Banner */}
      <Card className="profile-banner">
        <Row className="align-items-center">
          {/* Profile Image */}
          <Col md={3} className="text-center">
            <Image
              src="https://via.placeholder.com/150"
              roundedCircle
              className="profile-img"
            />
          </Col>

          {/* Profile Details */}
          <Col md={6}>
            <h2>Ajay Kedia</h2>

            <p className="designation">
              Computer Engineering Student
            </p>

            <p>
              <FaMapMarkerAlt className="me-2" />
              Maharashtra, India
            </p>

            <p>
              <FaEnvelope className="me-2" />
              ajay@gmail.com
            </p>

            <p>
              <FaPhone className="me-2" />
              +91 9876543210
            </p>

            <div className="mt-3">
              <Badge bg="light" text="dark" className="skill-badge me-2">
                React
              </Badge>

              <Badge bg="light" text="dark" className="skill-badge me-2">
                JavaScript
              </Badge>

              <Badge bg="light" text="dark" className="skill-badge me-2">
                MongoDB
              </Badge>

              <Badge bg="light" text="dark" className="skill-badge">
                Bootstrap
              </Badge>
            </div>
          </Col>

          {/* Edit Button */}
          <Col md={3} className="text-center">
            <Button variant="primary" onClick={handleShow}>
              Edit Profile
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Edit Profile Modal */}
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control defaultValue="Ajay Kedia" />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control defaultValue="ajay@gmail.com" />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control defaultValue="+91 9876543210" />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Location</Form.Label>
                  <Form.Control defaultValue="Maharashtra, India" />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Designation</Form.Label>
                  <Form.Control defaultValue="Computer Engineering Student" />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Skills</Form.Label>
                  <Form.Control defaultValue="React, JavaScript, MongoDB, Bootstrap" />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>

          <Button
            variant="primary"
            onClick={() => {
              alert("Profile Updated Successfully!");
              handleClose();
            }}
          >
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ProfileBanner;