// src/components/ProductCard.jsx
function ProductCard({ image, name, price, description }) {
  const handleBuyClick = () => {
    console.log(`"Buy Now" clicked for: ${name}`);
  };

  return (
    <div className="product-card">
      <img src={image} alt={`Image of ${name}`} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{price}</p>
        <p className="product-description">{description}</p>
        <button className="buy-button" onClick={handleBuyClick}>
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
