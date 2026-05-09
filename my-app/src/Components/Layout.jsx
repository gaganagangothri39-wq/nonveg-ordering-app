import {
  Outlet,
  useNavigate
} from "react-router-dom";

import "./Layout.css";

function Layout() {

  const navigate = useNavigate();

  return (

    <div className="layout">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>🍗 NonVeg App</h2>

        <p
          onClick={() =>
            navigate("/dashboard")
          }
        >
          📊 Dashboard
        </p>

        <p
          onClick={() =>
            navigate("/restaurant")
          }
        >
          🍗 Restaurants
        </p>

        <p
          onClick={() =>
            navigate("/orders")
          }
        >
          📦 Orders
        </p>

      </div>

      {/* Page */}
      <div className="content">

        <Outlet />

      </div>

    </div>
  );
}

export default Layout;