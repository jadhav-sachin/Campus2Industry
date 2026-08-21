import React from "react";
import "../assets/css/pages/PlatformAnalysis.css";

const PlatformAnalysis = () => {
    return (
        <div className="platform-analysis">

            {/* Header */}
            <div className="analysis-header">
                <h1>Platform Analysis</h1>
                <p>
                    Overview of Campus2Industry platform performance and activity.
                </p>
            </div>

            {/* Statistics */}
            <div className="analysis-stats">

                <div className="analysis-card students">
                    <span>Total Students</span>
                    <h2>12,568</h2>
                    <p>Registered students</p>
                </div>

                <div className="analysis-card mentors">
                    <span>Total Mentors</span>
                    <h2>1,245</h2>
                    <p>Active mentors</p>
                </div>

                <div className="analysis-card clients">
                    <span>Total Clients</span>
                    <h2>532</h2>
                    <p>Registered companies</p>
                </div>

                <div className="analysis-card projects">
                    <span>Total Projects</span>
                    <h2>1,326</h2>
                    <p>Projects created</p>
                </div>

            </div>

            {/* Platform Activity */}
            <div className="analysis-section">

                <div className="section-header">
                    <h2>Platform Activity</h2>
                    <span>Current Overview</span>
                </div>

                <table className="analysis-table">
                    <thead>
                        <tr>
                            <th>Category</th>
                            <th>Total</th>
                            <th>Active</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td>Students</td>
                            <td>12,568</td>
                            <td>11,842</td>
                            <td>
                                <span className="status active">Active</span>
                            </td>
                        </tr>

                        <tr>
                            <td>Mentors</td>
                            <td>1,245</td>
                            <td>1,102</td>
                            <td>
                                <span className="status active">Active</span>
                            </td>
                        </tr>

                        <tr>
                            <td>Clients</td>
                            <td>532</td>
                            <td>487</td>
                            <td>
                                <span className="status active">Active</span>
                            </td>
                        </tr>

                        <tr>
                            <td>Projects</td>
                            <td>1,326</td>
                            <td>812</td>
                            <td>
                                <span className="status active">Active</span>
                            </td>
                        </tr>
                    </tbody>
                </table>

            </div>

            {/* Project Overview */}
            <div className="analysis-section">

                <div className="section-header">
                    <h2>Project Overview</h2>
                    <span>Project Status</span>
                </div>

                <div className="project-overview">

                    <div>
                        <span>Total Projects</span>
                        <strong>1,326</strong>
                    </div>

                    <div>
                        <span>Active Projects</span>
                        <strong>812</strong>
                    </div>

                    <div>
                        <span>Completed Projects</span>
                        <strong>432</strong>
                    </div>

                    <div>
                        <span>Open Applications</span>
                        <strong>654</strong>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default PlatformAnalysis;