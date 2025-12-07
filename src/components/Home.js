import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>This is home page</h1>
      <button onClick={() => navigate("Order_Summary", { replace: "true" })}>
        Place Order
      </button>
    </div>
  );
};

export default Home;
