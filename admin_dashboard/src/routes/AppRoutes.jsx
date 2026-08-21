import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";

import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import Projects from "../pages/Projects";
import ContactRequests from "../pages/ContactRequests";
import AdminLogin from "../components/AdminLogin";
import AdminProfile from "../pages/AdminProfile";

const AppRoutes = () => {
    return (
        <BrowserRouter>

            <Routes>

                {/* Root */}
                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/admin/login"
                            replace
                        />
                    }
                />

                {/* =========================
                    ADMIN LOGIN
                    No Navbar / Footer
                ========================= */}
                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />

                {/* =========================
                    ADMIN LAYOUT
                ========================= */}
                <Route
                    path="/admin"
                    element={<AdminLayout />}
                >

                    {/* /admin → /admin/dashboard */}
                    <Route
                        index
                        element={
                            <Navigate
                                to="dashboard"
                                replace
                            />
                        }
                    />

                    {/* Dashboard */}
                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />

                    {/* Users */}
                    <Route
                        path="users"
                        element={<Users />}
                    />

                    {/* Projects */}
                    <Route
                        path="projects"
                        element={<Projects />}
                    />

                    {/* Contact Requests */}
                    <Route
                        path="contact-requests"
                        element={<ContactRequests />}
                    />

                    {/* Admin Profile */}
                    <Route
                        path="profile"
                        element={<AdminProfile />}
                    />

                </Route>

            </Routes>

        </BrowserRouter>
    );
};

export default AppRoutes;