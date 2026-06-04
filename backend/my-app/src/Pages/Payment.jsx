import { useState } from "react";

import "./Payment.css";

function Payment() {

  // 💳 Payment Method
  const [method, setMethod] =
    useState("");

  // ✅ Pay Function
  const handlePayment = () => {

    if (!method) {

      alert(
        "Please Select Payment Method ❌"
      );

      return;
    }

    alert(
  `🎉 Order Successfully Placed ✅

💳 Payment Method:
${method}

🍗 Your food is being prepared`
);
  
  };

  return (

    <div className="payment-page">

      <div className="payment-box">

        <h1>
          💳 Payment
        </h1>

        {/* ONLINE PAYMENT */}
        <label>

          <input
            type="radio"
            name="payment"
            value="Online Payment"
            checked={
              method ===
              "Online Payment"
            }
            onChange={(e) =>
              setMethod(
                e.target.value
              )
            }
          />

          Online Payment

        </label>

        {/* CASH ON DELIVERY */}
        <label>

          <input
            type="radio"
            name="payment"
            value="Cash On Delivery"
            checked={
              method ===
              "Cash On Delivery"
            }
            onChange={(e) =>
              setMethod(
                e.target.value
              )
            }
          />

          Cash On Delivery

        </label>

        {/* CARD PAYMENT */}
        <label>

          <input
            type="radio"
            name="payment"
            value="Card Payment"
            checked={
              method ===
              "Card Payment"
            }
            onChange={(e) =>
              setMethod(
                e.target.value
              )
            }
          />

          Card Payment

        </label>

        {/* BUTTON */}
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