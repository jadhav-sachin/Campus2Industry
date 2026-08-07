import { NavLink } from "react-router-dom";
import SidebarMenu from "../config/sidebarMenu";
import "../assets/css/components/Sidebar.css";
import sidebarMenu from "../config/sidebarMenu";
const Sidebar = ({ isOpen, toggleSidebar }) => {

    const menu = SidebarMenu();
    const isMobile = window.innerWidth <= 991;
    return (

        <aside
            className={`sidebar ${
                isMobile
                    ? (isOpen ? "open" : "")
                    : (isOpen ? "" : "collapsed")
            }`}
        >

            <nav className="sidebar-menu">

                {menu.map((item)=>(

                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({isActive})=>
                            isActive
                                ? "menu-item active"
                                : "menu-item"
                        }
                        onClick={()=>{
                            if(isMobile){
                                toggleSidebar();
                            }
                        }}
                    >

                        <img
                            src={item.icon}
                            alt={item.title}
                            className="menu-icon"
                        />

                        {((!isMobile && isOpen) || isMobile) && (

                            <span>{item.title}</span>

                        )}

                    </NavLink>

                ))}

            </nav>

        </aside>

    );

};

export default Sidebar;