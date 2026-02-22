import React from "react";
import { FaCamera, FaPen } from "react-icons/fa";
import "./ProfileHeader.css";

const ProfileHeader = ({ user }) => {
    return (
        <div className="profile-header-container">
            <div className="cover-photo">
                <img
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                    alt="Cover"
                    className="cover-img"
                />
                <div className="edit-cover">
                    <FaCamera /> <span>Change Cover</span>
                </div>
            </div>

            <div className="profile-info-section">
                <div className="profile-pic-outer">
                    <div className="profile-pic-inner">
                        <img
                            src="https://ui-avatars.com/api/?name=Waseem+Akram&background=E0E0E0&color=696969&size=150"
                            alt="Profile"
                            className="user-img"
                        />
                    </div>
                    <div className="edit-pic-badge">
                        <FaCamera />
                    </div>
                </div>

                <div className="content-stats-wrapper">
                    <div className="user-main-info">
                        <h1 className="user-full-name">{user?.name || "Waseem Akram"}</h1>
                        <p className="user-location">Karachi, Pakistan</p>
                        <button className="edit-profile-btn">
                            <FaPen /> Edit profile
                        </button>
                    </div>

                    <div className="profile-stats">
                        <div className="stat-item">
                            <span className="stat-count">0</span>
                            <span className="stat-label">Reviews</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-count">0</span>
                            <span className="stat-label">Photos</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-count">0</span>
                            <span className="stat-label">Followers</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileHeader;
