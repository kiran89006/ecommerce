import React, { useState } from "react";
import "./Products.css";

const Payment = () => {
  const [selected, setSelected] = useState("");

  return (
    <div className="payment-container">
      <h2>Choose Payment Method</h2>

      {/* Payment Options */}
      <div className="payment-option">
        <input
          type="radio"
          name="payment"
          value="upi"
          onChange={() => setSelected("upi")}
        />
        UPI
      </div>

      <div className="payment-option">
        <input
          type="radio"
          name="payment"
          value="card"
          onChange={() => setSelected("card")}
        />
        Credit/Debit Card
      </div>

      <div className="payment-option">
        <input
          type="radio"
          name="payment"
          value="cod"
          onChange={() => setSelected("cod")}
        />
        Cash on Delivery
      </div>

      {/* UPI Section */}
      {selected === "upi" && (
        <div className="section">
          <h3>Pay using UPI</h3>
          <input type="text" placeholder="Enter UPI ID (e.g. username@upi)" />
          <button className="pay-btn">Pay Now</button>
        </div>
      )}

      {/* Card Section */}
      {selected === "card" && (
        <div className="section">
          <h3>Card Payment</h3>
          <input type="text" placeholder="Card Number" />
          <div className="row">
            <input type="text" placeholder="MM/YY" />
            <input type="password" placeholder="CVV" />
          </div>
          <input type="text" placeholder="Name on Card" />
          <button className="pay-btn">Pay Now</button>
        </div>
      )}

      {/* COD Section */}
      {selected === "cod" && (
        <div className="section">
          <h3>Cash on Delivery</h3>
          <button className="pay-btn">Confirm Order</button>
        </div>
      )}
    </div>
  );
};

export default Payment;
