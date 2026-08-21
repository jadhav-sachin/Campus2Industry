import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import SelectionPage from "./SelectionPage";

import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  InputGroup,
} from "react-bootstrap";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";

import "../../assets/CSS/Public/SignUp.css";
import logo from "../../assets/images/CommonImages/FinalLogo.png";

function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    // rememberMe: false,
  });
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/register",
        {
          name: formData.fullName,
          email: formData.email,
          password: formData.password,
        }

      );

      if (res.status === 201 || res.status === 200) {
        localStorage.setItem("token", res.data.data.token);

        localStorage.setItem("email", formData.email);

        navigate("/SelectionPage");
      }
    } catch (error) {
      console.log(error);
      alert("Signup Failed");
    }
  };

  return (
    <Container fluid className="login-page d-flex justify-content-center align-items-center min-vh-100 py-4">
      <Card className="signup-card border-0 w-100" style={{ maxWidth: "900px" }}>
        <Row className="g-0">

          {/* Left Form Column */}
          <Col lg={6} md={6} className="login-box p-4 p-md-5 d-flex flex-column justify-content-center">
            <h3 className="text-center text-primary fw-bold mb-4">
              Campus2Industry
            </h3>

            <Form onSubmit={handleSubmit}>

              {/* Full Name */}
              <Form.Group className="mb-3" controlId="signupFullName">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter Full Name"
                  required
                />
              </Form.Group>

              {/* Email */}
              <Form.Group className="mb-3" controlId="signupEmail">
                <Form.Label>Email or Username</Form.Label>
                <Form.Control
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Email"
                  required
                />
              </Form.Group>

              {/* Password */}
              <Form.Group className="mb-3" controlId="signupPassword">
                <Form.Label>Password</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter Password"
                    required
                  />
                  <Button
                    variant="outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex="-1"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </Button>
                </InputGroup>
              </Form.Group>

              <Form.Check
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                label="Remember Me"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="mb-4"
              />

              <Button
                type="submit"
                className="w-100 mb-4"
                variant="dark"
              >
                Sign Up
              </Button>

              {/* <div className="text-center mb-3 small text-muted">
                OR CONTINUE WITH
              </div> */}
{/* 
              <Button
                variant="outline-secondary"
                className="w-100 mb-3 d-flex align-items-center justify-content-center gap-2"
              >
                <FcGoogle size={20} />
                Continue with Google
              </Button> */}

              {/* <Button
    variant="outline-secondary"
    className="w-100 mb-4 d-flex align-items-center justify-content-center gap-2"
  >
    <FaGithub size={20} />
    GitHub
  </Button> */}

              <p className="text-center mb-0">
                Already have an account?
                <Link to="/login" className="ms-1 text-decoration-none">
                  Log In
                </Link>
              </p>

            </Form>
          </Col>

          {/* Right Info Column (Background applied directly to Col) */}
          <Col lg={6} md={6} className="info-panel-col p-4 p-xl-5 d-flex flex-column justify-content-center">
            <div className="d-flex align-items-center mb-3">
              <img
                src={logo}
                alt="Logo"
                style={{
                  width: "45px",
                  height: "45px",
                  marginRight: "10px",
                }}
              />

              <span className="badge bg-warning text-dark fw-bold px-3 py-2 rounded-pill">
                Campus2Industry
              </span>
            </div>
            <small className="text-warning fw-bold">
              FOR STUDENTS
            </small>

            <h1 className="sign-info mt-3 mb-4">
              Your work,<br />
              <span className="text-warning">
                your terms.
              </span>
            </h1>

            <p>
              All from one place built for independent talent.
            </p>

            <p className="mt-4">
              Find projects, manage contracts, show skills.
            </p>

            <div className="d-flex justify-content-between mt-5 mb-5">
              <h5>Innovate</h5>
              <h5>Connect</h5>
              <h5>Grow</h5>
            </div>

            <ul className="list-unstyled">
              <li className="mb-3">✔ Verified clients, every time</li>
              <li className="mb-3">✔ Secure payments</li>
              <li>✔ Direct messaging, zero fees</li>
            </ul>
          </Col>

        </Row>
      </Card>
    </Container>
  );
}

export default Signup;