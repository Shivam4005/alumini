import { GraduationCap, Bell, LogOut, User } from "lucide-react";
import "../css/Header.css";

const Header: React.FC = () => {
  return (
    <header className="app-header">
      <div className="header-left">
        <div className="logo-section">
          <div className="logo-icon">
            <GraduationCap className="icon" />
          </div>
          <span className="logo-text">AlumniConnect</span>
        </div>

        <nav className="nav-links">
          <a href="/dashboard">Dashboard</a>
          <a href="/events">Events</a>
          <a href="/network">Network</a>
          <a href="/mentorship">Mentorship</a>
        </nav>
      </div>

      <div className="header-right">
        <button className="icon-btn">
          <Bell />
        </button>
        <button className="icon-btn">
          <User />
        </button>
        <button className="logout-btn">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
