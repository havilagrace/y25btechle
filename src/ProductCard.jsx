function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <h2>{product.name}</h2>
      <h3>Price: ₹{product.price}</h3>
      <p>Category: {product.category}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;