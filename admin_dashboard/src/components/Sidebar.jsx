import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaBoxOpen,
  FaShoppingCart,
  FaUserCircle,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

function Sidebar({ collapsed, setCollapsed }) {
  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>

      <div className="sidebar-header">

        {!collapsed && <h4>Admin Panel</h4>}

        <button
          className="toggle-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </button>

      </div>

      <NavLink to="/">
        <FaTachometerAlt />
        {!collapsed && <span>Dashboard</span>}
      </NavLink>

      <NavLink to="/users">
        <FaUsers />
        {!collapsed && <span>Users</span>}
      </NavLink>

      <NavLink to="/products">
        <FaBoxOpen />
        {!collapsed && <span>Products</span>}
      </NavLink>

      <NavLink to="/orders">
        <FaShoppingCart />
        {!collapsed && <span>Orders</span>}
      </NavLink>

      <NavLink to="/profile">
        <FaUserCircle />
        {!collapsed && <span>Profile</span>}
      </NavLink>

      <NavLink to="/settings">
        <FaCog />
        {!collapsed && <span>Settings</span>}
      </NavLink>

      <NavLink to="/login">
        <FaSignOutAlt />
        {!collapsed && <span>Logout</span>}
      </NavLink>

    </div>
  );
}

export default Sidebar;