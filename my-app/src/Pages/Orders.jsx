import { useEffect, useState } from "react";
import "./Orders.css";
function Orders() {

  const orders =
    JSON.parse(
      localStorage.getItem("orders")
    ) || [];

  const total =
    JSON.parse(
      localStorage.getItem("total")
    ) || 0;

  return (

    <div>

      <h1>📦 Orders</h1>

      {orders.map((item) => (

        <div key={item.id}>

          <img
            src={item.image}
            alt={item.name}
            width="100"
          />

          <h3>{item.name}</h3>

          <p>Qty: {item.qty}</p>

          <p>₹{item.price}</p>

        </div>

      ))}

      <h2>Total: ₹{total}</h2>

      <h1>
        ✅ Order Successful
      </h1>

    </div>
  );
}

export default Orders; 