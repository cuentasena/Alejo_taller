type RolUsuario = "admin" | "editor" | "visitante";

type Usuario = {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: RolUsuario;
};

function filtrarUsuariosValidos(usuarios: Usuario[]): Usuario[] {
  return usuarios.filter(
    (u: Usuario) => u.edad >= 18 && u.activo && u.rol !== "visitante"
  );
}

const usuariosDemo: Usuario[] = [
  { nombre: "Ana", edad: 22, activo: true, rol: "admin" },
  { nombre: "Luis", edad: 16, activo: true, rol: "editor" },
  { nombre: "Marta", edad: 30, activo: true, rol: "visitante" },
];

console.log("Usuarios validos:", filtrarUsuariosValidos(usuariosDemo));
