import { Card, Button } from "react-bootstrap";

import {
    BsSearch,
    BsPeople,
    BsFolderPlus
} from "react-icons/bs";

import "../../../assets/css/pages/Student/dashboard/QuickActions.css";


const QuickActions = () => {

    return (
        <Card className="quick-actions-card">

            <Card.Body>

                <h5>Quick Actions</h5>

                <p className="quick-actions-subtitle">
                    Get started with your next step
                </p>


                <div className="quick-actions-list">

                    <Button className="quick-action-btn">

                        <BsSearch />

                        <span>
                            Explore Projects
                        </span>

                    </Button>


                    <Button className="quick-action-btn">

                        <BsPeople />

                        <span>
                            Find a Mentor
                        </span>

                    </Button>


                    <Button className="quick-action-btn">

                        <BsFolderPlus />

                        <span>
                            Apply to Project
                        </span>

                    </Button>

                </div>

            </Card.Body>

        </Card>
    );
};

export default QuickActions;