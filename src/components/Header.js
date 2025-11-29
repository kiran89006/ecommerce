import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  return (
    <div
      style={{
        height: "30px",
        color: "blue",
        background: "blue",
        border: "1px solid black",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "white",
        // padding: "0 10px",
      }}
    >
      <h2 style={{ margin: 0 }}>My E-Commerce App</h2>
      <div>
        <button
          onClick={() => navigate("/Cart")}
          style={{ marginRight: "10px" }}
        >
          Cart
        </button>
        <button
          onClick={() => {
            console.log("Profile button clicked");
            navigate("/Profile");
          }}
        >
          Profile
        </button>
      </div>
    </div>
  );
};

export default Header;
