function Orders() {

  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div>

      <h1>📦 Orders</h1>

      {orders.map((item) => (

        <div
          key={item.id}
          style={{
            display: "flex",
            gap: "15px",
            marginBottom: "15px"
          }}
        >

          <img
            src={item.image}
            alt={item.name}
            width="120"
          />

          <div>
            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <p>Qty: {item.qty}</p>
          </div>

        </div>

      ))}

    </div>
  );
}

export default Orders;