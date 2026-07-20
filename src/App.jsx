import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Absensi from "./components/Absensi.jsx";
import Admin from "./components/Admin.jsx";
import Login from "./components/Login.jsx";
import './components/baground.css'

function App() {
  const [currentPage, setCurrentPage] = useState("absensi");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  return (
    <div className="halaman-login">
      <Navbar setCurrentPage={setCurrentPage} />
      {currentPage === "absensi" && <Absensi />}
      {currentPage === "admin" &&
        (isLoggedIn ? (
          <Admin />
        ) : (
          <Login onLoginSuccess={handleLoginSuccess} />
          )
        )}
    </div>
  );
}

export default App;
