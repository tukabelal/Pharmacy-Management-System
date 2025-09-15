import Login from "./Components/login.jsx";
import "./App.css";
import Home from "./Components/home.jsx";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  BrowserRouter,
} from "react-router-dom";
import Sidebar from "./Components/Sidebar.jsx";
import { useLocation } from "react-router-dom";
import SignUp from "./Components/signUp.jsx";

function App() {
  const location = useLocation();
  return (
    <>
      {/* <div>{location.pathname !== "/login" && <Sidebar />}</div> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signUp" element={<SignUp />} />
      </Routes>
    </>
  );
}

export default App;
