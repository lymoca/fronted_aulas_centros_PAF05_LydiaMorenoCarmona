import Aula from "./Aula";

export default function ListadoAulas({
  aulas,
  borrarAula,
  incrementarContador,
}) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {aulas.map((aula) => (
        <Aula
          key={aula.id}
          aula={aula}
          borrarAula={borrarAula}
          incrementarContador={incrementarContador}
        />
      ))}
    </ul>
  );
}
