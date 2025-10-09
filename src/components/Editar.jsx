import React, { useState } from "react";
import "./Editar.css";
import { updatePart } from "../api";

function Editar({ part, onUpdate, onCancel }) {
  const [name, setName] = useState(part.name);
  const [code, setCode] = useState(part.code);
  const [price, setPrice] = useState(part.price);
  const [stock, setStock] = useState(part.stock);
  const [brand, setBrand] = useState(part.brand);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedPart = {
      name,
      code,
      price: Number(price),
      stock: Number(stock),
      brand,
    };

    try {
      const data = await updatePart(part.id, updatedPart); // ✅ usamos el id correcto
      onUpdate(data); // ✅ actualiza la lista
    } catch (err) {
      console.error(err);
      alert("Error al actualizar el repuesto");
    }
  };

  return (
    <div className="editar-container">
      <form className="editar-form" onSubmit={handleUpdate}>
        <h3>Editar repuesto</h3>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          required
        />
        <div className="editar-buttons">
          <button type="submit">Actualizar</button>
          <button type="button" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default Editar;
