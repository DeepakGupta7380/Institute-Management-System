import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <Link to="/">Dashboard</Link>

      <Link to="/students">
        Students
      </Link>

      <Link to="/courses">
        Courses
      </Link>

      <Link to="/enrollments">
        Enrollments
      </Link>
    </div>
  );
};

export default Sidebar;