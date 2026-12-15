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

function SignUp() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const navigate = useNavigate();
  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const signUpTry = () => {
    const username = document.querySelector("#signUpUsername").value;
    const password = document.querySelector("#signUpPassword").value;
    apiPost("signUp.php", {
      username: username,
      password: password,
    })
      .then((result) => {
        if (result == "loggedIn") {
          navigate("/");
        } else if (result == "fail") {
          alert("Username is used");
        } else if (result == "success") {
          navigate("/login");
        } else {
          console.log(result);
        }
      })
      .catch((error) => console.error("Error:", error));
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
          <h1>One account for the whole pharmacy.</h1>
          <p>
            Items, suppliers, customers and invoices, kept in one place and
            ready for the next shift.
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
          <h2>User Sign Up</h2>
          <p className="sub">Create an account for the pharmacy.</p>

          <form
            className="auth-form"
            onSubmit={(event) => {
              event.preventDefault();
              signUpTry();
            }}
          >
            <div className="auth-input">
              <FontAwesomeIcon icon={faUser} className="lead-icon" />
              <input
                type="text"
                placeholder="UserName"
                id="signUpUsername"
                name="username"
                aria-label="User name"
              />
            </div>

            <div className="auth-input">
              <FontAwesomeIcon icon={faLock} className="lead-icon" />
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder="Password"
                className="password"
                id="signUpPassword"
                name="password"
                aria-label="Password"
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
                Sign Up
              </button>
            </div>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <button type="button" onClick={() => navigate("/login")}>
              Log in
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
export default SignUp;
