import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import Signup from "./Signup";
import Login from "./Login";
import Navbar from "./Navbar/Navbar";

function Home() {
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState(null); // 'signup', 'login', or null
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const onLoginSuccess = () => {
    setIsLoggedIn(true);
    setAuthMode(null);
  };

  return (
    <div>
      <div className="hero">
        <Navbar
          mode="transparent"
          isLoggedIn={isLoggedIn}
          onLoginClick={() => setAuthMode("login")}
          onSignupClick={() => setAuthMode("signup")}
          onLogout={() => setIsLoggedIn(false)}
        />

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