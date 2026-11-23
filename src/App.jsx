import { useState } from "react";
import ProductCard from "./ProductCard";

function App() {
  const products = [
    { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
    { id: 2, name: "Shoes", price: 2000, category: "Fashion" },
    { id: 3, name: "Book", price: 500, category: "Education" },
    { id: 4, name: "Mobile", price: 15000, category: "Electronics" }
  ];

  // Store cart items
  const [cart, setCart] = useState([]);

  // Add product to cart
  function addToCart(product) {
    setCart((previousCart) => [...previousCart, product]);
  }

  return (
    <div>
      <h1>Our Products</h1>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}

      <h2>Shopping Cart ({cart.length} items)</h2>

      {cart.map((item, index) => (
        <p key={index}>
          {item.name} - ₹{item.price}
        </p>
      ))}
    </div>
  );
}

export default App;