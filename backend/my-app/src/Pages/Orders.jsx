import "./Orders.css";

function Orders() {

  const orders = JSON.parse(

    localStorage.getItem("orders")

  ) || [];

  return (

    <div className="orders-page">

      <h1>
        📦 My Orders
      </h1>

      <div className="orders-grid">

        {orders.map((item, index) => (

          <div
            className="order-card"
            key={index}
          >

            <img
              src={item.image}
              alt=""
            />

            <h2>
              {item.name}
            </h2>

            <p>
              ₹{item.price}
            </p>

            <span>
              Qty: {item.qty}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Orders;