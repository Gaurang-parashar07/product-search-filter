export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <h3 className="product-name">{product.name}</h3>
      <div className="product-details">
        <span className="product-category">{product.category}</span>
        <span className="product-price">₹{product.price}</span>
      </div>
    </div>
  );
}
