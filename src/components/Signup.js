import React, { useState } from "react";
import Swal from "sweetalert2";
import API from "../api/api";
import AuthModal from "./AuthModal";
import { FcGoogle } from "react-icons/fc";

export default function Signup({ closeModal, onSwitch }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!fullName.trim())
      newErrors.fullName = "Please enter a valid name";

    if (!email.includes("@"))
      newErrors.email = "Invalid Email id";

    if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await API.post("/users", {
        user: { email, password },
      });

      await Swal.fire({
        icon: "success",
        title: "Account Created",
        text: "Signup successful! Please log in.",
        timer: 2000,
        showConfirmButton: false,
        timerProgressBar: true,
      });

      onSwitch("login");
    } catch (err) {
      setErrors({ server: err.response?.data?.error || "Signup failed" });
    }
  };

  const isDisabled = !fullName || !email || !password || !agree;

  return (
    <AuthModal title="Sign up" closeModal={closeModal}>
      <form onSubmit={handleSubmit}>
        {errors.server && <p className="error-text" style={{ marginBottom: "10px" }}>{errors.server}</p>}

        {/* Full Name */}
        <div className="input-group">
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={errors.fullName ? "error" : ""}
          />
          {errors.fullName && (
            <span className="error-text">{errors.fullName}</span>
          )}
        </div>

        {/* Email */}
        <div className="input-group">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? "error" : ""}
          />
          {errors.email && (
            <span className="error-text">{errors.email}</span>
          )}
        </div>

        {/* Password */}
        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={errors.password ? "error" : ""}
          />
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}
        </div>

        {/* Terms */}
        <div className="terms">
          <input
            type="checkbox"
            checked={agree}
            onChange={() => setAgree(!agree)}
          />
          <p>
            I agree to Dinelyt's{" "}
            <span>Terms of Service</span>,{" "}
            <span>Privacy Policy</span> and{" "}
            <span>Content Policies</span>
          </p>
        </div>

        {/* Create Button */}
        <button
          type="submit"
          disabled={isDisabled}
          className={`create-btn ${isDisabled ? "disabled" : ""}`}
        >
          Create account
        </button>

        <div className="divider">
          <span>or</span>
        </div>

        <button type="button" className="google-btn">
          <FcGoogle />
          Sign up with Google
        </button>

        <p className="login-text">
          Already have an account? <span onClick={() => onSwitch("login")}>Log in</span>
        </p>
      </form>
    </AuthModal>
  );
}
