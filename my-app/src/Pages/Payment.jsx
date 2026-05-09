// src/pages/Payment.jsx

import { useState } from "react";
import "./Payment.css";

function Payment() {

  // 💳 Payment Method
  const [method, setMethod] =
    useState("");

  // 💳 Card Details
  const [cardNumber, setCardNumber] =
    useState("");

  const [cardName, setCardName] =
    useState("");

  const [expiry, setExpiry] =
    useState("");

  const [cvv, setCvv] =
    useState("");

  // 📦 Orders
  const orders =
    JSON.parse(
      localStorage.getItem("orders")
    ) || [];

  // 💰 Total
  const total =
    JSON.parse(
      localStorage.getItem("total")
    ) || 0;

  // ✅ Payment
  const handlePayment = () => {

    if (!method) {

      alert(
        "Select Payment Method ❌"
      );

      return;
    }

    // 💳 Card Validation
    if (
      method === "Card Payment"
    ) {

      if (
        !cardNumber ||
        !cardName ||
        !expiry ||
        !cvv
      ) {

        alert(
          "Fill All Card Details ❌"
        );

        return;
      }
    }

    alert(
      `Payment Successful ✅
Method: ${method}`
    );

    // 🧹 Clear Orders
    localStorage.removeItem(
      "orders"
    );

    localStorage.removeItem(
      "total"
    );
  };

  return (

    <div className="payment-page">

      <div className="payment-box">

        <h1>
          💳 Payment System
        </h1>

        {/* 📦 Order Summary */}
        <div className="order-summary">

          <h2>
            📦 Order Summary
          </h2>

          {orders.map((item) => (

            <div
              className="summary-item"
              key={item.id}
            >

              <p>
                {item.name}
              </p>

              <p>
                Qty: {item.qty}
              </p>

              <p>
                ₹
                {item.price *
                  item.qty}
              </p>

            </div>

          ))}

          <h3>
            Total: ₹{total}
          </h3>

        </div>

        {/* 💳 Payment Options */}
        <div className="payment-methods">

          {/* 🌐 Online */}
          <label>

            <input
              type="radio"
              name="payment"
              value="Online Payment"
              onChange={(e) =>
                setMethod(
                  e.target.value
                )
              }
            />

            🌐 Online Payment

          </label>

          {/* 💵 COD */}
          <label>

            <input
              type="radio"
              name="payment"
              value="Cash On Delivery"
              onChange={(e) =>
                setMethod(
                  e.target.value
                )
              }
            />

            💵 Cash On Delivery

          </label>

          {/* 💳 Card */}
          <label>

            <input
              type="radio"
              name="payment"
              value="Card Payment"
              onChange={(e) =>
                setMethod(
                  e.target.value
                )
              }
            />

            💳 Card Payment

          </label>

        </div>

        {/* 💳 Card Form */}
        {method ===
          "Card Payment" && (

          <div className="card-form">

            <input
              type="text"
              placeholder="Card Number"
              value={cardNumber}
              onChange={(e) =>
                setCardNumber(
                  e.target.value
                )
              }
            />

            <input
              type="text"
              placeholder="Card Holder Name"
              value={cardName}
              onChange={(e) =>
                setCardName(
                  e.target.value
                )
              }
            />

            <input
              type="text"
              placeholder="Expiry Date"
              value={expiry}
              onChange={(e) =>
                setExpiry(
                  e.target.value
                )
              }
            />

            <input
              type="password"
              placeholder="CVV"
              value={cvv}
              onChange={(e) =>
                setCvv(
                  e.target.value
                )
              }
            />

          </div>

        )}

        {/* 💰 Pay Button */}
        <button
          className="pay-btn"
          onClick={handlePayment}
        >
          Pay Now 💰
        </button>

      </div>

    </div>
  );
}

export default Payment;