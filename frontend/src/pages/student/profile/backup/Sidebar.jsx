import React from "react";
import { Nav } from "react-bootstrap";
import {
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaGraduationCap,
  FaCertificate,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">

      <div className="logo">
        <h3>Campus2Industry</h3>
      </div>

      <Nav className="flex-column">

        <Nav.Link href="#" className="nav-item active">
          <FaHome className="me-2" />
          Dashboard
        </Nav.Link>

        <Nav.Link href="#" className="nav-item">
          <FaUser className="me-2" />
          Profile
        </Nav.Link>

        <Nav.Link href="#" className="nav-item">
          <FaProjectDiagram className="me-2" />
          Projects
        </Nav.Link>

        <Nav.Link href="#" className="nav-item">
          <FaGraduationCap className="me-2" />
          Education
        </Nav.Link>

        <Nav.Link href="#" className="nav-item">
          <FaCertificate className="me-2" />
          Certificates
        </Nav.Link>

        <Nav.Link href="#" className="nav-item">
          <FaCog className="me-2" />
          Settings
        </Nav.Link>

      </Nav>

      <div className="logout">

        <button className="logout-btn">
          <FaSignOutAlt className="me-2" />
          Logout
        </button>

      </div>

    </div>
  );
};

export default Sidebar;