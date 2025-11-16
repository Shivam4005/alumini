import React from "react";
import { Users, Calendar, TrendingUp } from "lucide-react";
import "../css/HeroSection.css";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-text-container">
          <h1 className="hero-title">
            Connect Your
            <span className="hero-title-block">Alumni Network</span>
          </h1>

          <p className="hero-description">
            Bridge the gap between education and career success. Build lasting
            relationships, foster mentorship, and unlock opportunities through a
            centralized alumni management platform.
          </p>

          <div className="hero-buttons">
            <button className="btn-get-started">Get Started Today</button>
            <button className="btn-watch-demo">Login</button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-header">
                <Users className="stat-icon" />
                <span className="stat-value">10K+</span>
              </div>
              <p className="stat-label">Alumni Connected</p>
            </div>
            <div className="stat-item">
              <div className="stat-header">
                <Calendar className="stat-icon" />
                <span className="stat-value">500+</span>
              </div>
              <p className="stat-label">Events Organized</p>
            </div>
            <div className="stat-item">
              <div className="stat-header">
                <TrendingUp className="stat-icon" />
                <span className="stat-value">95%</span>
              </div>
              <p className="stat-label">Success Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
