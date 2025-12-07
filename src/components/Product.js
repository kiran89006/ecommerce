import React from "react";
import { Link, Outlet } from "react-router-dom";

const Product = () => {
  return (
    <>
      <div style={{ display: "flex", gap: "20px" }}>
        <input type="search" placeholder="search products"></input>
      </div>
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link to="featured">Featured</Link>
        <Link to="new">New</Link>
      </nav>
      <Outlet />
    </>
  );
};

export default Product;
