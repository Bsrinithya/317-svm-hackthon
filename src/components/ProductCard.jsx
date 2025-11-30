import React from "react";
import "./ProductCard.css";

function ProductCard({ product, addToCart, onOpenDetails }) {
  return (
    <div className="product-card">
      
      {/* ⭐ CLICK IMAGE TO OPEN DETAILS PAGE */}
      <img
        src={product.img}
        alt={product.name}
        onClick={onOpenDetails}
        style={{ cursor: "pointer" }}
      />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
