const BASE_URL = "http://localhost:8080/api";

export async function getAulas() {
  const res = await fetch(`${BASE_URL}/aulas`);
  if (!res.ok) throw new Error("Error al obtener las aulas");
  return res.json();
}

export async function getCentros() {
  const res = await fetch(`${BASE_URL}/centros`);
  if (!res.ok) throw new Error("Error al obtener los centros");
  return res.json();
}

export async function crearAula(aulaNueva) {
  const res = await fetch(`${BASE_URL}/aula`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(aulaNueva),
  });
  if (!res.ok) throw new Error("Error al crear el aula");
  return res.json();
}

export async function eliminarAula(id) {
  const res = await fetch(`${BASE_URL}/aula/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error al eliminar el aula");
}

export async function incrementarContadorAula(id) {
  const res = await fetch(`${BASE_URL}/aula/${id}/contador`, {
    method: "PATCH",
  });
  if (!res.ok) throw new Error("Error al incrementar el contador");
}
