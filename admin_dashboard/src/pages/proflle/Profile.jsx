import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  ListGroup,
} from "react-bootstrap";
import {
  profile,
  stats,
  about,
  permissions,
  security,
  personalInfo,
} from "../../data/admin/AdminData";

import "../../assets/css/pages/profile/Profile.css";

function Profile() {
  return (
    <Container fluid className="dashboard py-4">
      {/* Profile Header */}
      <Card className="profile-card mb-4">
        <Card.Body className="p-4">
          <Row className="align-items-center g-3">
            <Col xs={12} sm={4} md={2} className="text-center">
              <img
                src={profile.image}
                alt={profile.name}
                className="profile-img"
              />
            </Col>

            <Col xs={12} sm={8} md={7}>
              <h2 className="fw-bold mb-1">{profile.name}</h2>
              <Badge bg="light" text="dark" className="mb-3 px-3 py-2">
                {profile.role}
              </Badge>

              <div className="profile-info-text">
                <p className="mb-1 text-break">
                  <strong>Email :</strong> {profile.email}
                </p>
                <p className="mb-1">
                  <strong>Phone :</strong> {profile.phone}
                </p>
                <p className="mb-0">
                  <strong>Location :</strong> {profile.location}
                </p>
              </div>
            </Col>

            <Col xs={12} md={3} className="text-md-end text-start mt-3 mt-md-0">
              <Button variant="light" className="fw-semibold px-4">
                Edit Profile
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Statistics */}
      <Row className="g-4 mb-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Col key={item.id} xs={12} sm={6} lg={3}>
              <Card className="stat-card h-100">
                <Card.Body className="text-center p-3">
                  <div
                    className="stat-icon mx-auto mb-3"
                    style={{ background: item.color }}
                  >
                    <Icon />
                  </div>
                  <h6 className="text-muted mb-2">{item.title}</h6>
                  <h3 className="fw-bold mb-0">{item.value}</h3>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* About + Permissions */}
      <Row className="g-4 mb-4">
        <Col xs={12} lg={6}>
          <Card className="custom-card h-100">
            <Card.Body className="p-4">
              <h4 className="fw-bold mb-3">About Administrator</h4>
              <p className="text-secondary mb-0">{about}</p>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} lg={6}>
          <Card className="custom-card h-100">
            <Card.Body className="p-4">
              <h4 className="fw-bold mb-3">Permissions</h4>
              <ListGroup variant="flush">
                {permissions.map((item) => (
                  <ListGroup.Item key={item} className="px-0 py-2">
                    {item}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Security & Personal Information */}
      <Row className="g-4 mb-4">
        {/* Security */}
        <Col xs={12} lg={6}>
          <Card className="custom-card h-100">
            <Card.Body className="p-4">
              <h4 className="fw-bold mb-3">Security</h4>
              <div className="table-responsive">
                <table className="table table-borderless align-middle mb-0">
                  <tbody>
                    <tr>
                      <td className="ps-0" style={{ width: "40%" }}>
                        <strong>Last Login</strong>
                      </td>
                      <td>{security.lastLogin}</td>
                    </tr>
                    <tr>
                      <td className="ps-0">
                        <strong>Login Method</strong>
                      </td>
                      <td>{security.loginMethod}</td>
                    </tr>
                    <tr>
                      <td className="ps-0">
                        <strong>Two Factor</strong>
                      </td>
                      <td>
                        <Badge bg="success" className="px-2 py-1">
                          {security.twoFactor}
                        </Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Personal Information */}
        <Col xs={12} lg={6}>
          <Card className="custom-card h-100">
            <Card.Body className="p-4">
              <h4 className="fw-bold mb-3">Personal Information</h4>
              <div className="table-responsive">
                <table className="table table-borderless align-middle mb-0">
                  <tbody>
                    <tr>
                      <td className="ps-0" style={{ width: "40%" }}>
                        <strong>Employee ID</strong>
                      </td>
                      <td>{personalInfo.employeeId}</td>
                    </tr>
                    <tr>
                      <td className="ps-0">
                        <strong>Department</strong>
                      </td>
                      <td>{personalInfo.department}</td>
                    </tr>
                    <tr>
                      <td className="ps-0">
                        <strong>Joining Date</strong>
                      </td>
                      <td>{personalInfo.joiningDate}</td>
                    </tr>
                    <tr>
                      <td className="ps-0">
                        <strong>Status</strong>
                      </td>
                      <td>
                        <Badge bg="primary" className="px-2 py-1">
                          {personalInfo.status}
                        </Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Account Summary */}
      <Row>
        <Col xs={12}>
          <Card className="custom-card">
            <Card.Body className="p-4">
              <h4 className="fw-bold mb-3">Account Summary</h4>
              <p className="text-secondary mb-0">
                This administrator has full access to manage users, students,
                companies, job postings, reports, and platform settings. The
                account is currently active and protected with two-factor
                authentication.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Profile;