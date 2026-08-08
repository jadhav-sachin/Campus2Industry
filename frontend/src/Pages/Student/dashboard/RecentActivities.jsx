import { Card } from "react-bootstrap";

import {
    BsCheckCircle,
    BsPersonPlus,
    BsBookmark,
    BsAward
} from "react-icons/bs";

import "../../../assets/css/pages/Student/dashboard/RecentActivities.css";


const activityIcons = {
    session: <BsCheckCircle />,
    mentor: <BsPersonPlus />,
    saved: <BsBookmark />,
    certificate: <BsAward />
};


const RecentActivities = ({ activities = [] }) => {

    return (
        <Card className="dashboard-section-card">

            <Card.Body>

                <div className="section-header">

                    <div>
                        <h5>Recent Activities</h5>
                        <p>Your latest updates</p>
                    </div>

                </div>


                {activities.length === 0 ? (

                    <div className="empty-state">
                        No recent activities
                    </div>

                ) : (

                    activities.map((activity) => (

                        <div
                            className="activity-item"
                            key={activity.id}
                        >

                            <div className={`activity-icon ${activity.type}`}>
                                {activityIcons[activity.type]}
                            </div>


                            <div className="activity-content">

                                <h6>
                                    {activity.title}
                                </h6>

                                <p>
                                    {activity.description}
                                </p>

                            </div>


                            <span className="activity-time">
                                {activity.time}
                            </span>

                        </div>

                    ))

                )}

            </Card.Body>

        </Card>
    );
};

export default RecentActivities;