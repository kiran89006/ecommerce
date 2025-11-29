import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BoltIcon from "@mui/icons-material/Bolt";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

import "./Products.css";
import Header from "./Header";
const ProductDetails = (props) => {
  const { state } = useLocation();
  const { productData } = state;
  const navigate = useNavigate();

  return (
    <div>
      <div
        className="my-div my-div img"
        // onClick={() => {
        //   navigate("/Cart");
        // }}
      >
        <img src={productData.image} alt={"imgg"} />
        <h1 style={{ marginBottom: "1px" }}>
          Product Name:{productData.title}
        </h1>
        <p style={{ color: "blue ", marginBottom: "1px" }}>
          Description:{productData.description}
        </p>
        <p style={{ color: "orange" }}>Rating: {productData.rating.rate}</p>
        <div className="button-group">
          <button
            className="button-buy"
            onClick={() => {
              navigate("/Cart");
            }}
          >
            <BoltIcon></BoltIcon>BUY NOW
          </button>
          <button
            className="button-addtocart"
            onClick={() => {
              const cart = JSON.parse(localStorage.getItem("cart")) || [];
              cart.push(productData);
              localStorage.setItem("cart", JSON.stringify(cart));

              navigate("/Cart");
            }}
          >
            <AddShoppingCartIcon></AddShoppingCartIcon> ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
