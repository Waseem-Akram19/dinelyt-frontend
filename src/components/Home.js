import React, { useState, useEffect, useRef } from "react";
import { FaChevronDown, FaUserCircle } from "react-icons/fa";
import API from "../api/api";
import Swal from "sweetalert2";
import "./Home.css";
import Signup from "./Signup";
import Login from "./Login";

function Home() {
  const [authMode, setAuthMode] = useState(null); // 'signup', 'login', or null
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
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
      setIsLoggedIn(false);
      setShowDropdown(false);
    }
  };

  const onLoginSuccess = () => {
    setIsLoggedIn(true);
    setAuthMode(null);
  };

  return (
    <div>
      <div className="hero">
        <div className="navbar">
          <img src="/dinelyt.png" alt="Dinelyt Logo" className="logo-img" />
          <div className="nav-actions">
            <span className="nav-link">Add restaurant</span>

            {!isLoggedIn ? (
              <>
                <span className="nav-link" onClick={() => setAuthMode("login")}>Log in</span>
                <span className="nav-link" onClick={() => setAuthMode("signup")}>
                  Sign up
                </span>
              </>
            ) : (
              <div
                className="user-profile"
                onClick={() => setShowDropdown(!showDropdown)}
                ref={dropdownRef}
              >
                <FaUserCircle className="user-icon" />
                <span className="user-name">Waseem</span>
                <FaChevronDown className={`arrow-icon ${showDropdown ? "up" : ""}`} />

                {showDropdown && (
                  <div className="dropdown-menu">
                    <div className="dropdown-item">Profile</div>
                    <div className="dropdown-item">Reviews</div>
                    <div className="dropdown-item">Settings</div>
                    <div className="dropdown-item logout" onClick={handleLogout}>Log out</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="overlay">
          <h1>Dinelyt</h1>
          <p>Discover the best restaurants near you</p>
        </div>
      </div>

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

      {/* Locations */}
      <div className="locations">
        <div className="locations-header">
          {/* <img src="/images/pakistan_flag.png" alt="Pakistan Flag" className="flag-icon" /> */}
          <h2>Popular locations in Pakistan</h2>
        </div>
        <p className="locations-description">
          Explore the vibrant culinary landscape of Pakistan. From the historic spice-filled alleys
          of Lahore to the cosmopolitan flavors of Karachi, discover the best dining
          experiences across the nation's most iconic cities.
        </p>

        <div className="city-grid">
          {[
            { name: "Karachi", img: "/images/locations/karachi.png" },
            { name: "Lahore", img: "/images/locations/lahore.png" },
            { name: "Islamabad", img: "/images/locations/islamabad.png" },
            { name: "Faisalabad", img: "/images/locations/faisalabad.png" },
            { name: "Peshawar", img: "/images/locations/peshawar.png" },
            { name: "Multan", img: "/images/locations/lahore.png" }, // Using Lahore as placeholder for others
            { name: "Quetta", img: "/images/locations/karachi.png" }, // Using Karachi as placeholder
            { name: "Hyderabad", img: "/images/locations/faisalabad.png" }, // Using Faisalabad as placeholder
            { name: "Sialkot", img: "/images/locations/islamabad.png" } // Using Islamabad as placeholder
          ].map((city, index) => (
            <div key={index} className="city-card" style={{ '--bg-img': `url(${city.img})` }}>
              <div className="card-content">
                <span>{city.name} Restaurants</span>
                <span className="arrow">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="footer">
        <h3>Dinelyt</h3>
        <p>© 2026 Dinelyt. All rights reserved.</p>
      </div>
    </div>
  );
}

export default Home;