import React from "react";

const ProductCard = ({ robot }) => {
  return (
    <div className="product-card">
      {/* Top - Emoji/Image area */}
      <div className="product-card-image">
        <span className="product-emoji">{robot.emoji}</span>
        <span className="product-id">
          id: SD-{robot.id.toString().padStart(8, "0")}
        </span>
      </div>

      {/* Bottom - Info area */}
      <div className="product-card-body">
        <h3 className="product-name">{robot.name}</h3>
        {robot.variant && (
          <span className="product-variant">{robot.variant}</span>
        )}
        <p className="product-desc">{robot.desc}</p>

        <div className="product-card-footer">
          <div className="product-pricing">
            <span className="product-price">{robot.price}</span>
            <span
              className={`product-category cat-${robot.category.toLowerCase()}`}
            >
              {robot.category}
            </span>
          </div>
          <button className="product-order-btn">
            <span className="material-symbols-rounded">shopping_cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
