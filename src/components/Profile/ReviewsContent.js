import React from "react";
import "./ReviewsContent.css";

const ReviewsContent = () => {
    return (
        <div className="reviews-content">
            <h2 className="content-title">Reviews</h2>
            <div className="empty-state">
                <div className="empty-illustration">
                    <svg viewBox="0 0 200 200" className="empty-svg">
                        <circle cx="100" cy="100" r="80" fill="#f8f8f8" />
                        <path d="M70 100 L130 100 M100 70 L100 130" stroke="#e0e0e0" strokeWidth="4" />
                    </svg>
                </div>
                <p className="empty-text">Nothing here yet</p>
            </div>
        </div>
    );
};

export default ReviewsContent;
