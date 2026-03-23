import { useState, useEffect } from "react";
import FormularioAula from "./components/FormularioAula";
import ListadoAulas from "./components/ListadoAulas";
import {
  getAulas,
  getCentros,
  crearAula,
  eliminarAula,
  incrementarContadorAula,
} from "./services/aulasService";

function App() {
  const [aulas, setAulas] = useState([]);
  const [centros, setCentros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [soloOrdenadores, setSoloOrdenadores] = useState(false);
  const [orden, setOrden] = useState(null);

  useEffect(() => {
    Promise.all([getAulas(), getCentros()])
      .then(([datosAulas, datosCentros]) => {
        setAulas(datosAulas);
        setCentros(datosCentros);
      })
      .catch((err) => {
        console.error(err);
        setError(
          "Error al conectar con la API. Revisa que Spring Boot esté encendido.",
        );
      })
      .finally(() => setLoading(false));
  }, []);

  async function borrarAula(id) {
    try {
      await eliminarAula(id);
      setAulas(aulas.filter((a) => a.id !== id));
    } catch (err) {
      console.error(err);
      alert("No se pudo borrar el aula");
    }
  }

  async function incrementarContador(id) {
    try {
      await incrementarContadorAula(id);
      setAulas(
        aulas.map((a) =>
          a.id === id ? { ...a, contador: (a.contador || 0) + 1 } : a,
        ),
      );
    } catch (err) {
      console.error(err);
      alert("No se pudo incrementar el contador");
    }
  }

  async function agregarAula(nueva) {
    try {
      const creada = await crearAula(nueva);
      setAulas([...aulas, creada]);
    } catch (err) {
      console.error(err);
      alert("No se pudo crear el aula");
    }
  }

  let aulasMostradas = soloOrdenadores
    ? aulas.filter((a) => a.esAulaOrdenadores)
    : [...aulas];

  if (orden === "ASC") {
    aulasMostradas.sort((a, b) => a.numeroAula - b.numeroAula);
  } else if (orden === "DESC") {
    aulasMostradas.sort((a, b) => b.numeroAula - a.numeroAula);
  }

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333" }}>
        Gestión de Aulas y Centros
      </h1>

      {loading && (
        <p style={{ textAlign: "center" }}>
          Cargando datos de la base de datos...
        </p>
      )}
      {error && (
        <p style={{ color: "red", textAlign: "center", fontWeight: "bold" }}>
          {error}
        </p>
      )}

      <div
        style={{
          marginBottom: "20px",
          padding: "15px",
          backgroundColor: "#e9ecef",
          borderRadius: "8px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => setSoloOrdenadores(!soloOrdenadores)}
          style={btnStyle}
        >
          {soloOrdenadores ? "Ver Todas" : "Solo Ordenadores 🖥️"}
        </button>
        <button onClick={() => setOrden("ASC")} style={btnStyle}>
          Orden Ascendente 🔼
        </button>
        <button onClick={() => setOrden("DESC")} style={btnStyle}>
          Orden Descendente 🔽
        </button>
      </div>

      {!loading && aulas.length === 0 ? (
        <p style={{ textAlign: "center", fontStyle: "italic", color: "#666" }}>
          No hay ningún aula en la BD.
        </p>
      ) : (
        <ListadoAulas
          aulas={aulasMostradas}
          borrarAula={borrarAula}
          incrementarContador={incrementarContador}
        />
      )}

      <hr style={{ margin: "40px 0", border: "1px solid #ccc" }} />
      <FormularioAula agregarAula={agregarAula} centros={centros} />
    </div>
  );
}

const btnStyle = {
  padding: "8px 15px",
  cursor: "pointer",
  border: "1px solid #ccc",
  borderRadius: "5px",
  backgroundColor: "white",
};

export default App;
