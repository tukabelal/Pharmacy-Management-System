import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../api/client";

function SignUp() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const navigate = useNavigate();
  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const signUpTry = () => {
    const username = document.querySelector(".email").value;
    const password = document.querySelector(".password").value;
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
    <>
      <div className="image">
        <img src={`${import.meta.env.BASE_URL}result_object1 (2).png`} />
      </div>
      <div className="shape">
        <img src={`${import.meta.env.BASE_URL}result_shape1 (1).png`} />
      </div>
      <div className="shape2">
        <img src={`${import.meta.env.BASE_URL}result_shape1 (1).png`} />
      </div>
      <div className="login">
        <h1>User Sign Up</h1>
        <input
          type="email"
          placeholder="UserName"
          className="email"
          name="username"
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
            name="password"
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
        <button className="logbutt" onClick={signUpTry}>Sign Up</button>
        <br />
      </div>
    </>
  );
}
export default SignUp;
