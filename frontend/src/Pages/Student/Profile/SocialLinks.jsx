import React from "react";
import { Card } from "react-bootstrap";
import "../../../assets/CSS/Pages/Student/Profile/SE.css";

const SocialLinks = () => {
  return (
    <Card className="social-card">

      <Card.Body>

        <div className="d-flex justify-content-between mb-4">
          <h5>Social Links</h5>

          <a href="/">Edit</a>
        </div>

        <p><strong>LinkedIn</strong></p>
        <a href="/">linkedin.com/in/vaishnavi</a>

        <br /><br />

        <p><strong>GitHub</strong></p>
        <a href="/">github.com/vaishnavi</a>

        <br /><br />

        <p><strong>Portfolio</strong></p>
        <a href="/">vaishnavi.dev</a>

        <br /><br />

        <p><strong>Twitter</strong></p>
        <a href="/">twitter.com/vaishnavi</a>

        <br /><br />

        <p><strong>Twitter</strong></p>
        <a href="/">twitter.com/vaishnavi</a>

        <br /><br />

        <p><strong>Portfolio</strong></p>
        <a href="/">vaishnavi.dev</a>

      </Card.Body>

    </Card>
  );
};

export default SocialLinks;