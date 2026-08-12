import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../assets/css/layouts/DashBoardlayout.css";

const DashBoardLayout = () => {
    return (
        <>
            <Navbar className="navbar"/>

            <main className="dashboard-content">
                <Outlet />
            </main>

            <Footer />
        </>
    );
};

export default DashBoardLayout;