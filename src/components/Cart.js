import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";

import Tooltip from "@mui/material/Tooltip";
import InfoIcon from "@mui/icons-material/Info";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);
  const navigate = useNavigate();
  // console.log("cartItems", cartItems);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  const handleRemove = (indexToRemove) => {
    const updatedCart = cartItems.filter((_, index) => {
      // console.log("id", id);
      // console.log("idToRemove", idToRemove);
      return index !== indexToRemove;
    });

    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div
      style={{
        display: "flex", // Main container flex
        gap: "20px",
        alignItems: "flex-start",
        padding: "20px",
      }}
    >
      <div style={{ flex: 2 }}>
        {cartItems.map((item, index) => {
          return (
            <>
              <div
                style={{
                  width: "100%",
                  height: "200px",
                  margin: "16px 0",
                  padding: "16px",

                  display: "flex",

                  gap: "20px",
                  border: "0.5px solid black",
                  borderRadius: "10px",
                  backgroundColor: "#f5f5f5",
                  alignItems: "center",
                }}
              >
                <img
                  style={{
                    width: "100px",
                    height: "150px",
                    objectFit: "contain",
                  }}
                  src={item.image}
                  alt={"img"}
                />

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    flex: 1,
                    height: "130px",
                  }}
                >
                  <div>
                    <h5>{item.title}</h5>
                    <p>{item.category}</p>
                    <p>${item.price}</p>
                  </div>

                  <div style={{ display: "flex", gap: "100px" }}>
                    <button
                      style={{ border: "none", background: "none" }}
                      onClick={(e) => handleRemove(index)}
                    >
                      Remove
                    </button>
                    <button
                      style={{
                        background: "orange",
                        width: "100px",
                        height: "40px",
                      }}
                    >
                      PLACE ORDER
                    </button>
                  </div>
                </div>
              </div>
            </>
          );
        })}
      </div>

      {/* Sidebar */}
      <div
        style={{
          marginLeft: "40px",
          flex: 1,
          padding: "16px",
          border: "0.5px solid black",
          borderRadius: "5px",
          backgroundColor: "#f5f5f5",
          height: "fit-content",
        }}
      >
        <h3>Order Summary</h3>
        <p>
          Total Items
          <Tooltip title="Total items here">
            <InfoIcon
              style={{ fonctSize: "5px", cursor: "pointer", color: "blue" }}
            />
          </Tooltip>
          : {cartItems.length}
        </p>
        <h4 style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          Total Price
          <Tooltip title="Total price includes product price, taxes, and GT charges">
            <InfoIcon
              style={{ fontSize: "18px", cursor: "pointer", color: "#1976d2" }}
            />
          </Tooltip>
          : ${totalPrice.toFixed(2)}
        </h4>
        <button
          style={{
            width: "100%",
            padding: "10px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
          onClick={() => {
            navigate("/Payment");
          }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};
export default Cart;
