import React, { useEffect, useState } from "react";
import { getParts } from "./api";
import Card from "./components/Card";
import Crear from "./components/Crear";
import Editar from "./components/Editar";
import "./App.css";

function App() {
  const [parts, setParts] = useState([]);
  const [editingPart, setEditingPart] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Obtener los repuestos desde MockAPI
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getParts();
        setParts(data);
      } catch (err) {
        console.error("Error al obtener los repuestos:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 🔹 Agregar un nuevo repuesto
  const handleAdd = (newPart) => {
    setParts([...parts, newPart]);
  };

  // 🔹 Actualizar un repuesto
  const handleUpdate = (updatedPart) => {
    setParts(parts.map((p) => (p.id === updatedPart.id ? updatedPart : p)));
    setEditingPart(null);
  };

  // 🔹 Eliminar un repuesto
  const handleDelete = (id) => {
    setParts(parts.filter((p) => p.id !== id));
  };

  if (loading) return <p>Cargando repuestos...</p>;

    return (
      <div className="app-container">
        <div className="content-wrapper">
          <h1>Gestión de Repuestos</h1>

          {editingPart ? (
            <Editar part={editingPart} onUpdate={handleUpdate} />
          ) : (
            <Crear onAdd={handleAdd} />
          )}

          <div className="cards-container">
            {parts.length > 0 ? (
              parts.map((part) => (
                <Card
                  key={part.id}
                  part={part}
                  onEdit={setEditingPart}
                  onDelete={handleDelete}
                />
              ))
            ) : (
              <p>No hay repuestos registrados.</p>
            )}
          </div>
        </div>
      </div>
  );
}

export default App;
