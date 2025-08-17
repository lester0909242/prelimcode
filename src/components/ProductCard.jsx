// src/components/ProductCard.jsx
import React from "react";
import "../App.css";

function ProductCard({ image, name, price, description, onBuy }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p className="price">₱{price}</p>
      <button onClick={() => onBuy(name)}>Buy Now</button>
    </div>
  );
}

export default ProductCard;
