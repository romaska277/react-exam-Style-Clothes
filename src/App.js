import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { OrdersProvider } from "./context/OrdersContext";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Register from "./pages/Register";
import History from "./pages/History";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <OrdersProvider>
          <BrowserRouter>
            <div className="app-container">
              <Header />
              <div className="main-content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/history" element={<History />} />
                </Routes>
              </div>
              <Footer/>
            </div>
          </BrowserRouter>
        </OrdersProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;