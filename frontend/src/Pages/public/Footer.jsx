import React from "react";
import { FaHeart } from "react-icons/fa";

import "../../assets/css/public/Footer.css";

const Footer = () => {
    return (
        <footer className="dashboard-footer">

            <div className="footer-left">
                © 2026 Campus2Industry. All rights reserved.
            </div>

            <div className="footer-right">
                <span>Made with</span>
                <FaHeart className="footer-heart" />
                <span>for students</span>
            </div>

        </footer>
    );
};

export default Footer;