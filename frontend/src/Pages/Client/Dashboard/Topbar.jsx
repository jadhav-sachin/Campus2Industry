import React from "react";
import "../../../assets/CSS/Pages/Client/Dashboard/Topbar.css";

import {
  FaBars,
  FaSearch,
  FaBell,
  FaUserCircle
} from "react-icons/fa";

const Topbar = () => {
  return (
    <div className="topbar">

      <div className="topbar-left">

        <button className="menu-btn">
          <FaBars />
        </button>

        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search for opportunities, projects..."
          />
        </div>

      </div>

      <div className="topbar-right">

        <div className="profile">

          <FaUserCircle className="profile-icon" />

          <div>

            <h6>Sachin Jadhav</h6>

            <small>Student</small>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Topbar;