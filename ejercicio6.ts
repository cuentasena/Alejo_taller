type CategoriaNota = "tareas" | "quices" | "examen";

type Calificacion = {
  estudianteId: number;
  materia: string;
  categoria: CategoriaNota;
  nota: number;
};

type PromedioPorCategoria = Record<CategoriaNota, number>;

function calcularPromediosPorCategoria(
  calificaciones: Calificacion[],
  estudianteId: number
): PromedioPorCategoria {
  const inicial = {
    tareas: { suma: 0, cantidad: 0 },
    quices: { suma: 0, cantidad: 0 },
    examen: { suma: 0, cantidad: 0 },
  };

  const acumulado = calificaciones
    .filter((c: Calificacion) => c.estudianteId === estudianteId)
    .reduce((acc, c: Calificacion) => {
      acc[c.categoria].suma += c.nota;
      acc[c.categoria].cantidad += 1;
      return acc;
    }, inicial);

  return {
    tareas:
      acumulado.tareas.cantidad === 0
        ? 0
        : acumulado.tareas.suma / acumulado.tareas.cantidad,
    quices:
      acumulado.quices.cantidad === 0
        ? 0
        : acumulado.quices.suma / acumulado.quices.cantidad,
    examen:
      acumulado.examen.cantidad === 0
        ? 0
        : acumulado.examen.suma / acumulado.examen.cantidad,
  };
}

const notasDemo: Calificacion[] = [
  { estudianteId: 1, materia: "TS", categoria: "tareas", nota: 4.0 },
  { estudianteId: 1, materia: "TS", categoria: "quices", nota: 3.5 },
  { estudianteId: 1, materia: "TS", categoria: "examen", nota: 4.5 },
];

console.log("Promedios:", calcularPromediosPorCategoria(notasDemo, 1));
