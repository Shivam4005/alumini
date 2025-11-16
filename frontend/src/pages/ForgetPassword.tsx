import { useState } from "react";
import { FaEnvelope } from "react-icons/fa";
import "../css/ForgetPassword.css";

function ForgetPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    console.log("Password reset link sent to:", email);
    alert("A password reset link has been sent to your email.");
    setEmail("");
  };

  return (
    <div className="forget-container">
      <form className="forget-form" onSubmit={handleSubmit}>
        <h2 className="forget-title">Forgot Password</h2>
        <p className="forget-text">
          Enter your email address and we'll send you a link to reset your password.
        </p>

        <div className="input-group">
          <FaEnvelope className="icon" />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="forget-btn">
          Send Reset Link
        </button>

        <p className="back-login">
          <a href="/login">Back to Login</a>
        </p>
      </form>
    </div>
  );
}

export default ForgetPassword;
