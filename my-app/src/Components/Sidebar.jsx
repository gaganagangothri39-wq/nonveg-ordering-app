import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="sidebar">

      <h2>🍗 NonVeg App</h2>

      <p onClick={() => navigate("/app/dashboard")}>
        🍴 Restaurants
      </p>

      <p onClick={() => navigate("/app/orders")}>
        📦 Orders
      </p>

      <p onClick={() => navigate("/app/payment")}>
        💳 Payment
      </p>

      <p onClick={handleLogout}>
        🚪 Logout
      </p>

    </div>
  );
}

export default Sidebar;