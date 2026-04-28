type CategoriaProducto = "alimentos" | "tecnologia" | "papeleria";

type Producto = {
  id: number;
  nombre: string;
  cantidad: number;
  categoria: CategoriaProducto;
};

function tieneBajoStock(producto: Producto): boolean {
  const umbralPorCategoria: Record<CategoriaProducto, number> = {
    alimentos: 20,
    tecnologia: 5,
    papeleria: 50,
  };

  return producto.cantidad < umbralPorCategoria[producto.categoria];
}

const productoDemo: Producto = {
  id: 1,
  nombre: "Cuaderno",
  cantidad: 30,
  categoria: "papeleria",
};

console.log("Bajo stock:", tieneBajoStock(productoDemo));
