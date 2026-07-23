import React,{useState} from 'react'
import { Outlet } from "react-router-dom";
import Sidebar from '../Components/Sidebar'
import Navbar from '../Components/Navbar'
const DashBoardLayout = () => {
    const [isOpen,setIsOpen] = useState(true);
    return (
        <>
            <div className="dashboard-layout">
                <Sidebar
                    isOpen={isOpen}
                    toggleSidebar={() => setIsOpen(!isOpen)}
                />

                <Navbar 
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
