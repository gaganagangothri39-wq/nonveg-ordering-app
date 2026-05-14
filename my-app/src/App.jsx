import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";

import Payment from "./pages/Payment";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import Ratings from "./pages/Ratings";
import Recipes from "./pages/Recipes";
import Restaurant from "./pages/Restaurant";
import OrderHistory from "./pages/OrderHistory";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login/Register */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Layout */}
        <Route path="/home" element={<Layout />} >
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
         <Route path="wishlist"element={<Wishlist />} />
          <Route path="orders" element={<Orders />} />
           <Route path="ratings"element={<Ratings />} />
          <Route path="payment" element={<Payment/>} />
           <Route path="recipes" element={<Recipes/>} />
          <Route path="restaurant" element={<Restaurant/>} />
          <Route path="orders" element={<OrderHistory />} />
          
  
          
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;