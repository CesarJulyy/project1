import React, { useState } from "react";
import "./Crear.css";
import { createPart } from "../api";

function Crear({ onAdd }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [brand, setBrand] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newPart = { name, code, price, stock, brand };
    const createdPart = await createPart(newPart);
    onAdd(createdPart);
    setName("");
    setCode("");
    setPrice("");
    setStock("");
    setBrand("");
  };

  return (
    <div className="crear-container">
      <form className="crear-form" onSubmit={handleSubmit}>
        <h2>Agregar Repuesto</h2>
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Código"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Precio"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Marca"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          required
        />
        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}

export default Crear;
