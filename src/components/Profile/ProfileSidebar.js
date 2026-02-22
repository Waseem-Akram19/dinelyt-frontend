import React from "react";
import "./ProfileSidebar.css";

const ProfileSidebar = ({ activeTab, onTabChange }) => {
    const activityItems = [
        { id: "reviews", label: "Reviews" },
        { id: "photos", label: "Photos" },
        { id: "followers", label: "Followers" },
        { id: "recently-viewed", label: "Recently Viewed" },
    ];

    return (
        <div className="profile-sidebar">
            <div className="sidebar-section">
                <h3 className="section-title">ACTIVITY</h3>
                <ul className="sidebar-list">
                    {activityItems.map((item) => (
                        <li
                            key={item.id}
                            className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
                            onClick={() => onTabChange(item.id)}
                        >
                            {item.label}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="sidebar-section">
                <h3 className="section-title">ONLINE ORDERING</h3>
                <ul className="sidebar-list">
                    <li className="sidebar-item">My addresses</li>
                </ul>
            </div>

            <div className="sidebar-section">
                <h3 className="section-title">PAYMENTS</h3>
                <ul className="sidebar-list">
                    <li className="sidebar-item">Manage Cards</li>
                </ul>
            </div>

            <div className="sidebar-section">
                <h3 className="section-title">TABLE BOOKING</h3>
                <ul className="sidebar-list">
                    <li className="sidebar-item">Your Bookings</li>
                </ul>
            </div>
        </div>
    );
};

export default ProfileSidebar;
