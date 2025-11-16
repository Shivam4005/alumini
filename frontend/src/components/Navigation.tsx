import { GraduationCap } from "lucide-react";
import "../css/Navigation.css";

function Navigation() {
  return (
    <nav className="navigation">
      <div className="navigation-container">
        <div className="navigation-content">
          <div className="logo-section">
            <div className="logo-icon">
              <GraduationCap className="icon" />
            </div>
            <span className="logo-text">AlumniConnect</span>
          </div>

          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#network">Network</a>
            <a href="#events">Events</a>
            <a href="#about">About</a>
          </div>

          <div className="nav-actions">
            <button className="login-btn">Login</button>
            <button className="get-started-btn">Get Started</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
