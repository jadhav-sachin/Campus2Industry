import React from "react";

import "../assets/css/public/Footer.css";

const Footer = () => {
    return (
        <footer className="dashboard-footer">

            <div className="footer-left">
                © 2026 Campus2Industry. All rights reserved.
            </div>

            <div className="footer-right">
                <span>Learn</span>
                <span className="footer-dot">•</span>
                <span>Connect</span>
                <span className="footer-dot">•</span>
                <span>Grow</span>
            </div>

        </footer>
    );
};

export default Footer;