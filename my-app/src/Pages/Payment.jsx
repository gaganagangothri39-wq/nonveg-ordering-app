import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css";

function Payment() {

  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] =
    useState("");

  const handlePayment = () => {

    if (paymentMethod === "") {

      alert("Please Select Payment Method ❌");

      return;
    }

    if (paymentMethod === "cod") {

      alert("Order Placed Successfully 🚚");

    } else {

      alert("Online Payment Successful ✅");
    }

    localStorage.removeItem("cart");

    navigate("/success");
  };

  return (

    <div className="payment-page">

      <div className="payment-box">

        <h1>💳 Payment</h1>

        {/* CASH ON DELIVERY */}
        <div className="payment-option">

          <input
            type="radio"
            name="payment"
            value="cod"
            onChange={(e) =>
              setPaymentMethod(e.target.value)
            }
          />

          <label>
            Cash On Delivery 🚚
          </label>

        </div>

        {/* ONLINE PAYMENT */}
        <div className="payment-option">

          <input
            type="radio"
            name="payment"
            value="online"
            onChange={(e) =>
              setPaymentMethod(e.target.value)
            }
          />

          <label>
            Online Payment 💳
          </label>

        </div>

        {/* ONLINE INPUTS */}
        {paymentMethod === "online" && (

          <div>

            <input
              type="text"
              placeholder="Enter Card Number"
            />

            <input
              type="text"
              placeholder="Enter Name"
            />

            <input
              type="text"
              placeholder="Enter CVV"
            />

          </div>

        )}

        <button onClick={handlePayment}>
          Confirm Order
        </button>

      </div>

    </div>
  );
}

export default Payment;