import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="overlay">
        <h1>🍗 NonVeg Ordering App</h1>

        <p>Delicious Food Delivered Fast</p>

        <div className="button-group">
          <button onClick={() => navigate("/login")}>
            User Login
          </button>

          <button onClick={() => navigate("/admin")}>
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;