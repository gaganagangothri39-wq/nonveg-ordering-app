import { Outlet, useNavigate} from "react-router-dom";

function Layout() {

  const navigate =
    useNavigate();

  return (

    <div
      style={{
        display: "flex"
      }}
    >

      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#111",
          color: "white",
          minHeight: "100vh",
          padding: "20px"
        }}
      >

        <h2>
          🍗 NonVeg App
        </h2>

        <p
          style={{
            cursor: "pointer"
          }}
          onClick={() =>
            navigate(
              "/home/dashboard"
            )
          }
        >
          🍗 Dashboard
        </p>

        <p
          style={{
            cursor: "pointer"
          }}
          onClick={() =>
            navigate(
              "/home/orders"
            )
          }
        >
          📦 Orders
        </p>
        <p
  onClick={() =>
    navigate("/home/wishlist")
  }
>
  ❤️ Wishlist
</p>

<p
  onClick={() =>
   navigate("/home/ratings")
  }
>
  ⭐ Ratings
</p>

      </div>

      {/* Page Content */}
      <div
        style={{
          flex: 1
        }}
      >

        <Outlet />

      </div>

    </div>
  );
}

export default Layout;