// importaciones
import Header from "./components/Header";
import productos from "./data/productos";
import ProductCard from "./components/ProductCard";

// Componente principal App que renderiza el componente Header
function App() {
  console.log(productos);
  
  return (
    <>
      <Header nombretienda="Donas felices" eslogan="Sueña los sabores que quieras" />
      {productos.map((producto) => (
    <ProductCard imagen={producto.imagen} nombre={producto.nombre} precio={producto.precio} key={producto.id} />
    ))}
      

    </>
  );
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;