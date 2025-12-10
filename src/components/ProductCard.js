import React, { useState } from "react";

const ProductCard = ({ id, name, price, image, description, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState(""); 
  const sizes = ["S", "M", "L", "XL"];

  return (
    <div className="product-card">
      <img src={image} alt={name}/>
      <h3>{name}</h3>

      <div className="size-selector">
        <p>Размер:</p>
        <div className="size-buttons">
          {sizes.map((s) => (
            <button
              key={s}
              className={selectedSize === s ? "size-btn active" : "size-btn"}
              onClick={() => setSelectedSize(s)}>{s}</button>
          ))}
        </div>
      </div>

      <p className="product-description">{description}</p>
      <p>Цена: ${price}</p>

      <button
        onClick={() =>
          onAddToCart({
            id,
            name,
            price,
            image,
            description,
            size: selectedSize,
          })
        }
        disabled={!selectedSize}>
        Добавить в корзину
      </button>
    </div>
  );
};

export default ProductCard;