import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

import "../assets/css/AdminLayout.css";

const AdminLayout = () => {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <>
            <Navbar
                toggleSidebar={() => setIsOpen(!isOpen)}
            />

            <div className="dashboard-layout">

                <Sidebar
                    isOpen={isOpen}
                    toggleSidebar={() => setIsOpen(!isOpen)}
                />

                <main
                    className={`dashboard-content ${isOpen ? "" : "collapsed"
                        }`}
                >
                    <Outlet />
                </main>

            </div>
        </>
    )
}

export default AdminLayout
