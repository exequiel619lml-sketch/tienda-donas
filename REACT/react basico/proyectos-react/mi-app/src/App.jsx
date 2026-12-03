// importaciones
import Header from "./components/Header";
import productos from "./data/productos";
import ProductList from "./components/ProductList";
import "./App.css";
import { useState } from "react";
import Carrito from "./components/Carrito";

// Componente principal App que renderiza el componente Header 
function App() {
  
  const [carrito, setCarrito] = useState([]);
  
  function agregarAlCarrito(producto) {
    
    setCarrito([...carrito, producto]);
  }
  return (
    <>
      <Header nombreTienda="Donas felices" eslogan="Sueña los sabores que quieras" />
      <main>
        
        <h2>Nuestro Menú</h2>
        <ProductList productos={productos} agregarAlCarrito={agregarAlCarrito}/>
        <Carrito carrito={carrito} />
      </main>
    </>
  );
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;