
import { useState } from "react";
import ProductCard from "./ProductCard";

function App() {

  // Store four product records in an array
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      category: "Electronics"
    },
    {
      id: 2,
      name: "Mouse",
      price: 599,
      category: "Accessories"
    },
    {
      id: 3,
      name: "Keyboard",
      price: 1299,
      category: "Accessories"
    },
    {
      id: 4,
      name: "Mobile Phone",
      price: 25000,
      category: "Electronics"
    }
  ];

  // Create cart state
  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => [
      ...previousCart,
      product
    ]);
  };

  return (
    <div className="App">

      <h1>Product Catalog</h1>

      <h2>Cart Items: {cart.length}</h2>

      {/* Display products using map() */}

      <div className="products">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            onAdd={() => addToCart(product)}
          />
        ))}

      </div>

      {/* Display cart products */}

      <h2>My Shopping Cart</h2>

      {cart.map((item, index) => (
        <p key={index}>
          {item.name} - ₹{item.price}
        </p>
      ))}

    </div>
  );
}

export default App;
