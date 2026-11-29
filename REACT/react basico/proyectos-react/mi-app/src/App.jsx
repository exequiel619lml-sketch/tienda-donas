// importaciones
import Header from "./components/Header";
import productos from "./data/productos";

// Componente principal App que renderiza el componente Header
function App() {
  console.log(productos);
  // Retornamos el componente Header usando JSX (similar a una etiqueta HTML)
  return <Header nombretienda="Donas felices" eslogan="Sueña los sabores que quieras"/>;
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;