import React, { useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        {
          email,
          password,
        }
      );

      const user = response.data.data?.user || response.data.data;

      // Check admin role
      if (user.role !== "admin") {
        setError("Access denied. This login is only for administrators.");
        setLoading(false);
        return;
      }

      // Store authentication information
      localStorage.setItem("user", JSON.stringify(user));

      if (response.data.data?.token) {
        localStorage.setItem("token", response.data.data.token);
      }

      // Go to admin dashboard
      navigate("/admin/dashboard");

    } catch (error) {
      console.error("Admin login failed:", error);

      setError(
        error.response?.data?.message ||
        "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      fluid
      className="min-vh-100 d-flex align-items-center justify-content-center bg-light"
    >
      <Row className="w-100 justify-content-center">

        <Col xs={11} sm={8} md={6} lg={4}>

          <Card className="border-0 shadow">

            <Card.Body className="p-4 p-md-5">

              <div className="text-center mb-4">

                <h2 className="fw-bold">
                  Admin Login
                </h2>

                <p className="text-muted mb-0">
                  Sign in to access the admin dashboard
                </p>

              </div>

              {error && (
                <Alert variant="danger">
                  {error}
                </Alert>
              )}

              <Form onSubmit={handleLogin}>

                <Form.Group className="mb-3">
                  <Form.Label>
                    Email
                  </Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter admin email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    required
                  />
                </Form.Group>


                <Form.Group className="mb-4">
                  <Form.Label>
                    Password
                  </Form.Label>

                  <Form.Control
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                  />
                </Form.Group>


                <Button
                  type="submit"
                  variant="dark"
                  className="w-100"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Login"}
                </Button>

              </Form>

            </Card.Body>

          </Card>

        </Col>

      </Row>
    </Container>
  );
};

export default AdminLogin;