import React from "react";
import { Link, NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <div>
      <nav>
        <ul style={{ listStyleType: "none", display: "flex", gap: "20px" }}>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/product">Products</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default NavBar;
