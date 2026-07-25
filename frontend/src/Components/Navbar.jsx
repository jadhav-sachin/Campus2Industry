import React from "react";
import { useLocation } from "react-router-dom";
import { Container, Navbar, Image } from 'react-bootstrap';
import campus2industry_logo from '../assets/Images/CommonImages/campus2industry_logo.png'
import {
  List,
  PersonCircle
} from "react-bootstrap-icons";
import "../assets/css/Components/Navbar.css";

const NavBar = ({toggleSidebar }) => {
  // const location = useLocation();
  // const pageTitle = location.pathname.split("/")[2] || "Dashboard";
  return (
    <>
      <Navbar className="navbar" 
      style={{ background: 'linear-gradient(180deg, #05050A 0%, #111235 48%, #312E80 100%)' }}
      >
        <Container fluid>
          <div className="navbar-left">
            <button
              className="menu-btn"
              onClick={toggleSidebar}
            >
              <List size={25} />
            </button>
            <Image
              src={campus2industry_logo}
              alt="Logo"
              className="brand-name"
            />
          </div>
          <div className="navbar-right">
            <PersonCircle size={32} />
            <span>
              Sachin Jadhav
            </span>
          </div>
        </Container>
      </Navbar>

    </>
  )
}

export default NavBar;
