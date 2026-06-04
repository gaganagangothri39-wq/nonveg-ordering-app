import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Orders.css";

function Orders() {

  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  // LOAD CART DATA
  useEffect(() => {

    const cartData = JSON.parse(
      localStorage.getItem("cart")
    ) || [];

    setOrders(cartData);

  }, []);

  // TOTAL PRICE
  const total = orders.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (

    <div className="orders-page">

      <h1>📦 My Orders</h1>

      {orders.length === 0 ? (

        <h2>No Orders Found</h2>

      ) : (

        orders.map((item) => (

          <div className="order-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div>

              <h2>{item.name}</h2>

              <p>Price: ₹ {item.price}</p>

              <p>Quantity: {item.qty}</p>

            </div>

          </div>

        ))

      )}

      <div className="total-box">

        <h2>Total Amount: ₹ {total}</h2>
<button onClick={() => navigate("/payment")}>
  Proceed Payment 💳
</button>

      </div>

    </div>
  );
}

export default Orders;