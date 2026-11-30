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
      <ProductCard imagen={productos[0].imagen} nombre={productos[0].nombre} precio={productos[0].precio} />
      {/* lo que hago es llamar un producto real con una imagen, nombre y precio con una sintaxis js 
      que se usa en los arrays para extraer datos */}
    </>
  );
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;