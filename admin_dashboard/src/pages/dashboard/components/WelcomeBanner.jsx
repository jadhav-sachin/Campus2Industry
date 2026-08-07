import { Card } from "react-bootstrap";

const WelcomeBanner = () => {
  return (
    <Card className="border-0 shadow-sm rounded-4 p-4 mb-4">
      <h2 className="fw-bold">Welcome Back, Admin 👋</h2>
      <p className="text-muted mb-0">
        Manage users, projects and monitor the Campus2Industry platform.
      </p>
    </Card>
  );
};

export default WelcomeBanner;