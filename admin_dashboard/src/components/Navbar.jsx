import React from "react";
import { Container, Navbar, Image } from "react-bootstrap";
import { List, PersonCircle } from "react-bootstrap-icons";

import campus2industry_logo from "../assets/images/campus2industry_logo.png";
import "../assets/css/components/Navbar.css";

const NavBar = ({ toggleSidebar }) => {
  return (
    <Navbar className="navbar">
      <Container fluid className="navbar-container">

        {/* Left Section */}
        <div className="navbar-left">
          <button
            className="menu-btn"
            onClick={toggleSidebar}
            aria-label="Toggle Sidebar"
          >
            <List size={26} />
          </button>

          <Image
            src={campus2industry_logo}
            alt="Campus2Industry"
            className="brand-logo"
          />
        </div>

        {/* Right Section */}
        <div className="navbar-right">
          <PersonCircle size={34} />

          <span className="user-name">
            Sachin Jadhav
          </span>
        </div>

      </Container>
    </Navbar>
  );
};

export default NavBar;