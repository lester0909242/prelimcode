// src/App.js
import React from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

// ✅ Import images with clean variable names
import EarbudsImg from "./components/pictures/1.jpg";
import SmartWatchImg from "./components/pictures/2.jpeg";
import MouseImg from "./components/pictures/3.jpg";
import KeyboardImg from "./components/pictures/4.jpg";
import SpeakerImg from "./components/pictures/5.jpeg";
import PowerBankImg from "./components/pictures/6.jpeg";
import IPhoneImg from "./components/pictures/7.jpg";
import SamsungImg from "./components/pictures/8.jpg";
import XiaomiImg from "./components/pictures/9.jpg";
import AsusLaptopImg from "./components/pictures/10.png";

function App() {
  const products = [
    { id: 1, image: EarbudsImg, name: "Wireless Bluetooth Earbuds Super Bass", price: 199 },
    { id: 2, image: SmartWatchImg, name: "Smart Watch Series 7 Waterproof", price: 599 },
    { id: 3, image: MouseImg, name: "RGB Gaming Mouse LED Light", price: 129 },
    { id: 4, image: KeyboardImg, name: "Mechanical Keyboard Blue Switch", price: 499 },
    { id: 5, image: SpeakerImg, name: "Portable Bluetooth Speaker Mini", price: 299 },
    { id: 6, image: PowerBankImg, name: "Power Bank 10000mAh Fast Charging", price: 349 },
    { id: 7, image: IPhoneImg, name: "iPhone 14 Pro Max – Midnight Black", price: 68999 },
    { id: 8, image: SamsungImg, name: "Samsung Galaxy S24 Ultra – Titanium Gray", price: 78999 },
    { id: 9, image: XiaomiImg, name: "Xiaomi Redmi Note 13 – Aurora Blue", price: 15999 },
    { id: 10, image: AsusLaptopImg, name: "ASUS ROG Gaming Laptop – RTX 4070", price: 89999 },
  ];

  const handleBuy = (productName) => {
    console.log(`🛒 You clicked Buy Now for: ${productName}`);
  };

  return (
    <div className="container">
      <h1 className="heading">LESTER'S PRODUCTS</h1>
      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            onBuy={handleBuy}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
