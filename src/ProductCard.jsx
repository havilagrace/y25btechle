
import "./ProductCard.css";

function ProductCard(props) {
  return (
    <div className="product-card">

      <h2>{props.name}</h2>

      <h3>Price: ₹{props.price}</h3>

      <p>Category: {props.category}</p>

      <button onClick={props.onAdd}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
