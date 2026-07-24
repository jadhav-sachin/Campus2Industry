import React from 'react'
import { NavLink, useLocation } from "react-router-dom"
import "../assets/css/Components/Sidebar.css"

const iconNames = ['icon-save', 'icon-settings', 'icon-dashboard', 'icon-requests', 'icon-applicants', 'icon-users', 'icon-mentor',
    'icon-projects', 'icon-platform-analysis', 'icon-notifications', 'icon-help', 'icon-messages', 'icon-drafts', 'icon-applications'
];
const icons = iconNames.reduce((acc, name) => {
    const variableName = name.replace('-', '_');
    acc[variableName] = new URL(`../assets/Images/CommonImages/icons/${name}.png`, import.meta.url).href;
    return acc;
}, {});

const { icon_save, icon_settings, icon_dashboard, icon_requests, icon_applicants, icon_users, icon_mentor, icon_projects,
    icon_platform_analysis, icon_notifications, icon_help, icon_messages, icon_drafts, icon_applications } = icons;

const StudentMenu = [
    {
        title: "Dashboard",
        path: "/student/dashboard",
        icon: icon_dashboard,
    },
    {
        title: "Projects",
        path: "/student/projects",
        icon: icon_projects,
    },
    {
        title: "Mentors",
        path: "/student/mentors",
        icon: icon_mentor,
    },
    {
        title: "Applications",
        path: "/student/applications",
        icon: icon_applications,
    },
    {
        title: "Saved",
        path: "/student/saved",
        icon: icon_save,
    },
    {
        title: "Messages",
        path: "/student/messages",
        icon: icon_messages,
    },
    {
        title: "Notifications",
        path: "/student/notifications",
        icon: icon_notifications,
    },
    {
        title: "Settings",
        path: "/student/settings",
        icon: icon_settings,
    },
    {
        title: "Help & Assistant",
        path: "/student/help",
        icon: icon_help,
    },
];

const clientMenu = [
    {
        title: "Dashboard",
        path: "/client/dashboard",
        icon: icon_dashboard,
    },
    {
        title: "Projects",
        path: "/client/projects",
        icon: icon_projects,
    },
    {
        title: "Applicants",
        path: "/client/applicants",
        icon: icon_applicants,
    },
    {
        title: "Messages",
        path: "/client/messages",
        icon: icon_messages,
    },
    {
        title: "Notifications",
        path: "/client/notifications",
        icon: icon_notifications,
    },
    {
        title: "Drafts",
        path: "/client/drafts",
        icon: icon_drafts,
    },
    {
        title: "Settings",
        path: "/client/settings",
        icon: icon_settings,
    },
    {
        title: "Help & Assistant",
        path: "/client/help",
        icon: icon_help,
    },
];

const mentorMenu = [
    {
        title: "Dashboard",
        path: "/mentor/dashboard",
        icon: icon_dashboard,
    },
    {
        title: "Projects",
        path: "/mentor/projects",
        icon: icon_projects,
    },
    {
        title: "Requests",
        path: "/mentor/requests",
        icon: icon_requests,
    },
    {
        title: "Messages",
        path: "/mentor/messages",
        icon: icon_messages,
    },
    {
        title: "Notifications",
        path: "/mentor/notifications",
        icon: icon_notifications,
    },
    {
        title: "Settings",
        path: "/mentor/settings",
        icon: icon_settings,
    },
    {
        title: "Help & Assistant",
        path: "/mentor/help",
        icon: icon_help,
    },
];

const adminMenu = [
    {
        title: "Dashboard",
        path: "/admin/dashboard",
        icon: icon_dashboard,
    },
    {
        title: "Users",
        path: "/admin/users",
        icon: icon_users,
    },
    {
        title: "Projects",
        path: "/admin/projects",
        icon: icon_projects,
    },
    {
        title: "Platform Analysis",
        path: "/admin/platform-analysis",
        icon: icon_platform_analysis,
    },
    {
        title: "Notifications",
        path: "/admin/notifications",
        icon: icon_notifications,
    },
    {
        title: "Settings",
        path: "/admin/settings",
        icon: icon_settings,
    },


];

const userMenu = {
    student: StudentMenu,
    client: clientMenu,
    mentor: mentorMenu,
    admin: adminMenu
};

const SideBar = ({ isOpen, toggleSidebar }) => {
    const location = useLocation();
    const role = location.pathname.split("/")[1];
    const menu = userMenu[role] || StudentMenu;
    return (
        <>
            <aside className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
                <div className="sidebar-header">
                    <h3>{isOpen ? "Campus2Industry" : "C2I"}</h3>
                    <button
                        className="toggle-btn"
                        onClick={toggleSidebar}
                    >
                        ☰
                    </button>
                </div>

                <nav className="sidebar-menu">
                    {menu.map((item) => {
                        return (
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
                        );

                    })}

                </nav>

            </aside>

        </>
    )
}

export default SideBar
