// importaciones
import Header from "./components/Header";
import productos from "./data/productos";
import ProductList from "./components/ProductList";

// Componente principal App que renderiza el componente Header
function App() {
  console.log(productos);
  
  return (
    <>
      <Header nombretienda="Donas felices" eslogan="Sueña los sabores que quieras" />
      <ProductList productos={productos} />
    </>
  );
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;