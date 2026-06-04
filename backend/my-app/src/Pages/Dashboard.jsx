import { useState } from "react"
import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

function Dashboard() {
  const isAdmin =
localStorage.getItem("admin");


  const navigate = useNavigate();
  // ❤️ Wishlist
const [wishlist, setWishlist] =
  useState([]);

  // ⭐ Ratings
const [ratings, setRatings] =
  useState({});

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

  // 🔍 Filter
  const filteredItems =
    items.filter((item) =>

      item.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // ➕ Add Cart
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
const handleCheckout = () => {

  if (cart.length === 0) {

    alert("Cart is Empty ❌");

    return;
  }

  // Save cart
  localStorage.setItem(
    "orders",
    JSON.stringify(cart)
  );

  navigate("/payment");
};
  

    navigate(
      "/home/payment"
    );
  };
 const addToWishlist = (item) => {

  const oldWishlist = JSON.parse(

    localStorage.getItem("wishlist")

  ) || [];

  const exist = oldWishlist.find(

    (i) => i.id === item.id
  );

  if (exist) {

    alert(
      "Already in Wishlist ❤️"
    );

  } else {

    const updated = [

      ...oldWishlist,

      item

    ];

    localStorage.setItem(

      "wishlist",

      JSON.stringify(updated)
    );

    alert(
      "Added To Wishlist ❤️"
    );
  };
handleRating(
  item,
  star
)

  const updated = {

    ...ratings,

    [item.id]: value
  };

  setRatings(updated);

  const oldRatings = JSON.parse(

    localStorage.getItem("ratings")

  ) || [];

  const filtered = oldRatings.filter(

    (i) => i.id !== item.id
  );

  localStorage.setItem(

    "ratings",

    JSON.stringify([

      ...filtered,

      {
        ...item,
        rating: value
      }

    ])
  );
};

  return (

   <div className="dashboard">

  {/* SIDEBAR */}
  <div className="sidebar">

    <div className="logo">
      🍗 NonVeg App
    </div>

    <div className="menu">
      🏠 Dashboard
    </div>

    <div className="menu">
      📦 Orders
    </div>

  </div>

  {/* CONTENT */}
  <div className="content">

    <div className="title">
      🍗 NonVeg Foods
    </div>

    <input
      className="search"
      placeholder="Search Food..."
    />

    <div
      style={{
        display: "flex",
        gap: "25px"
      }}
    >

      {/* FOODS */}
      <div className="food-grid">

        {items.map((item) => (
<div
  className="food-card"
  key={item.id}
>

  {/* IMAGE */}
  <img
    src={item.image}
    alt={item.name}
  />

  {/* PRICE */}
  <div className="price">
    ₹{item.price}
  </div>

  {/* FOOD NAME */}
  <h3 className="food-name">
    {item.name}
  </h3>

  {/* ⭐ RATING */}
  <div className="rating-box">

    {[1,2,3,4,5].map((star) => (

      <span

        key={star}

        onClick={() =>
          handleRating(
            item.id,
            star
          )
        }

        className={
          ratings[item.id] >= star
            ? "star active"
            : "star"
        }

      >
        ⭐
      </span>

    ))}

  </div>

  {/* BUTTONS */}
  <div className="btn-box">

    {/* CART */}
    <button
      className="add-btn"
      onClick={() =>
        addToCart(item)
      }
    >
      Add To Cart 🛒
    </button>

    {/* WISHLIST */}
    <button
      className="wish-btn"
      onClick={() =>
        addToWishlist(item)
      }
    >
      ❤️ Wishlist
    </button>

  </div>

</div>
        ))}
        </div>

      {/* CART */}
      <div className="cart-section">

        <div className="cart-title">
          🛒 My Cart
        </div>

        {cart.map((item) => (

          <div
            className="cart-item"
            key={item.id}
          >

            <img
              src={item.image}
              alt=""
            />

            <div className="cart-info">

              <h4>
                {item.name}
              </h4>

              <p>
                ₹{item.price}
              </p>

            </div>

          </div>

        ))}

        <div className="total">

          Total ₹{total}

        </div>
        <button
  onClick={() =>
    addToCart(item)
  }
>
  
</button>
<button
  className="checkout-btn"
  onClick={handleCheckout}
>
  Checkout 💳
</button>
        

      </div>

    </div>

  </div>

</div>
  );
}

export default Dashboard;