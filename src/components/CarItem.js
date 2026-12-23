import React from "react";

export default function CarItem({ car, onDelete, onSelectEdit }) {
  return (
    <div
      style={{
        border: "2px solid red",
        padding: "12px",
        marginBottom: "12px",
        display: "flex",
        gap: "12px",
        alignItems: "center",
      }}
    >
      <img
        src={car.imageUrl || "https://via.placeholder.com/120x80?text=No+Image"}
        alt={car.model}
        style={{ width: "120px", height: "80px", objectFit: "cover", borderRadius: "8px" }}
      />

      <div style={{ flex: 1 }}>
        <div><b>ID:</b> {car.id}</div>
        <div><b>Model:</b> {car.model}</div>
        <div><b>Vendor:</b> {car.vendor}</div>
        <div><b>Price:</b> ${car.price}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <button onClick={() => onSelectEdit(car)}>Edit</button>
        <button onClick={() => onDelete(car.id)}>Delete</button>
      </div>
    </div>
  );
}