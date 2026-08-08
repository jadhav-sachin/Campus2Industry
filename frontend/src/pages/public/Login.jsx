import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  InputGroup,
} from "react-bootstrap";

import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../../assets/images/CommonImages/FinalLogo.png";


import "../../assets/CSS/Public/Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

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
        "http://localhost:8080/api/auth/login",
        {
          email: formData.email,
          password: formData.password,
        }
      );

      const { token, user } = res.data.data;
      console.log("LOGIN RESPONSE:", res.data);
      console.log("USER:", user);
      console.log("ROLE:", user.role);

      localStorage.setItem("token", token);
      localStorage.setItem("email", user.email);
      localStorage.setItem("role", user.role);

      switch (user.role) {
        case "student":
          navigate("/student/dashboard");
          break;

        case "mentor":
          navigate("/mentor/dashboard");
          break;

        case "client":
          navigate("/client/dashboard");
          break;

        case "admin":
          navigate("/admin/dashboard");
          break;

        default:
          navigate("/");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <Container
      fluid
      className="login-container d-flex justify-content-center align-items-center min-vh-100 py-4"
    >
      <Card className="login-card border-0 shadow-lg w-100" style={{ maxWidth: "900px" }}>
        <Row className="g-0 align-items-stretch">

          {/* Left Panel - Hero / Branding */}
          <Col lg={6} md={5} className="left-panel text-white d-flex flex-column justify-content-between p-4 p-xl-5">
            <div>
              <div className="brand-header">
                <img
                  src={logo}
                  alt="Logo"
                  style={{
                    width: "45px",
                    height: "45px",
                  }}
                />
                <span className="badge bg-warning text-dark fw-bold px-3 py-2 rounded-pill">
                  Campus2Industry
                </span>
              </div>

              <h1 className="fw-bold display-6 mb-3">
                Bridge the Gap Between <br className="d-none d-lg-block" />
                Academics &amp; Industry
              </h1>

              <p className="subtitle mb-4">
                Empowering students to transform conceptual knowledge into
                real-world industry experience.
              </p>
            </div>

            <div className="illustration-wrapper text-center my-3">
              {/* Fallback image wrapper */}
              <img
                src="https://via.placeholder.com/450x250/1d2671/ffffff?text=Campus2Industry+Portal"
                alt="Campus to Industry Illustration"
                className="img-fluid rounded illustration-img"
              />
            </div>

            <div className="left-footer text-start">
              <small className="opacity-75">
                &copy; {new Date().getFullYear()} Campus2Industry. All rights reserved.
              </small>
            </div>
          </Col>

          {/* Right Panel - Form */}
          <Col lg={6} md={7} className="p-4 p-md-5 bg-white d-flex flex-column justify-content-center">
            <div className="form-header mb-4 text-center text-md-start">
              <h2 className="fw-bold text-dark mb-1">Welcome Back</h2>
              <p className="text-muted small">Please sign in to continue to your dashboard</p>
            </div>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="loginEmail">
                <Form.Label className="fw-semibold">Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@university.edu"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="loginPassword">
                <Form.Label className="fw-semibold">Password</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                  />
                  <Button
                    variant="outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex="-1"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </Button>
                </InputGroup>
              </Form.Group>

              <div className="d-flex justify-content-between align-items-center mb-4 fs-7">
                <Form.Check
                  type="checkbox"
                  id="rememberMe"
                  name="rememberMe"
                  label="Remember me"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="small text-muted"
                />
                <a href="#forgot" className="text-decoration-none small text-primary fw-semibold">
                  Forgot Password?
                </a>
              </div>

              <Button
                variant="primary"
                type="submit"
                className="w-100 py-2 mb-3 fw-bold btn-login"
              >
                Login
              </Button>

              <p className="text-center small text-muted mb-4">
                Don't have an account?{" "}
                <Link to="/signup" className="text-decoration-none text-primary fw-semibold">
                  Sign Up
                </Link>
              </p>

              <div className="divider d-flex align-items-center my-3">
                <span className="flex-grow-1 border-bottom"></span>
                <span className="px-3 text-muted small">OR</span>
                <span className="flex-grow-1 border-bottom"></span>
              </div>

              <div className="d-grid gap-2">
                <Button
                  variant="outline-secondary"
                  className="py-2 d-flex align-items-center justify-content-center gap-2 social-btn"
                >
                  <FcGoogle size={20} />
                  <span>Continue with Google</span>
                </Button>

                <Button
                  variant="outline-dark"
                  className="py-2 d-flex align-items-center justify-content-center gap-2 social-btn"
                >
                  <FaGithub size={20} />
                  <span>Continue with GitHub</span>
                </Button>
              </div>
            </Form>
          </Col>

        </Row>
      </Card>
    </Container>
  );
};

export default Login;