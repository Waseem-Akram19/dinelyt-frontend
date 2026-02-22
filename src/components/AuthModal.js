import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css"; // Reuse the existing animations and modal styles

export default function AuthModal({ title, closeModal, children }) {
    const [isClosing, setIsClosing] = useState(false);
    const navigate = useNavigate();

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            if (closeModal) {
                closeModal();
            } else {
                navigate("/");
            }
        }, 300); // Match CSS animation duration
    };

    return (
        <div className={`modal-overlay ${isClosing ? "closing" : ""}`} onClick={handleClose}>
            <div
                className={`signup-modal ${isClosing ? "closing" : ""}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    <h2>{title}</h2>
                    <span className="close-btn" onClick={handleClose}>
                        ×
                    </span>
                </div>
                {children}
            </div>
        </div>
    );
}
