import React, { useState } from "react";
import Swal from "sweetalert2";
import API from "../api/api";
import AuthModal from "./AuthModal";
import { FcGoogle } from "react-icons/fc";

export default function Login({ closeModal, onSwitch, onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post("/users/sign_in", {
        user: { email, password },
      });

      const token = response.headers.authorization;
      if (token) localStorage.setItem("token", token);

      await Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "Welcome back!",
        timer: 2000,
        showConfirmButton: false,
        timerProgressBar: true,
      });

      if (onSuccess) onSuccess();
      closeModal();
    } catch (err) {
      setErrors({ server: err.response?.data?.error || "Login failed" });
    }
  };

  const isDisabled = !email || !password;

  return (
    <AuthModal title="Login" closeModal={closeModal}>
      <form onSubmit={handleLogin}>
        {errors.server && <p className="error-text" style={{ marginBottom: "10px" }}>{errors.server}</p>}

        <div className="input-group">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.server ? "error" : ""}
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={errors.server ? "error" : ""}
          />
        </div>

        <button
          type="submit"
          disabled={isDisabled}
          className={`create-btn ${isDisabled ? "disabled" : ""}`}
        >
          Login
        </button>

        <div className="divider">
          <span>or</span>
        </div>

        <button type="button" className="google-btn">
          <FcGoogle />
          Sign in with Google
        </button>

        <p className="login-text">
          New to Dinelyt? <span onClick={() => onSwitch("signup")}>Create account</span>
        </p>
      </form>
    </AuthModal>
  );
}
