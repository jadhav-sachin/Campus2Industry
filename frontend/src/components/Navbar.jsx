import React, {
    useEffect,
    useState,
} from "react";

import {
    NavLink,
    useLocation,
} from "react-router-dom";

import {
    Navbar,
    Container,
    Image,
    Dropdown,
} from "react-bootstrap";

import {
    PersonCircle,
    List,
    X,
} from "react-bootstrap-icons";

import axios from "axios";

import campus2industry_logo from "../assets/Images/CommonImages/FinalLogo.png";
import getSidebarMenu from "../config/sidebarMenu";

import "../assets/css/Components/Navbar.css";


const API_URL =
    "http://localhost:8080/api";


const NavBar = () => {

    const { pathname } = useLocation();

    const role =
        pathname.split("/")[1] || "";


    const menu =
        getSidebarMenu(role);


    const [
        mobileMenu,
        setMobileMenu,
    ] = useState(false);


    const [
        userName,
        setUserName,
    ] = useState("User");


    /* ==========================================
       GET CURRENT USER PROFILE
    ========================================== */

    useEffect(() => {

        const fetchCurrentUser =
            async () => {

                try {

                    const token =
                        localStorage.getItem(
                            "token"
                        );


                    if (!token) {
                        return;
                    }


                    const config = {
                        headers: {
                            Authorization:
                                `Bearer ${token}`,
                        },
                    };


                    let endpoint = "";


                    /* =================================
                       STUDENT
                    ================================= */

                    if (role === "student") {

                        endpoint =
                            `${API_URL}/student/profile`;

                    }


                    /* =================================
                       CLIENT
                    ================================= */

                    else if (role === "client") {

                        endpoint =
                            `${API_URL}/client/profile`;

                    }


                    /* =================================
                       MENTOR
                    ================================= */

                    else if (role === "mentor") {

                        endpoint =
                            `${API_URL}/mentor/profile`;

                    }


                    else {
                        return;
                    }


                    const response =
                        await axios.get(
                            endpoint,
                            config
                        );


                    const profile =
                        response.data?.data;


                    const name =
                        profile?.user?.name;


                    if (name) {

                        setUserName(name);

                    }

                } catch (error) {

                    console.error(
                        "Failed to load current user:",
                        error
                    );

                }

            };


        fetchCurrentUser();

    }, [role]);


    /* ==========================================
       LOGOUT
    ========================================== */

    const handleLogout = () => {

        console.log(
            "Logout clicked"
        );

        // Logout API will be added here

    };


    return (

        <Navbar className="navbar">

            <Container
                fluid
                className="navbar-container"
            >


                {/* ================= MOBILE MENU BUTTON ================= */}

                <button
                    className="mobile-menu-button"
                    onClick={() =>
                        setMobileMenu(
                            !mobileMenu
                        )
                    }
                    aria-label="Toggle navigation"
                >

                    {mobileMenu
                        ? <X />
                        : <List />
                    }

                </button>


                {/* ================= LOGO ================= */}

                <NavLink
                    to={`/${role}/dashboard`}
                    className="navbar-brand"
                    onClick={() =>
                        setMobileMenu(false)
                    }
                >

                    <Image
                        src={
                            campus2industry_logo
                        }
                        className="brand-name"
                    />

                </NavLink>


                {/* ================= DESKTOP NAVIGATION ================= */}

                <div className="navbar-menu">

                    {menu.map(
                        (item) => (

                            <NavLink
                                key={
                                    item.path
                                }
                                to={
                                    item.path
                                }
                                className={({
                                    isActive,
                                }) =>
                                    `nav-item ${
                                        isActive
                                            ? "active"
                                            : ""
                                    }`
                                }
                            >

                                {
                                    item.title
                                }

                            </NavLink>

                        )
                    )}

                </div>


                {/* ================= USER DROPDOWN ================= */}

                <Dropdown
                    className="navbar-user"
                >

                    <Dropdown.Toggle
                        variant="link"
                        className="user-dropdown"
                    >

                        <PersonCircle
                            className="user-icon"
                        />


                        <div className="user-info">

                            <strong>
                                {userName}
                            </strong>


                            <small>
                                {role}
                            </small>

                        </div>

                    </Dropdown.Toggle>


                    <Dropdown.Menu
                        align="end"
                        className="profile-dropdown"
                    >

                        <Dropdown.Item
                            onClick={
                                handleLogout
                            }
                            className="logout-item"
                        >

                            Logout

                        </Dropdown.Item>

                    </Dropdown.Menu>

                </Dropdown>

            </Container>


            {/* ================= MOBILE NAVIGATION ================= */}

            {mobileMenu && (

                <div className="mobile-menu">

                    {menu.map(
                        (item) => (

                            <NavLink
                                key={
                                    item.path
                                }
                                to={
                                    item.path
                                }
                                className={({
                                    isActive,
                                }) =>
                                    `mobile-nav-item ${
                                        isActive
                                            ? "active"
                                            : ""
                                    }`
                                }
                                onClick={() =>
                                    setMobileMenu(
                                        false
                                    )
                                }
                            >

                                {
                                    item.title
                                }

                            </NavLink>

                        )
                    )}

                </div>

            )}

        </Navbar>

    );

};


export default NavBar;