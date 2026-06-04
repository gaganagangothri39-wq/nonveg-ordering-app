import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    addToCart,
    decreaseQty,
  } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="p-10">
      <h1 className="text-4xl text-white mb-5">
        Cart Items 🛒
      </h1>

      {/* TOTAL */}
      <h2 className="text-2xl text-white mb-10">
        Total: ₹ {total}
      </h2>

      {cart.length === 0 ? (
        <p className="text-white text-xl">Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-2xl mb-5 flex gap-5 items-center"
          >
            <img
              src={item.image}
              className="w-40 h-40 object-cover rounded-xl"
            />

            <div className="flex-1">
              <h1 className="text-2xl font-bold">
                {item.name}
              </h1>

              <h1 className="text-xl">
                ₹ {item.price}
              </h1>

              {/* QUANTITY CONTROLS */}
              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="bg-gray-300 px-3 py-1 rounded"
                >
                  ➖
                </button>

                <span className="text-lg font-bold">
                  {item.qty}
                </span>

                <button
                  onClick={() => addToCart(item)}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  ➕
                </button>
              </div>

              {/* REMOVE */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="mt-3 bg-red-500 text-white px-4 py-2 rounded"
              >
                Remove ❌
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;