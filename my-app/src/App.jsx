import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";


import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import Payment from "./pages/Payment";
import Recipes from "./pages/Recipes";
import Restaurant from "./pages/Restaurant";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login/Register */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Layout */}
        <Route path="/home" element={<Layout />}>
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="payment" element={<Payment/>}/>
           <Route path="recipes" element={<Recipes/>}/>
          <Route path="restaurant" element={<Restaurant/>}/>
          <Route path="/home/restaurant" element={<Restaurant />}
/>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;