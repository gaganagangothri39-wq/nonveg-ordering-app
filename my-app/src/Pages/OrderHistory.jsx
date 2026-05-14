import "./OrderHistory.css";

function OrderHistory() {

  const orders = JSON.parse(

    localStorage.getItem("orders")

  ) || [];

  return (

    <div className="history-page">

      <h1>
        📦 Order History
      </h1>

      <div className="history-grid">

        {orders.map((item, index) => (

          <div
            className="history-card"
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

export default OrderHistory;