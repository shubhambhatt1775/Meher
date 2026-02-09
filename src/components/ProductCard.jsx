import React from 'react'

const ProductCard = ({ product }) => {
  return (
    <div className="product-card" style={{ width: "100%", maxWidth: "300px" }}> {/* Inline override if needed, or rely on CSS */}
      <div
        style={{
          height: `${product.hight}`,
          width: "100%",
          borderRadius: "25px",
          backgroundColor: "#eaf2f8",
          display: "flex",
          alignItems: "end",
          justifyContent: "center",
          marginBottom: "10px",
          overflow: "hidden"
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "18px",
          }}
        />
      </div>

      <h4 style={{ margin: "6px 0", fontSize: "15px" }}>
        {product.title}
      </h4>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
        <span>⭐ {product.rating}</span>
        <span>${product.price}</span>
      </div>
    </div>
  );
};

export default ProductCard;
