import React from 'react'
import { NavLink } from "react-router-dom"
import getSidebarMenu from '../config/sidebarMenu';
import "../assets/css/Components/Sidebar.css"

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const menu = getSidebarMenu("student");

    const handleNavigation = () => {
        if (window.innerWidth <= 991 && toggleSidebar) {
            toggleSidebar();
        }
    };

    return (
        <>
            <aside className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
                <nav className="sidebar-menu">
                    {menu.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive
                                    ? "menu-item active"
                                    : "menu-item"
                            }
                        >
                            <img src={item.icon} className="menu-icon" />
                            {isOpen && (
                                <span>{item.title}</span>
                            )}

                        </NavLink>
                    ))}

                </nav>

            </aside>

        </>
    )
}

export default Sidebar
