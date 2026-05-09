import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return(
<div>
<h1>🍗 Non Veg Ordering System 🍖</h1>
 <button onClick={() => navigate("/login")}>Login</button>
      <button onClick={() => navigate("/register")}>Register</button>

      
</div>
  );
}
  
export default Home;