import { useState } from "react";
import "./Dashboard.css";

function Dashboard() {

const foods = [
  {
    id: 1,
    name: "Chicken Fry",
    price: 180,
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500",
  },

  {
    id: 2,
    name: "Mutton Biryani",
    price: 250,
    image: "https://images.unsplash.com/photo-1701579231349-d7459c40919d?w=500",
  },

  {
    id: 3,
    name: "Fish Fry",
    price: 220,
    image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=500",
  },

  {
    id: 4,
    name: "Chicken Wings",
    price: 190,
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500",
  },

  {
    id: 5,
    name: "Prawns Fry",
    price: 300,
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500",
  },

  {
    id: 6,
    name: "Grill Chicken",
    price: 350,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500",
  },

  {
    id: 7,
    name: "Chicken Kabab",
    price: 170,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500",
  },

  {
    id: 8,
    name: "Egg Fried Rice",
    price: 150,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500",
  },
{
  id: 9,
  name: "Sea Food Combo",
  price: 450,
  image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
},
  

  {
    id: 10,
    name: "Tandoori Chicken",
    price: 320,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500",
  },
];
  

  // CART STATE
  const [cart, setCart] = useState([]);

  // ADD TO CART
  const addToCart = (item) => {

    const exist = cart.find((x) => x.id === item.id);

    if (exist) {

      const updatedCart = cart.map((x) =>
        x.id === item.id
          ? { ...x, qty: x.qty + 1 }
          : x
      );

      setCart(updatedCart);

      localStorage.setItem(
        "cart",
        JSON.stringify(updatedCart)
      );

    } else {

      const newCart = [...cart, { ...item, qty: 1 }];

      setCart(newCart);

      localStorage.setItem(
        "cart",
        JSON.stringify(newCart)
      );
    }

    // SUCCESS ALERT
    alert(item.name + " Added To Cart 🛒");
  };

  // TOTAL PRICE
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const addToWishlist = (item) => {

  const oldWishlist = JSON.parse(
    localStorage.getItem("wishlist")
  ) || [];

  const exist = oldWishlist.find(
    (x) => x.id === item.id
  );

  if (exist) {

    alert("Already In Wishlist ❤️");

    return;
  }

  const updatedWishlist = [
    ...oldWishlist,
    item,
  ];

  localStorage.setItem(
    "wishlist",
    JSON.stringify(updatedWishlist)
  );

  alert(item.name + " Added To Wishlist ❤️");
};

  return (

    <div className="dashboard">

      {/* FOOD SECTION */}
      <div className="food-container">

        {foods.map((item) => (

          <div className="food-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h2>{item.name}</h2>

            <p>₹ {item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add To Cart 🛒
            </button>

          </div>

        ))}

      </div>

      {/* CART SECTION */}
      <div className="cart-section">

        <h2>🛒 Cart</h2>

        {cart.length === 0 ? (
          <p>No Items Added</p>
        ) : (

          cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <h4>{item.name}</h4>

              <p>
                ₹ {item.price} × {item.qty}
              </p>

            </div>

          ))

        )}

        <hr />

        <h3>Total: ₹ {total}</h3>

      </div>

    </div>
  );
}

export default Dashboard;