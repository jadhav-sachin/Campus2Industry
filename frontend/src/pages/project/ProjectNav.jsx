import Nav from "react-bootstrap/Nav";

import "./ProjectNav.css";

const ProjectNav = ({
  tabs,
  activeTab,
  onTabChange,
}) => {

  return (
    <Nav className="project-nav">

      {tabs.map((tab) => (
        <Nav.Item key={tab.key}>

          <Nav.Link
            href="#"
            className={`nav-tab ${activeTab === tab.key
                ? "active-tab"
                : ""
              }`}
            onClick={(e) => {
              e.preventDefault();
              onTabChange(tab.key);
            }}
          >
            {tab.label}
          </Nav.Link>

        </Nav.Item>
      ))}

    </Nav>
  );
};

export default ProjectNav;