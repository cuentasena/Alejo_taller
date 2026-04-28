type TipoCambio = "nombre" | "correo" | "contrasena";

type CambioUsuario = {
  tipo: TipoCambio;
  fecha: Date;
};

type ResumenCambios = {
  nombre: number;
  correo: number;
  contrasena: number;
};

function resumirCambios(cambios: CambioUsuario[]): ResumenCambios {
  return cambios.reduce<ResumenCambios>(
    (acc: ResumenCambios, cambio: CambioUsuario) => {
      acc[cambio.tipo] += 1;
      return acc;
    },
    { nombre: 0, correo: 0, contrasena: 0 }
  );
}

const cambiosDemo: CambioUsuario[] = [
  { tipo: "nombre", fecha: new Date() },
  { tipo: "correo", fecha: new Date() },
  { tipo: "correo", fecha: new Date() },
];

console.log("Resumen cambios:", resumirCambios(cambiosDemo));
