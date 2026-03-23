export default function Aula({ aula, borrarAula, incrementarContador }) {
  const nombreCentro = aula.centro ? aula.centro.nombre : "Sin centro asignado";

  return (
    <li
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        margin: "10px 0",
        borderRadius: "8px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#fdfdfd",
      }}
    >
      <div>
        <h3 style={{ margin: "0 0 8px 0", color: "#0056b3" }}>
          Aula {aula.numeroAula} {aula.esAulaOrdenadores && "🖥️"}
        </h3>
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          <strong>Centro:</strong> {nombreCentro}
        </p>
        <p style={{ margin: "4px 0", fontSize: "14px" }}>
          📝 {aula.comentarios}
        </p>
        <p
          style={{
            margin: "4px 0",
            fontSize: "14px",
            color: "#28a745",
            fontWeight: "bold",
          }}
        >
          Usos: {aula.contador || 0}
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <button
          onClick={() => incrementarContador(aula.id)}
          style={{
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          +1 Uso
        </button>
        <button
          onClick={() => borrarAula(aula.id)}
          style={{
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Borrar Aula
        </button>
      </div>
    </li>
  );
}
