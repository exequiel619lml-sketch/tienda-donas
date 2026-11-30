// importaciones
import Header from "./components/Header";
import productos from "./data/productos";
import ProductCard from "./components/ProductCard";

// Componente principal App que renderiza el componente Header
function App() {
  console.log(productos);
  // Retornamos el componente Header usando JSX (similar a una etiqueta HTML)
  return (
    <>
      <Header nombretienda="Donas felices" eslogan="Sueña los sabores que quieras" />
      <ProductCard imagen="https://placehold.co/300x200?text=Prueba" nombre="Dona de prueba" precio={1500} />
    </>
  );
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;