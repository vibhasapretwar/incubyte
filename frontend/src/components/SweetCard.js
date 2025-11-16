import React from 'react';
import './SweetCard.css';

const SweetCard = ({ sweet, onPurchase }) => {
  const isOutOfStock = sweet.quantity === 0;

  return (
    <div className={`sweet-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div className="sweet-header">
        <h3>{sweet.name}</h3>
        <span className="category-badge">{sweet.category}</span>
      </div>
      <div className="sweet-body">
        <div className="sweet-price">${sweet.price.toFixed(2)}</div>
        <div className="sweet-quantity">
          {isOutOfStock ? (
            <span className="out-of-stock-text">Out of Stock</span>
          ) : (
            <span>In Stock: {sweet.quantity}</span>
          )}
        </div>
      </div>
      <button
        className="purchase-button"
        onClick={() => onPurchase(sweet._id)}
        disabled={isOutOfStock}
      >
        {isOutOfStock ? 'Out of Stock' : 'Purchase'}
      </button>
    </div>
  );
};

export default SweetCard;

