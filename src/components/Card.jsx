import React from "react";
import "./Card.css";
import { deletePart } from "../api";

function Card({ part, onEdit, onDelete }) {
  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro quieres eliminar este repuesto?")) {
      try {
        await deletePart(id);
        onDelete(id); // actualiza la lista en el padre
      } catch (err) {
        console.error(err);
        alert("Error al eliminar el repuesto");
      }
    }
  };

  return (
    <div className="card">
      <h4>{part.name}</h4>
      <p><b>Código:</b> {part.code}</p>
      <p><b>Precio:</b> ${part.price}</p>
      <p><b>Stock:</b> {part.stock}</p>
      <p><b>Marca:</b> {part.brand}</p>

      <div className="card-buttons">
        <button onClick={() => onEdit(part)}>Editar</button>
        <button onClick={() => handleDelete(part.id)}>Eliminar</button>
      </div>
    </div>
  );
}

export default Card;
