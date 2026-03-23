import { useState } from "react";

export default function FormularioAula({ agregarAula, centros }) {
  const [numeroAula, setNumeroAula] = useState("");
  const [comentarios, setComentarios] = useState("");
  const [esAulaOrdenadores, setEsAulaOrdenadores] = useState(false);
  const [centroId, setCentroId] = useState("");

  const enviarFormulario = (e) => {
    e.preventDefault();
    if (!numeroAula || !centroId) {
      alert("Por favor, introduce el número de aula y selecciona un centro.");
      return;
    }

    agregarAula({
      numeroAula: parseInt(numeroAula),
      comentarios,
      esAulaOrdenadores,
      contador: 0,
      centro: { id: parseInt(centroId) },
    });

    setNumeroAula("");
    setComentarios("");
    setEsAulaOrdenadores(false);
    setCentroId("");
  };

  return (
    <form
      onSubmit={enviarFormulario}
      style={{
        backgroundColor: "#f4f6f8",
        padding: "25px",
        borderRadius: "10px",
        border: "1px solid #dee2e6",
      }}
    >
      <h2
        style={{
          marginTop: "0",
          color: "#333",
          borderBottom: "2px solid #ccc",
          paddingBottom: "10px",
        }}
      >
        Crear Nueva Aula
      </h2>

      <div style={{ marginBottom: "15px" }}>
        <label
          style={{ display: "block", fontWeight: "bold", marginBottom: "5px" }}
        >
          Número de Aula:
        </label>
        <input
          type="number"
          value={numeroAula}
          onChange={(e) => setNumeroAula(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "8px",
            boxSizing: "border-box",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label
          style={{ display: "block", fontWeight: "bold", marginBottom: "5px" }}
        >
          Centro (Opcional 2):
        </label>
        <select
          value={centroId}
          onChange={(e) => setCentroId(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "8px",
            boxSizing: "border-box",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          <option value="">-- Selecciona un Centro --</option>
          {centros.map((centro) => (
            <option key={centro.id} value={centro.id}>
              {centro.nombre}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label
          style={{ display: "block", fontWeight: "bold", marginBottom: "5px" }}
        >
          Comentarios:
        </label>
        <input
          type="text"
          value={comentarios}
          onChange={(e) => setComentarios(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            boxSizing: "border-box",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <input
            type="checkbox"
            checked={esAulaOrdenadores}
            onChange={(e) => setEsAulaOrdenadores(e.target.checked)}
            style={{ transform: "scale(1.2)" }}
          />
          <strong>¿Es aula de ordenadores? 🖥️</strong>
        </label>
      </div>

      <button
        type="submit"
        style={{
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
          width: "100%",
        }}
      >
        Añadir Aula a la BD
      </button>
    </form>
  );
}
