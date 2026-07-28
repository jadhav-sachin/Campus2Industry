import React, { useState, useEffect } from 'react'
import { Outlet } from "react-router-dom";
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import "../assets/CSS/layouts/DashBoardlayout.css"

const DashBoardLayout = () => {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <>

            <Navbar
                isOpen={isOpen}
                toggleSidebar={() => setIsOpen(!isOpen)}
            />
            <div className="dashboard-layout d-flex w-100 position-relative">
                <Sidebar
                    isOpen={isOpen}
                    toggleSidebar={() => setIsOpen(!isOpen)}

                />
                <main className="dashboard-content">
                    <Outlet />
                </main>

            </div>

        </>
    )
};

export default DashBoardLayout;
