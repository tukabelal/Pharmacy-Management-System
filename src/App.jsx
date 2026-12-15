import React from "react";
import Home from "./Components/home.jsx";
import { Route, Routes } from "react-router-dom";
import Login from "./Components/login.jsx";
import SignUp from "./Components/signUp.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signUp" element={<SignUp />} />
    </Routes>
  );
}

export default App;
