import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "../assets/css/layouts/AdminLayout.css";

const AdminLayout = () => {
    return (
        <div className="admin-layout">

            <div className="admin-navbar">
                <Navbar />
            </div>

            <main className="admin-scroll-area">

                <div className="admin-page-content">
                    <Outlet />
                </div>

                <Footer />

            </main>

        </div>
    );
};

export default AdminLayout;