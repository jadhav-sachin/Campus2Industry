import React from "react";
import { Container, Image, Button } from "react-bootstrap";
import { PersonCircle } from "react-bootstrap-icons";
import { NavLink, useNavigate } from "react-router-dom";

import SidebarMenu from "../config/sidebarMenu";

import campus2industry_logo from "../assets/images/FinalLogo.png";
import "../assets/css/components/Navbar.css";

const NavBar = () => {

    const menu = SidebarMenu();
    const navigate = useNavigate();

    // =========================
    // LOGOUT
    // =========================
    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/admin/login", {
            replace: true
        });
    };

    // =========================
    // ADMIN PROFILE
    // =========================
    const handleProfile = () => {
        navigate("/admin/profile");
    };

    return (
        <header className="admin-navbar">

            <Container fluid className="admin-navbar-container">

                {/* Logo */}
                {/* Logo + Project Name */}
                <div className="navbar-brand-section">

                    <Image
                        src={campus2industry_logo}
                        alt="Campus2Industry"
                        className="brand-logo"
                    />

                    <span className="project-name">
                        Campus2Industry
                    </span>

                </div>


                {/* Menu Items */}
                <nav className="navbar-menu">

                    {menu.map((item) => (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `navbar-menu-item ${isActive ? "active" : ""
                                }`
                            }
                        >
                            <span>
                                {item.title}
                            </span>
                        </NavLink>

                    ))}

                </nav>


                {/* Admin User Section */}
                <div className="navbar-user">

                    {/* Profile */}
                    <div
                        className="admin-profile"
                        onClick={handleProfile}
                        title="Admin Profile"
                    >

                        <PersonCircle
                            size={34}
                            className="admin-profile-icon"
                        />

                        <span>
                            Admin
                        </span>

                    </div>


                    {/* Logout */}
                    <Button
                        variant="outline-light"
                        size="sm"
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </Button>

                </div>

            </Container>

        </header>
    );
};

export default NavBar;