import React from "react";
import "../../assets/CSS/CDashboard/Sidebar.css";

import {
  FaTachometerAlt,
  FaFolderOpen,
  FaUsers,
  FaEnvelope,
  FaBell,
  FaFileAlt,
  FaCog,
  FaQuestionCircle,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="sidebar">

      <div className="logo">
        <h3>
          <span className="logo-icon">C</span> Campus2Industry
        </h3>
      </div>

      <ul className="menu">

        <li className="active">
          <FaTachometerAlt />
          Dashboard
        </li>

        <li>
          <FaFolderOpen />
          Projects
        </li>

        <li>
          <FaUsers />
          Applicants
        </li>

        <li>
          <FaEnvelope />
          Messages
        </li>

        <li>
          <FaBell />
          Notifications
        </li>

        <li>
          <FaFileAlt />
          Drafts
        </li>

        <li>
          <FaCog />
          Settings
        </li>

        <li>
          <FaQuestionCircle />
          Help & Support
        </li>

      </ul>

      <div className="skill-card">

        <h5>Enhance your Skills</h5>

        <p>
          Complete projects as much as you can.
        </p>

      </div>

    </div>
  );
};

export default Sidebar;