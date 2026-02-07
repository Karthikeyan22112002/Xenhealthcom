import React from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="product-badge">{product.discount}% OFF</div>
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-company">{product.company}</p>
        <div className="product-pricing">
          <span className="original-price">₹{product.originalPrice}</span>
          <span className="price">₹{product.price}</span>
        </div>
        <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
          ADD TO CART
        </button>
      </div>
    </div>
  );
};

export default ProductCard;