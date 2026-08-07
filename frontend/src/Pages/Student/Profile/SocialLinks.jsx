import React from "react";
import { Card } from "react-bootstrap";
import {
  FaLinkedin,
  FaGithub,
  FaGlobe,
  FaInstagram,
  FaExternalLinkAlt,
} from "react-icons/fa";

import "../../../assets/CSS/Pages/Student/Profile/SE.css";

const socialLinks = [
  {
    icon: <FaLinkedin />,
    title: "LinkedIn",
    link: "linkedin.com/in/vaishnavi",
    color: "linkedin",
  },
  {
    icon: <FaGithub />,
    title: "GitHub",
    link: "github.com/vaishnavi",
    color: "github",
  },
  {
    icon: <FaGlobe />,
    title: "Portfolio",
    link: "vaishnavi.dev",
    color: "portfolio",
  },
  {
    icon: <FaInstagram />,
    title: "Instagram",
    link: "@vaishnavi",
    color: "instagram",
  },
];

const SocialLinks = () => {
  return (
    <Card className="social-card">

      <Card.Body>

        <h5 className="mb-4">
          Social Links
        </h5>

        {socialLinks.map((item, index) => (

          <div
            key={index}
            className="social-item"
          >

            <div className={`social-icon ${item.color}`}>
              {item.icon}
            </div>

            <div className="social-content">

              <h6>{item.title}</h6>

              <small>{item.link}</small>

            </div>

            <FaExternalLinkAlt className="social-arrow" />

          </div>

        ))}

      </Card.Body>

    </Card>
  );
};

export default SocialLinks;