// importaciones
import Header from "./components/Header";
import productos from "./data/productos";
import ProductList from "./components/ProductList";
import "./App.css";
import { useState } from "react";

// Componente principal App que renderiza el componente Header 
function App() {
  
  const [cantidad, setCantidad] = useState(0);
  //se pone esta funcion const, antes de return de esta manera se crea una memoria para mostrarla en pantalla
  // con la funcion agregarAlCarrito() se crea un llamado a cambiar la memoria para cambiar el estado
  function agregarAlCarrito(producto) {
    console.log(producto);
    setCantidad(cantidad + 1);
  }
  return (
    <>
      <Header nombreTienda="Donas felices" eslogan="Sueña los sabores que quieras" />
      <main>
        <p>Carrito: {cantidad} productos</p>
        <h2>Nuestro Menú</h2>
        <ProductList productos={productos} agregarAlCarrito={agregarAlCarrito}/>

      </main>
    </>
  );
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;