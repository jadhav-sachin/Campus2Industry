import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import "../../assets/CSS/Home/NavBar.css";
// import logo from "../assets/Images/Logo.png";

const NavBar = () => {
  return (
    <Navbar expand="lg" className="custom-navbar">
      <Container>

        <Navbar.Brand href="#">
          <img src="" alt="Logo" className="logo"/>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="mx-auto nav-links">

            <Nav.Link href="#" className="active">
              Home
            </Nav.Link>

            <Nav.Link href="#">
              About Us
            </Nav.Link>

            <Nav.Link href="#">
              Features
            </Nav.Link>

            <Nav.Link href="#">
              How It Works
            </Nav.Link>

            <Nav.Link href="#">
              Contact Us
            </Nav.Link>

          </Nav>

          <div className="d-flex gap-3">

            <Button
              variant="outline-light"
              className="login-btn"
            >
              Login
            </Button>

            <Button className="register-btn">
              Register
            </Button>

          </div>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
};

export default NavBar;