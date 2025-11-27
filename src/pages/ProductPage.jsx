import React from 'react';
import { useParams } from 'react-router-dom';
import { useProductContext } from '../context/ProductContext';

export default function ProductPage() {
  const { id } = useParams();
  const { products } = useProductContext();
  const p = products.find(x => x.id === id);

  if (!p) {
    return (
      <div style={{ padding: 20, color: "#f6f7fb" }}>
        Product not found.
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "2rem auto",
        padding: "2rem",
        background: "rgba(30,55,100,0.45)",
        backdropFilter: "blur(12px)",
        borderRadius: "20px",
        border: "1px solid #c0c4cc",
        color: "#f6f7fb",
        boxShadow: "0 15px 35px rgba(0,0,0,0.4)"
      }}
    >
      <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
        
        {/* PRODUCT IMAGE */}
        <img
          src={p.imgURL}
          alt={p.title}
          style={{
            width: "300px",
            height: "260px",
            objectFit: "cover",
            borderRadius: "14px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.35)"
          }}
        />

        {/* PRODUCT DETAILS */}
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: "2rem", fontWeight: "900" }}>
            {p.title}
          </h2>

          <p><strong>Category:</strong> {p.category}</p>

          <p style={{ marginTop: "1rem", lineHeight: "1.6" }}>
            <strong>Description:</strong><br />
            {p.description}
          </p>

          <p
            style={{
              fontSize: "1.4rem",
              marginTop: "1rem",
              fontWeight: "900",
              color: "#f6f7fb"
            }}
          >
            ₱ {Number(p.price).toLocaleString()}
          </p>

          <p><strong>Stock:</strong> {p.quantity}</p>
        </div>
      </div>
    </div>
  );
}
