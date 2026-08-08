import Nav from "react-bootstrap/Nav";
import "../../assets/css/components/common/ProjectNav.css";

const NavTabs = ({ tabs, activeTab, onTabChange }) => {
  return (
    <Nav className="nav-tabs-custom">
      {tabs.map((tab) => (
        <Nav.Item key={tab.key}>
          <Nav.Link
            className={`nav-tab ${
              activeTab === tab.key ? "active-tab" : ""
            }`}
            onClick={() => onTabChange(tab.key)}
          >
            {tab.label}
          </Nav.Link>
        </Nav.Item>
      ))}
    </Nav>
  );
};

export default NavTabs;