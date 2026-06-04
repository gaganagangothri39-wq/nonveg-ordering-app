import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (

    <div className="sidebar">

      <h1>🍗 NonVeg App</h1>

      <button onClick={() => navigate("/dashboard")}>
        🏠 Dashboard
      </button>

      <button onClick={() => navigate("/orders")}>
        📦 Orders
      </button>

      <button onClick={() => navigate("/wishlist")}>
        ❤️ Wishlist
      </button>

      <button onClick={() => navigate("/payment")}>
        💳 Payment
      </button>

      <button onClick={logout}>
        🚪 Logout
      </button>

    </div>
  );
}

export default Sidebar;