import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhone, FaLock, FaUserTag } from "react-icons/fa";
import "../css/Signup.css";

function Signup1() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "STUDENT",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    e.target.setCustomValidity("");
  };

  const handleNext = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    const form = e.target as HTMLFormElement;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;
    const phoneInput = form.elements.namedItem("phone") as HTMLInputElement;
    const passwordInput = form.elements.namedItem(
      "password"
    ) as HTMLInputElement;
    const confirmInput = form.elements.namedItem(
      "confirmPassword"
    ) as HTMLInputElement;

    if (!emailRegex.test(formData.email)) {
      emailInput.setCustomValidity("Please enter a valid email address.");
      emailInput.reportValidity();
      return;
    }

    if (!phoneRegex.test(formData.phone)) {
      phoneInput.setCustomValidity(
        "Please enter a valid 10-digit phone number."
      );
      phoneInput.reportValidity();
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      confirmInput.setCustomValidity("Passwords do not match.");
      confirmInput.reportValidity();
      return;
    }

    navigate("/signup2", { state: formData });
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleNext}>
        <h2 className="signup-title">Signup - Step 1</h2>

        <div className="input-group">
          <FaUser className="icon" />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaEnvelope className="icon" />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaPhone className="icon" />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaLock className="icon" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaLock className="icon" />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaUserTag className="icon" />
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="ADMIN">Admin</option>
            <option value="ALUMNI">Alumni</option>
            <option value="STUDENT">Student</option>
            <option value="FACULTY">Faculty</option>
          </select>
        </div>

        <button type="submit" className="signup-btn">
          Next
        </button>
      </form>
    </div>
  );
}

export default Signup1;
