import React from "react";
import { useNavigate } from "react-router-dom";

const Order_Summary = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h2> your order is confirmed</h2>

      <button
        onClick={() => {
          navigate(-1);
        }}
      >
        Back
      </button>
    </div>
  );
};

export default Order_Summary;
