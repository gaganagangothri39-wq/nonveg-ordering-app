import "./Wishlist.css";

function Wishlist() {

  const wishlist = JSON.parse(

    localStorage.getItem("wishlist")

  ) || [];

  return (

    <div className="wishlist-page">

      <h1>
        ❤️ Wishlist
      </h1>

      <div className="wishlist-grid">

        {wishlist.map((item, index) => (

          <div
            className="wishlist-card"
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

          </div>

        ))}

      </div>

    </div>
  );
}

export default Wishlist;