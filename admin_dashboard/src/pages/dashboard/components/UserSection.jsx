import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Form,
  Button,
  Badge,
  InputGroup,
} from "react-bootstrap";
import "../../../../assets/css/pages/admin/dashboard/Users.css"

const UserSection = () => {

  const users = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Student",
      email: "rahul@gmail.com",
      status: "Active",
      joined: "12 Jul 2026",
    },
    {
      id: 2,
      name: "Vijay Singhania",
      role: "Mentor",
      email: "mentor@gmail.com",
      status: "Active",
      joined: "10 Jul 2026",
    },
    {
      id: 3,
      name: "Infosys",
      role: "Company",
      email: "hr@infosys.com",
      status: "Pending",
      joined: "18 Jul 2026",
    },
  ];

  return (
    <Container fluid className="p-4">

      <h3 className="fw-bold mb-4">Users Management</h3>

      {/* Statistics */}

      <Row className="mb-4">

        <Col md={3}>
          <Card className="shadow-sm border-0 text-center">
            <Card.Body>
              <h2>152</h2>
              <p>Total Users</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow-sm border-0 text-center">
            <Card.Body>
              <h2>110</h2>
              <p>Students</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow-sm border-0 text-center">
            <Card.Body>
              <h2>22</h2>
              <p>Mentors</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow-sm border-0 text-center">
            <Card.Body>
              <h2>20</h2>
              <p>Companies</p>
            </Card.Body>
          </Card>
        </Col>

      </Row>

      {/* Search */}

      <Card className="shadow-sm border-0 mb-4">

        <Card.Body>

          <Row>

            <Col md={4}>
              <InputGroup>
                <Form.Control placeholder="Search User..." />
              </InputGroup>
            </Col>

            <Col md={3}>
              <Form.Select>
                <option>All Roles</option>
                <option>Student</option>
                <option>Mentor</option>
                <option>Company</option>
              </Form.Select>
            </Col>

            <Col md={3}>
              <Form.Select>
                <option>All Status</option>
                <option>Active</option>
                <option>Pending</option>
                <option>Blocked</option>
              </Form.Select>
            </Col>

          </Row>

        </Card.Body>

      </Card>

      {/* Table */}

      <Card className="shadow-sm border-0">

        <Card.Body>

          <Table responsive hover>

            <thead>

              <tr>
                <th>#</th>
                <th>User</th>
                <th>Role</th>
                <th>Email</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr key={user.id}>

                  <td>{user.id}</td>

                  <td>{user.name}</td>

                  <td>

                    <Badge
                      bg={
                        user.role === "Student"
                          ? "primary"
                          : user.role === "Mentor"
                          ? "success"
                          : "warning"
                      }
                    >
                      {user.role}
                    </Badge>

                  </td>

                  <td>{user.email}</td>

                  <td>

                    <Badge
                      bg={user.status === "Active" ? "success" : "secondary"}
                    >
                      {user.status}
                    </Badge>

                  </td>

                  <td>{user.joined}</td>

                  <td>

                    <Button size="sm" variant="info" className="me-2">
                      View
                    </Button>

                    <Button size="sm" variant="warning" className="me-2">
                      Edit
                    </Button>

                    <Button size="sm" variant="danger">
                      Delete
                    </Button>

                  </td>

                </tr>

              ))}

            </tbody>

          </Table>

        </Card.Body>

      </Card>

    </Container>
  );
};

export default UserSection;