import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronDown, FaUserCircle, FaMapMarkerAlt, FaSearch, FaCrosshairs, FaPlus } from "react-icons/fa";
import API from "../../api/api";
import Swal from "sweetalert2";
import "./Navbar.css";

const Navbar = ({ mode = "white", isLoggedIn: isLoggedInProp, onLoginClick, onSignupClick, onLogout }) => {
    const navigate = useNavigate();
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);
    const [showLocationDropdown, setShowLocationDropdown] = useState(false);
    const profileDropdownRef = useRef(null);
    const locationDropdownRef = useRef(null);

    // Derived state: Prop takes precedence, fallback to localStorage
    const isLoggedIn = isLoggedInProp !== undefined ? isLoggedInProp : !!localStorage.getItem("token");

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
                setShowProfileDropdown(false);
            }
            if (locationDropdownRef.current && !locationDropdownRef.current.contains(event.target)) {
                setShowLocationDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = async () => {
        try {
            await API.delete("/users/sign_out");
            await Swal.fire({
                icon: "success",
                title: "Logged Out",
                text: "You have been logged out successfully.",
                timer: 2000,
                showConfirmButton: false,
                timerProgressBar: true,
            });
        } catch (err) {
            console.error("Logout failed", err);
        } finally {
            localStorage.removeItem("token");
            if (onLogout) onLogout();
            setShowProfileDropdown(false);
            navigate("/");
        }
    };

    return (
        <nav className={`main-navbar ${mode}`}>
            <div className="nav-container">
                <div className="nav-left">
                    <img
                        src={mode === "transparent" ? "/dinelyt.png" : "/dinelyt-black.png"}
                        alt="Dinelyt Logo"
                        className="nav-logo"
                        onClick={() => navigate("/")}
                    />
                </div>

                {mode === "white" && (
                    <div className="nav-center">
                        <div className="search-container">
                            <div className="location-box" ref={locationDropdownRef} onClick={() => setShowLocationDropdown(!showLocationDropdown)}>
                                <FaMapMarkerAlt className="icon-marker" />
                                <span className="current-loc">Karachi</span>
                                <FaChevronDown className={`icon-arrow ${showLocationDropdown ? "up" : ""}`} />

                                {showLocationDropdown && (
                                    <div className="location-dropdown">
                                        <div className="loc-item">
                                            <FaCrosshairs className="loc-icon-red" />
                                            <div className="loc-text">
                                                <span className="loc-title">Detect current location</span>
                                                <span className="loc-subtitle">Using GPS</span>
                                            </div>
                                        </div>
                                        <div className="loc-item add-address">
                                            <FaPlus className="loc-icon-red" />
                                            <span className="loc-title">Add address</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="search-divider"></div>
                            <div className="search-box">
                                <FaSearch className="icon-search" />
                                <input type="text" placeholder="Search for restaurant, cuisine or a dish" />
                            </div>
                        </div>
                    </div>
                )}

                <div className="nav-right">
                    <div className="nav-actions-wrapper">
                        <span className="nav-link add-res-link">Add restaurant</span>
                        {!isLoggedIn ? (
                            <div className="auth-links">
                                <span className="nav-link" onClick={onLoginClick}>Log in</span>
                                <span className="nav-link" onClick={onSignupClick}>Sign up</span>
                            </div>
                        ) : (
                            <div className="user-profile-nav" ref={profileDropdownRef} onClick={() => setShowProfileDropdown(!showProfileDropdown)}>
                                <div className="user-avatar-circle">
                                    <FaUserCircle className="user-icon-svg" />
                                </div>
                                <span className="user-name-text">Waseem</span>
                                <FaChevronDown className={`arrow-icon-small ${showProfileDropdown ? "up" : ""}`} />

                                {showProfileDropdown && (
                                    <div className="profile-dropdown-menu">
                                        <div className="dropdown-item" onClick={() => navigate("/profile", { state: { tab: "activity" } })}>Profile</div>
                                        <div className="dropdown-item" onClick={() => navigate("/profile", { state: { tab: "reviews" } })}>Reviews</div>
                                        <div className="dropdown-item" onClick={() => navigate("/profile", { state: { tab: "settings" } })}>Settings</div>
                                        <div className="dropdown-item logout" onClick={handleLogout}>Log out</div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
