import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";

import { auth } from "../FireBase";
import "./Navbar.css";

const Navbar = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    alert("Logout Successfully");
  };

  return (
    <div className="navbar">
      <h2 className="logo">Firebase Auth</h2>

      <div className="nav-links">
        <Link className="nav-link" to="/home">
          Home
        </Link>

        <Link className="nav-link" to="/about">
          About
        </Link>

        <Link className="nav-link" to="/product">
          Product
        </Link>

        {user ? (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <Link className="nav-link" to="/">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;