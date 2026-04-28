
type Unidad = "cm" | "m" | "km";

function convertirUnidad(valor: number, desde: Unidad, hacia: Unidad): number {
  if (!Number.isFinite(valor)) {
    throw new Error("El valor debe ser un numero finito.");
  }

  if (valor < 0) {
    throw new Error("El valor no puede ser negativo.");
  }

  if (desde === hacia) {
    return valor;
  }
  let valorEnMetros: number;

  if (desde === "cm") {
    valorEnMetros = Math.round(valor / 100);
  } else if (desde === "m") {
    valorEnMetros = valor;
  } else {
    valorEnMetros = Math.round(valor * 1000);
  }

  if (hacia === "cm") {
    return Math.round(valorEnMetros * 100);
  }

  if (hacia === "m") {
    return valorEnMetros;
  }

  return Math.round(valorEnMetros / 1000);
}

// TODO para ti:
// 1) Crear 4 pruebas con console.log
// 2) Redondear resultado a 2 decimales (opcional)
// 3) Intentar version con objeto de factores en lugar de if/else
