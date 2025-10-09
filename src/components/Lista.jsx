import React from "react";
import "./Lista.css";

function Lista({ parts, onEdit, onDelete }) {
  return (
    <div className="lista-container">
      <h2>Lista de repuestos</h2>
      <ul>
        {parts.map(part => (
          <li key={part.id}>
            <span>{part.name} - {part.code} - S/.{part.price} - Stock: {part.stock} - Marca: {part.brand}</span>
            <button className="edit-btn" onClick={() => onEdit(part)}>Editar</button>
            <button className="delete-btn" onClick={() => onDelete(part.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Lista;


//mostramos los repuestos (GET)
// lista de repuestos