import React from "react";
import { FaEnvelope } from "react-icons/fa";
import "../css/Subscribe.css";

const Subscribe: React.FC = () => {
  return (
    <div className="subscribe-container">
      <form className="subscribe-form">
        <h2 className="subscribe-title">Stay Updated</h2>
        <p className="subscribe-text">
          Get the latest updates on alumni management best practices and platform features.
        </p>

        <div className="input-group">
          <FaEnvelope className="icon" />
          <input
            type="email"
            placeholder="Enter your email"
            className="subscribe-input"
            required
          />
        </div>

        <button className="subscribe-btn">Subscribe</button>
      </form>
    </div>
  );
};

export default Subscribe;
