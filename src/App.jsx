import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/home";
import Products from "./pages/products";
import Cart from "./pages/cart";
import Login from "./pages/login";

function App() {
  const [cartCount, setCartCount] = useState(0);
 return (
  <BrowserRouter>
    <Navbar cartCount={cartCount} />

    <Routes>
      <Route
        path="/"
        element={
          <Home
            cartCount={cartCount}
            setCartCount={setCartCount}
          />
        }
      />

     <Route
  path="/products"
  element={
    <Products
      cartCount={cartCount}
      setCartCount={setCartCount}
    />
  }
/>
<Route path="/cart" element={<Cart />} />
<Route path="/login" element={<Login />} />
    </Routes>

    <Footer />
  </BrowserRouter>
);
}

export default App;
