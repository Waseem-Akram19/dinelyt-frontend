import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Home from "./components/Home";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup onSwitch={(mode) => window.location.href = `/${mode}`} />} />
        <Route path="/login" element={<Login onSwitch={(mode) => window.location.href = `/${mode}`} />} />
      </Routes>
    </Router>
  );
}

export default App;