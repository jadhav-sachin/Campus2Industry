import { useState } from "react";
import { Breadcrumb, Form, Button } from "react-bootstrap";
import {
  Row,
  Col,
  Card,
} from "react-bootstrap";

import React from 'react'

const AboutMe = () => {
  const [showEditForm, setShowEditForm] = useState(false);

  const [formData, setFormData] = useState({
    about:
      "Passionate Computer Engineering student with an interest in Web Development and MERN Stack. I enjoy building responsive websites and learning new technologies.",
    dob: "12 Aug 2005",
    gender: "Female",
    language: "English, Hindi, Marathi",
    email: "example@gmail.com",
    phone: "+91 9876543210",
    location: "Maharashtra",
    college: "Government Polytechnic Khamgaon",
    branch: "Computer Engineering",
    year: "Third Year",
    cgpa: "8.7",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    // axios.post() or axios.put() here

    alert("Profile Updated Successfully");

    setShowEditForm(false);
  };

  return (
    <>
      <Row className="g-4 mb-4 align-items-stretch">
        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2>Profile</h2>

          <Button
            variant="primary"
            onClick={() => setShowEditForm(!showEditForm)}
          >
            {showEditForm ? "Close" : "Edit Profile"}
          </Button>

        </div>

        {showEditForm && (
          <>

            <Breadcrumb className="mb-3">

              <Breadcrumb.Item active>
                Dashboard
              </Breadcrumb.Item>

              <Breadcrumb.Item active>
                Profile
              </Breadcrumb.Item>

              <Breadcrumb.Item active>
                Edit Profile
              </Breadcrumb.Item>

            </Breadcrumb>

            <Card className="mb-4 shadow">

              <Card.Body>

                <h4 className="mb-4">
                  Edit Profile
                </h4>

                <Form onSubmit={handleSubmit}>

                  <Form.Group className="mb-3">

                    <Form.Label>About Me</Form.Label>

                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="about"
                      value={formData.about}
                      onChange={handleChange}
                    />

                  </Form.Group>

                  <Row>

                    <Col md={6}>

                      <Form.Group className="mb-3">

                        <Form.Label>Email</Form.Label>

                        <Form.Control
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                        />

                      </Form.Group>

                    </Col>

                    <Col md={6}>

                      <Form.Group className="mb-3">

                        <Form.Label>Phone</Form.Label>

                        <Form.Control
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                        />

                      </Form.Group>

                    </Col>

                  </Row>

                  <Row>

                    <Col md={6}>

                      <Form.Group className="mb-3">

                        <Form.Label>Location</Form.Label>

                        <Form.Control
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                        />

                      </Form.Group>

                    </Col>

                    <Col md={6}>

                      <Form.Group className="mb-3">

                        <Form.Label>Language</Form.Label>

                        <Form.Control
                          name="language"
                          value={formData.language}
                          onChange={handleChange}
                        />

                      </Form.Group>

                    </Col>

                  </Row>

                  <Row>

                    <Col md={6}>

                      <Form.Group className="mb-3">

                        <Form.Label>College</Form.Label>

                        <Form.Control
                          name="college"
                          value={formData.college}
                          onChange={handleChange}
                        />

                      </Form.Group>

                    </Col>

                    <Col md={6}>

                      <Form.Group className="mb-3">

                        <Form.Label>Branch</Form.Label>

                        <Form.Control
                          name="branch"
                          value={formData.branch}
                          onChange={handleChange}
                        />

                      </Form.Group>

                    </Col>

                  </Row>

                  <Row>

                    <Col md={6}>

                      <Form.Group className="mb-3">

                        <Form.Label>Year</Form.Label>

                        <Form.Control
                          name="year"
                          value={formData.year}
                          onChange={handleChange}
                        />

                      </Form.Group>

                    </Col>

                    <Col md={6}>

                      <Form.Group className="mb-3">

                        <Form.Label>CGPA</Form.Label>

                        <Form.Control
                          name="cgpa"
                          value={formData.cgpa}
                          onChange={handleChange}
                        />

                      </Form.Group>

                    </Col>

                  </Row>

                  <Button
                    type="submit"
                    variant="success"
                  >
                    Save Changes
                  </Button>

                </Form>

              </Card.Body>

            </Card>

          </>
        )}
      </Row>
    </>
  )
}

export default AboutMe
