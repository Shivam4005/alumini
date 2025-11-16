import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../css/Signup.css";

function Signup3() {
  const navigate = useNavigate();
  const location = useLocation();
  const prevData = location.state || {};

  const [careerData, setCareerData] = useState({
    jobTitle: "",
    companyName: "",
    experience: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCareerData({ ...careerData, [name]: value });
    e.target.setCustomValidity("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const experienceInput = e.currentTarget.elements.namedItem(
      "experience"
    ) as HTMLInputElement;

    if (
      !careerData.experience ||
      isNaN(Number(careerData.experience)) ||
      Number(careerData.experience) < 0
    ) {
      experienceInput.setCustomValidity(
        "Please enter a valid experience in years."
      );
      experienceInput.reportValidity();
      return;
    }
    const finalData = { ...prevData, ...careerData };
    try {
      const res = await fetch("http://localhost:8080/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      if (res.ok) {
        alert("Signup completed successfully!");
        navigate("/");
      } else {
        alert("Signup failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2 className="signup-title">Signup - Step 3</h2>

        <div className="input-group">
          <input
            type="text"
            name="jobTitle"
            placeholder="Current Job Title"
            value={careerData.jobTitle}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={careerData.companyName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <input
            type="number"
            name="experience"
            placeholder="Experience (in years)"
            value={careerData.experience}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <button type="submit" className="signup-btn">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Signup3;
