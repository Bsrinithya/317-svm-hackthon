import React, { useState } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Feedback from "./components/Feedback";
import Address from "./components/Address";
import CameraCapture from "./components/CameraCapture";

import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("signup");
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  // ⭐ NEW: Store selected product
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    { id: 1, name: "Maheshwari Silk Saree", price: 1200, img: "cotton.png", rating: 4.5, type: "Silk Saree" },
    { id: 2, name: "Banarasi Cotton Saree", price: 950, img: "Ikat dress.png", rating: 4.2, type: "Cotton Saree" },
    { id: 3, name: "Unique handloom stiched shirt", price: 2200, img: "Shirt.png", rating: 4.7, type: "Handloom Shirt" },
    { id: 4, name: "Handwoven Dhoti", price: 850, img: "Threads.png", rating: 4.1, type: "Dhoti" },
    { id: 5, name: "Ikat Dress Material", price: 1500, img: "Threads.png", rating: 4.3, type: "Dress Material" },
    { id: 6, name: "Kalamkari Cotton Fabric", price: 700, img: "Ikat dress.png", rating: 4.0, type: "Cotton Fabric" },
  ];

  const handleSignup = (email, password) => {
    if (users.find((u) => u.email === email)) return false;
    setUsers([...users, { email, password }]);
    setPage("login");
    return true;
  };

  const handleLogin = (email, password) => {
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      setPage("dashboard");
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPage("login");
  };

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (id) => setCart(cart.filter((p) => p.id !== id));

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (!currentUser) {
    return (
      <>
        {page === "signup" ? (
          <div className="card" style={{ maxWidth: "500px", padding: "40px 30px", margin: "50px auto" }}>
            <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>Signup</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const email = e.target.email.value;
                const password = e.target.password.value;
                const success = handleSignup(email, password);
                if (!success) alert("Email already registered!");
              }}
            >
              <input type="email" name="email" placeholder="Enter your email" required />
              <input type="password" name="password" placeholder="Enter your password" required />
              <button type="submit">Signup</button>
            </form>
            <p onClick={() => setPage("login")}>Already have an account? Login</p>
          </div>
        ) : (
          <div className="card" style={{ maxWidth: "500px", padding: "40px 30px", margin: "50px auto" }}>
            <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>Login</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const email = e.target.email.value;
                const password = e.target.password.value;
                const success = handleLogin(email, password);
                if (!success) alert("Invalid email or password!");
              }}
            >
              <input type="email" name="email" placeholder="Enter your email" required />
              <input type="password" name="password" placeholder="Enter your password" required />
              <button type="submit">Login</button>
            </form>
            <p onClick={() => setPage("signup")}>Don't have an account? Signup</p>
          </div>
        )}
      </>
    );
  }

  return (
    <div>
      <Header
        currentUser={currentUser}
        setPage={setPage}
        handleLogout={handleLogout}
        cartCount={cart.length}
        search={search}
        setSearch={setSearch}
      />

      {/* ⭐ DASHBOARD PAGE */}
      {page === "dashboard" && (
        <>
          <Dashboard currentUser={currentUser} />
          <div className="product-grid">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                addToCart={addToCart}
                onOpenDetails={() => {
                  setSelectedProduct(p);
                  setPage("details");
                }}
              />
            ))}
          </div>
          <Cart cart={cart} removeFromCart={removeFromCart} />
        </>
      )}

      {/* ⭐ NEW PRODUCT DETAILS PAGE */}
      {page === "details" && selectedProduct && (
        <div className="details-page" style={{ padding: "30px", textAlign: "center" }}>
          <img
            src={selectedProduct.img}
            alt={selectedProduct.name}
            style={{ width: "300px", borderRadius: "10px" }}
          />
          <h1>{selectedProduct.name}</h1>
          <p><b>Type:</b> {selectedProduct.type}</p>
          <p><b>Rating:</b> ⭐ {selectedProduct.rating}</p>
          <p><b>Price:</b> ₹{selectedProduct.price}</p>

          <button
            style={{ marginTop: "10px" }}
            onClick={() => addToCart(selectedProduct)}
          >
            Add to Cart
          </button>

          <br /><br />

          <button onClick={() => setPage("dashboard")}>
            ← Back to Products
          </button>
        </div>
      )}

      {page === "feedback" && <Feedback />}
      {page === "address" && <Address />}
      {page === "camera" && <CameraCapture />}
    </div>
  );
}

export default App;
