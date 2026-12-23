import React, { useRef, useState } from "react";
import CarItem from "./CarItem";

const emptyForm = {
  model: "",
  vendor: "",
  price: "",
  imageUrl: "",
};

export default function CarMenu() {
  const [cars, setCars] = useState([
    {
      id: 1,
      model: "M5 CS",
      vendor: "BMW",
      price: 145000,
      imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600",
    },
    {
      id: 2,
      model: "Civic",
      vendor: "Honda",
      price: 28000,
      imageUrl: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600",
    },
  ]);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [sortType, setSortType] = useState("none");

  const nextId = useRef(3);
  const modelInput = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdd = () => {
    if (!form.model.trim() || !form.vendor.trim()) return;

    const newCar = {
      id: nextId.current,
      model: form.model.trim(),
      vendor: form.vendor.trim(),
      price: Number(form.price) || 0,
      imageUrl: form.imageUrl.trim(),
    };

    setCars((prev) => [...prev, newCar]);
    nextId.current += 1;
    setForm(emptyForm);
    modelInput.current?.focus();
  };

  const handleSelectEdit = (car) => {
    setEditingId(car.id);
    setForm({
      model: car.model,
      vendor: car.vendor,
      price: String(car.price),
      imageUrl: car.imageUrl,
    });
    modelInput.current?.focus();
  };

  const handleUpdate = () => {
    if (editingId === null) return;

    setCars((prev) =>
      prev.map((c) =>
        c.id === editingId
          ? {
              ...c,
              model: form.model.trim(),
              vendor: form.vendor.trim(),
              price: Number(form.price) || 0,
              imageUrl: form.imageUrl.trim(),
            }
          : c
      )
    );

    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = (id) => {
    setCars((prev) => prev.filter((c) => c.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }
  };

  const displayedCars = [...cars].sort((a, b) => {
    if (sortType === "az") {
      return a.model.localeCompare(b.model);
    }
    if (sortType === "desc") {
      return b.price - a.price;
    }
    if (sortType === "asc") {
      return a.price - b.price;
    }
    return 0;
  });

  return (
    <div style={{ display: "flex", gap: "24px", padding: "20px", border: "3px solid black" }}>
      <div style={{ flex: 1, borderRight: "3px solid deepskyblue", paddingRight: "20px" }}>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
          <button onClick={() => setSortType("desc")}>Price: High → Low</button>
          <button onClick={() => setSortType("asc")}>Price: Low → High</button>
          <button onClick={() => setSortType("az")}>A - Z</button>
          <button onClick={() => setSortType("none")}>Reset</button>
        </div>

        {displayedCars.map((car) => (
          <CarItem
            key={car.id}
            car={car}
            onDelete={handleDelete}
            onSelectEdit={handleSelectEdit}
          />
        ))}
      </div>

      <div style={{ width: "320px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <label style={{ display: "flex", flexDirection: "column", color: "red" }}>
          model
          <input
            ref={modelInput}
            name="model"
            value={form.model}
            onChange={handleChange}
            style={{ border: "2px solid deepskyblue", padding: "6px" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", color: "red" }}>
          vendor
          <input
            name="vendor"
            value={form.vendor}
            onChange={handleChange}
            style={{ border: "2px solid deepskyblue", padding: "6px" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", color: "red" }}>
          price
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            style={{ border: "2px solid deepskyblue", padding: "6px" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", color: "red" }}>
          imageUrl
          <input
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            style={{ border: "2px solid deepskyblue", padding: "6px" }}
          />
        </label>

        <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
          <button
            onClick={handleAdd}
            disabled={editingId !== null}
            style={{ border: "2px solid red", color: "red", padding: "10px 18px" }}
          >
            ADD
          </button>

          <button
            onClick={handleUpdate}
            disabled={editingId === null}
            style={{ border: "2px solid red", color: "red", padding: "10px 18px" }}
          >
            UPDATE
          </button>
        </div>
      </div>
    </div>
  );
}