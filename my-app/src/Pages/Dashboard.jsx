// src/pages/Dashboard.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

  // 🔀 Navigation
  const navigate = useNavigate();

  // 🔍 Search
  const [search, setSearch] =
    useState("");

  // 🛒 Cart
  const [cart, setCart] =
    useState([]);

  // 🍗 Food Items
  const items = [

    {
      id: 1,
      name: "Chicken Fry",
      price: 220,
      image:
        "https://images.unsplash.com/photo-1604503468506-a8da13d82791"
    },

    {
      id: 2,
      name: "Fish Fry",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947"
    },

    {
      id: 3,
      name: "Mutton Fry",
      price: 320,
      image:
        "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd"
    },

    {
      id: 4,
      name: "Chicken Biryani",
      price: 280,
      image:
        "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a"
    },

    {
      id: 5,
      name: "Grilled Chicken",
      price: 350,
      image:
        "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b"
    },

    {
      id: 6,
      name: "Prawns Fry",
      price: 300,
      image:
        "https://images.unsplash.com/photo-1562967916-eb82221dfb92"
    },

    {
      id: 7,
      name: "Chicken Kebab",
      price: 260,
      image:
        "https://images.unsplash.com/photo-1529042410759-befb1204b468"
    },

    {
      id: 8,
      name: "Egg Curry",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
    },

    {
      id: 9,
      name: "Fish Curry",
      price: 290,
      image:
        "https://images.unsplash.com/photo-1625943555419-56a2cb596640"
    },

    {
      id: 10,
      name: "Mutton Biryani",
      price: 360,
      image:
        "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd"
    }

  ];

  // 🔍 Filter Food
  const filteredItems =
    items.filter((item) =>

      item.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // ➕ Add To Cart
  const addToCart = (item) => {

    const exist =
      cart.find(
        (i) => i.id === item.id
      );

    if (exist) {

      const updated =
        cart.map((i) =>

          i.id === item.id
            ? {
                ...i,
                qty: i.qty + 1
              }
            : i
        );

      setCart(updated);

    } else {

      setCart([
        ...cart,
        {
          ...item,
          qty: 1
        }
      ]);

    }
  };

  // ➕ Increase Qty
  const increaseQty = (id) => {

    const updated =
      cart.map((item) =>

        item.id === id
          ? {
              ...item,
              qty: item.qty + 1
            }
          : item
      );

    setCart(updated);
  };

  // ➖ Decrease Qty
  const decreaseQty = (id) => {

    const updated =
      cart.map((item) =>

        item.id === id &&
        item.qty > 1

          ? {
              ...item,
              qty: item.qty - 1
            }

          : item
      );

    setCart(updated);
  };

  // ❌ Delete Item
  const removeItem = (id) => {

    const updated =
      cart.filter(
        (item) => item.id !== id
      );

    setCart(updated);
  };

  // 💰 Total
  const total =
    cart.reduce(

      (sum, item) =>

        sum +
        item.price * item.qty,

      0
    );

  // 💳 Checkout
  const handleCheckout = () => {

    if (cart.length === 0) {

      alert(
        "Cart is Empty ❌"
      );

      return;
    }

    // 📦 Save Orders
    localStorage.setItem(
      "orders",
      JSON.stringify(cart)
    );

    // 💰 Save Total
    localStorage.setItem(
      "total",
      JSON.stringify(total)
    );

    alert(
      "Order Confirmed ✅"
    );

    // 🔀 Payment Page
    navigate("/payment");
  };

  return (

    <div className="dashboard">

      {/* 🍗 Food Section */}
      <div className="food-section">

        {/* 🎁 Offer */}
        <div className="offer-banner">

          🔥 Flat 50% OFF on
          Chicken Biryani 🍗

        </div>

        {/* 🔍 Search */}
        <div className="search-box">

          <input
            type="text"
            placeholder="Search Food..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

        {/* 🍗 Food Grid */}
        <div className="food-grid">

          {filteredItems.map(
            (item) => (

              <div
                className="food-card"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <h3>
                  {item.name}
                </h3>

                <p>
                  ₹{item.price}
                </p>

                <button
                  onClick={() =>
                    addToCart(item)
                  }
                >
                  Add To Cart 🛒
                </button>

              </div>

            )
          )}

        </div>

      </div>

      {/* 🛒 Cart */}
      <div className="cart-section">

        <h2>
          🛒 Cart
        </h2>

        {cart.length === 0 ? (

          <p>
            Cart is Empty
          </p>

        ) : (

          cart.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
                className="cart-image"
              />

              <div>

                <h4>
                  {item.name}
                </h4>

                <p>
                  ₹{item.price}
                </p>

                {/* Qty */}
                <div className="qty-box">

                  <button
                    onClick={() =>
                      decreaseQty(
                        item.id
                      )
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.qty}
                  </span>

                  <button
                    onClick={() =>
                      increaseQty(
                        item.id
                      )
                    }
                  >
                    +
                  </button>

                </div>

                {/* Delete */}
                <button
                  className="remove-btn"
                  onClick={() =>
                    removeItem(
                      item.id
                    )
                  }
                >
                  Delete ❌
                </button>

              </div>

            </div>

          ))

        )}

        {/* 💰 Total */}
        <h3>
          Total: ₹{total}
        </h3>

        {/* 💳 Checkout */}
        <button
          className="checkout-btn"
          onClick={handleCheckout}
        >
          Checkout 💳
        </button>

      </div>

    </div>
  );
}

export default Dashboard;