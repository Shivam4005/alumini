import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../css/Signup.css";

function Signup2() {
  const navigate = useNavigate();
  const location = useLocation();
  const prevData = location.state || {};

  const [collegeData, setCollegeData] = useState({
    collegeName: "",
    collegeEmail: "",
  });

  const colleges = ["ABC University", "XYZ College", "LMN Institute"];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCollegeData({ ...collegeData, [name]: value });
    e.target.setCustomValidity("");
  };

  const handleNext = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailInput = e.currentTarget.elements.namedItem("collegeEmail") as HTMLInputElement;

    if (!emailRegex.test(collegeData.collegeEmail)) {
      emailInput.setCustomValidity("Please enter a valid college email.");
      emailInput.reportValidity();
      return;
    }

    navigate("/signup3", { state: { ...prevData, ...collegeData } });
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleNext}>
        <h2 className="signup-title">Signup - Step 2</h2>

        <div className="input-group">
          <select
            name="collegeName"
            value={collegeData.collegeName}
            onChange={handleChange}
            required
          >
            <option value="">Select College</option>
            {colleges.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <input
            type="email"
            name="collegeEmail"
            placeholder="College Email"
            value={collegeData.collegeEmail}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="signup-btn">Next</button>
      </form>
    </div>
  );
}

export default Signup2;
