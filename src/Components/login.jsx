import React, { useState } from "react";
import "./login.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faEye,
  faEyeSlash,
  faPills,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../api/client";

function Login() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await apiPost("auth_log.php", { username, password });

    if (result == "loggedIn") {
      navigate("/");
    } else {
      alert("User not found");
    }
  };
  const handlesignUp = () => {
    navigate("/signUp");
  };

  return (
    <div className="auth">
      <aside className="auth-aside">
        <div className="auth-brand">
          <div className="auth-brand-mark">
            <FontAwesomeIcon icon={faPills} />
          </div>
          <span className="auth-brand-name">Pharmacy Management System</span>
        </div>

        <div className="auth-copy">
          <h1>Everything the pharmacy runs on, in one place.</h1>
          <p>
            Stock, companies, customers and every invoice in or out, without a
            paper register.
          </p>
        </div>

        <div className="auth-art">
          <img
            src={`${import.meta.env.BASE_URL}result_object1 (2).png`}
            alt="Illustration of a prescription pad, pills and a medicine bottle"
          />
        </div>
      </aside>

      <main className="auth-main">
        <div className="auth-card">
          <h2>User Login</h2>
          <p className="sub">Sign in to open the dashboard.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-input">
              <FontAwesomeIcon icon={faUser} className="lead-icon" />
              <input
                type="text"
                placeholder="UserName"
                value={username}
                name="username"
                aria-label="User name"
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="auth-input">
              <FontAwesomeIcon icon={faLock} className="lead-icon" />
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder="Password"
                className="password"
                value={password}
                name="password"
                aria-label="Password"
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="toggle-password"
                aria-label={passwordVisible ? "Hide password" : "Show password"}
              >
                <FontAwesomeIcon icon={passwordVisible ? faEyeSlash : faEye} />
              </button>
            </div>

            <div className="auth-actions">
              <button type="submit" className="btn btn-primary btn-block">
                Log In
              </button>
              <button
                type="button"
                className="btn btn-block"
                onClick={handlesignUp}
              >
                Sign Up
              </button>
            </div>
          </form>

          <div className="auth-note">
            The demo runs on sample data, so any username and password opens the
            dashboard.
          </div>
        </div>
      </main>
    </div>
  );
}
export default Login;
