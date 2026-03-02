import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ProfileHeader from "../../components/Profile/ProfileHeader";
import ProfileSidebar from "../../components/Profile/ProfileSidebar";
import ProfileWidget from "../../components/Profile/ProfileWidget";
import ReviewsContent from "../../components/Profile/ReviewsContent";
import Navbar from "../../components/Navbar/Navbar";
import "./ProfilePage.css";

import Signup from "../../components/Signup";
import Login from "../../components/Login";

const ProfilePage = () => {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState(location.state?.tab || "reviews");
    const [authMode, setAuthMode] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

    useEffect(() => {
        if (location.state?.tab) {
            setActiveTab(location.state.tab);
        }
    }, [location.state]);

    const onLoginSuccess = () => {
        setIsLoggedIn(true);
        setAuthMode(null);
    };

    const renderContent = () => {
        switch (activeTab) {
            case "reviews":
                return <ReviewsContent />;
            default:
                return (
                    <div className="placeholder-content">
                        <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
                        <p>Coming soon...</p>
                    </div>
                );
        }
    };

    return (
        <div className="profile-page-wrapper">
            <Navbar
                mode="white"
                isLoggedIn={isLoggedIn}
                onLoginClick={() => setAuthMode("login")}
                onSignupClick={() => setAuthMode("signup")}
                onLogout={() => setIsLoggedIn(false)}
            />

            {/* Auth Modal */}
            {authMode === "signup" && (
                <Signup
                    closeModal={() => setAuthMode(null)}
                    onSwitch={(mode) => setAuthMode(mode)}
                />
            )}
            {authMode === "login" && (
                <Login
                    closeModal={() => setAuthMode(null)}
                    onSwitch={(mode) => setAuthMode(mode)}
                    onSuccess={onLoginSuccess}
                />
            )}

            <div className="profile-page-container">
                <div className="header-section">
                    <ProfileHeader />
                </div>

                <div className="main-content-section">
                    <div className="sidebar-col">
                        <ProfileSidebar activeTab={activeTab} onTabChange={setActiveTab} />
                        <ProfileWidget />
                    </div>
                    <div className="content-col">
                        {renderContent()}
                    </div>
                </div>
            </div>

            <div className="profile-footer">
                <h3>Dinelyt</h3>
                <p>© 2026 Dinelyt. All rights reserved.</p>
            </div>
        </div>
    );
};

export default ProfilePage;
