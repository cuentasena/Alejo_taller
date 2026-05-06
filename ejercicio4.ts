type TipoCampo = "texto" | "numero" | "email";

type CampoFormulario = {
  nombre: string;
  tipo: TipoCampo;
  valor: string | number;
};

function obtenerCamposInvalidos(campos: CampoFormulario[]): string[] {
  return campos
    .filter((campo: CampoFormulario) => {
      if (campo.tipo === "numero") return typeof campo.valor !== "number";
      if (campo.tipo === "texto") return typeof campo.valor !== "string";
      if (campo.tipo === "email") {
        return typeof campo.valor !== "string" || !campo.valor.includes("@");
      }
      return false;
    })
    .map((campo: CampoFormulario) => campo.nombre);
}

const camposDemo: CampoFormulario[] = [
  { nombre: "nombre", tipo: "texto", valor: "Alejo" },
  { nombre: "edad", tipo: "numero", valor: 20 },
  { nombre: "correo", tipo: "email", valor: "correo-invalido" },
];

console.log("Campos invalidos:", obtenerCamposInvalidos(camposDemo));

