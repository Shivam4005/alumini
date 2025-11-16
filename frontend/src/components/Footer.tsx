import React from "react";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";
import "../css/footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-header">
              <div className="brand-icon">
                <GraduationCap className="icon" />
              </div>
              <span className="brand-title">AlumniConnect</span>
            </div>
            <p className="brand-description">
              Bridging the gap between education and career success through meaningful alumni connections.
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <Mail className="contact-icon" />
                <span>contact@alumniconnect.com</span>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <MapPin className="contact-icon" />
                <span>123 Education St, University City</span>
              </div>
            </div>
          </div>

          <div className="footer-links">
            <h3 className="links-title">Platform</h3>
            <ul className="links-list">
              <li><a href="#">Alumni Directory</a></li>
              <li><a href="#">Event Management</a></li>
              <li><a href="#">Career Services</a></li>
              <li><a href="#">Mentorship Program</a></li>
              <li><a href="#">Fundraising Tools</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="links-title">Resources</h3>
            <ul className="links-list">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Best Practices</a></li>
              <li><a href="#">Case Studies</a></li>
              <li><a href="#">API Documentation</a></li>
              <li><a href="#">Integration Guide</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © 2024 AlumniConnect. All rights reserved.
          </p>
          <div className="footer-policy">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
