import { useEffect, useState } from "react";
import "./Wishlist.css";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {

    const data = JSON.parse(
      localStorage.getItem("wishlist")
    ) || [];

    setWishlist(data);

  }, []);

  // REMOVE ITEM
  const removeItem = (id) => {

    const updated = wishlist.filter(
      (item) => item.id !== id
    );

    setWishlist(updated);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updated)
    );
  };

  return (

    <div className="wishlist-page">

      <h1>❤️ Wishlist</h1>

      <div className="wishlist-container">

        {wishlist.length === 0 ? (

          <h2>No Wishlist Items</h2>

        ) : (

          wishlist.map((item) => (

            <div
              className="wishlist-card"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <h2>{item.name}</h2>

              <p>₹ {item.price}</p>

              <button
                onClick={() =>
                  removeItem(item.id)
                }
              >
                Remove ❌
              </button>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Wishlist;