// src/api.js
const BASE_URL = "https://68db1c0023ebc87faa320523.mockapi.io/parts";

export const getParts = async () => {
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Error al obtener los datos");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const createPart = async (part) => {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(part),
    });
    if (!res.ok) throw new Error("Error al crear el repuesto");
    return await res.json();
  } catch (error) {
    console.error(error);
  }
};

export const updatePart = async (id, updatedPart) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedPart),
    });
    if (!res.ok) throw new Error("Error al actualizar el repuesto");
    return await res.json();
  } catch (error) {
    console.error(error);
  }
};

export const deletePart = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Error al eliminar el repuesto");
    return await res.json();
  } catch (error) {
    console.error(error);
  }
};
