import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2>Institute Management System</h2>
    </div>
  );
};

export default Navbar;