import React, { useState } from "react";
import "./login.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

function Login() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("/api/ct/auth_log.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const result = await response.json();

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
    <>
      <div className="image">
        <img src="/result_object1 (2).png" />
      </div>
      <div className="shape">
        <img src="/result_shape1 (1).png" />
      </div>
      <div className="shape2">
        <img src="/result_shape1 (1).png" />
      </div>
      <div className="login">
        <h1>User Login</h1>
        <input
          type="email"
          placeholder="UserName"
          className="email"
          value={username}
          name="username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <FontAwesomeIcon
          icon={faUser}
          size="s"
          style={{ color: "#707070" }}
          className="user"
        />

        <div className="password-wrapper">
          <input
            type={passwordVisible ? "text" : "password"}
            placeholder="Password"
            className="password"
            value={password}
            name="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <FontAwesomeIcon
            icon={faLock}
            size="s"
            style={{ color: "#707070" }}
            className="lock"
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className={`toggle-password ${passwordVisible ? "active" : ""}`}
          >
            <FontAwesomeIcon
              icon={passwordVisible ? faEyeSlash : faEye}
              size="s"
              style={{ color: "#707070" }}
            />
          </button>
        </div>

        <br />
        <br />
        <button className="logbutt" onClick={handlesignUp}>
          Sign Up
        </button>
        <button className="logbut" onClick={handleSubmit}>
          Log In
        </button>
      </div>
    </>
  );
}
export default Login;
