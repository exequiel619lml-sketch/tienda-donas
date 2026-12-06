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
  //la funcion quitar del carrito usando filter solo pasaran elementos que 
  //cumplan la condicion aqui tenemos item"la ficha" luego i "su posicion" y 
  //!== index que me indica si su posicion es ¿distinta  a la que quiero quitar?
  function quitarDelCarrito(index) {
    setCarrito(carrito.filter((item, i) => i !== index));
  }
  return (
    <>
      <Header nombreTienda="Donas felices" eslogan="Sueña los sabores que quieras" />
      <main>
        <h2>Nuestro Menú</h2>
        <ProductList productos={productos} agregarAlCarrito={agregarAlCarrito}/>
        <Carrito carrito={carrito} quitarDelCarrito={quitarDelCarrito}/>
      </main>
    </>
  );
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;