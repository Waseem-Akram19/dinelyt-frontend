import React from "react";
import "./ProfileWidget.css";

const ProfileWidget = ({ user }) => {
    return (
        <div className="profile-widget-card">
            <h3 className="widget-title">DINELYT PROFILE WIDGET</h3>
            <p className="widget-subtitle">Showcase your Dinelyt profile on your blog</p>

            <div className="widget-preview">
                <div className="widget-overlay">
                    <div className="widget-avatar">
                        <img src="https://ui-avatars.com/api/?name=Waseem+Akram&background=E0E0E0&color=696969&size=150" alt="Avatar" />
                    </div>
                    <h4 className="widget-name">{user?.name || "Waseem Akram"}</h4>
                    <div className="widget-stats">
                        <div className="w-stat">
                            <span className="w-count">0</span>
                            <span className="w-label">REVIEWS</span>
                        </div>
                        <div className="w-stat">
                            <span className="w-count">0</span>
                            <span className="w-label">PHOTOS</span>
                        </div>
                        <div className="w-stat">
                            <span className="w-count">0</span>
                            <span className="w-label">FOLLOWERS</span>
                        </div>
                    </div>
                </div>
            </div>

            <a href="#widget" className="get-widget-link">Get this widget <span>›</span></a>
        </div>
    );
};

export default ProfileWidget;
