import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

import "../../../assets/CSS/Public/Home/NavBar.css";
import logo from "../../../assets/images/CommonImages/FinalLogo.png";

const NavBar = () => {
  return (
    <Navbar
      expand="lg"
      className="custom-navbar"
      sticky="top"
    >
      <Container fluid>

        <Navbar.Brand href="#Home">
          <img
            src={logo}
            alt="Campus2Industry Logo"
            className="logo"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="mx-auto nav-links">

            <Nav.Link href="#Home">
              Home
            </Nav.Link>

            <Nav.Link href="#About">
              About Us
            </Nav.Link>

            <Nav.Link href="#Features">
              Features
            </Nav.Link>

            <Nav.Link href="#HowItWorks">
              How It Works
            </Nav.Link>

            <Nav.Link href="#ContactUs">
              Contact Us
            </Nav.Link>

          </Nav>

          <div className="d-flex gap-3">

            <Link to="/login">
              <Button
                variant="outline-light"
                className="login-btn"
              >
                Sign In
              </Button>
            </Link>

            <Link to="/signup">
              <Button className="register-btn">
                Sign Up
              </Button>
            </Link>

          </div>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
};

export default NavBar;