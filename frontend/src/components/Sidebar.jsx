// import React from 'react'
// import { NavLink } from "react-router-dom"
// import getSidebarMenu from '../config/sidebarMenu';
// import "../assets/css/Components/Sidebar.css"
// import { useLocation } from 'react-router-dom';
// const Sidebar = ({ isOpen, toggleSidebar }) => {
//     const {pathname} = useLocation();
//     const role = pathname.split("/")[1] || [];
//     const menu = getSidebarMenu(role);
    
//     const handleNavigation = () => {
//         if (window.innerWidth <= 991 && toggleSidebar) {
//             toggleSidebar();
//         }
//     };

//     return (
//         <>
//             <aside className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
//                 <nav className="sidebar-menu">
//                     {menu.map((item) => (
//                         <NavLink
//                             key={item.path}
//                             to={item.path}
//                             className={({ isActive }) =>
//                                 isActive
//                                     ? "menu-item active"
//                                     : "menu-item"
//                             }
//                         >
//                             <img src={item.icon} className="menu-icon" />
//                             {isOpen && (
//                                 <span>{item.title}</span>
//                             )}

//                         </NavLink>
//                     ))}

//                 </nav>

//             </aside>

//         </>
//     )
// }

// export default Sidebar
