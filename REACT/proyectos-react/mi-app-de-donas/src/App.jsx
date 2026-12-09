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
  // carrito es como lo que dice la pizarra liuego setCarrito es como dibujar en la pizarra y useState([]) es lo que quiero 
  //mostrar en la pizarra que es una lista vacia
  const [categoriaElegida, setCategoriaElegida] = useState("Todas");
 // categoriaElegida es lo que dice la pizarra luego en la pizarra sera dibujada con plumon setCategoriaElegida hasta que 
 //lo que quiero mostrar en la pizarra useState sera "Todas"


 //la funcion agregarAlCarrito recibe producto como parametro eso quedaria en la mano de alguien que tocara un timbre una vez
 // que aprete el boton agregar en ProductCard
 // luego lo que sucede es que setCarrito actua como plumon y agrega todo lo que tiene carrito en una lista y le agrega 
 //el producto nuevo
  function agregarAlCarrito(producto) {
    setCarrito([...carrito, producto]);
  }
  //la funcion quitar del carrito usando filter solo pasaran elementos que 
  //cumplan la condicion aqui tenemos item"la ficha" luego i "su posicion" y 
  //!== index que me indica si su posicion es ¿distinta  a la que quiero quitar?
  function quitarDelCarrito(index) {
    setCarrito(carrito.filter((item, i) => i !== index));
  } 
  const productosFiltrados = categoriaElegida === "Todas" ? productos : productos.filter((producto) => producto.categoria === categoriaElegida);
  //creo una variable llamado productosFiltrados, aplico filter para filtrar esos productos 
  //luego de esos productos ((producto) elijo categoria "producto.categoria" y les pregunto ¿es la categoria igual a categoria elegida?
  //hago un ternario en donde pregunto si dentro de la pizarra al elegir
  //una categoria esta son todas, si es asi se mantiene pero si no es asi, se obtendra una lista filtrada
  return (
    <>
      <Header nombreTienda="Donas felices" eslogan="Sueña los sabores que quieras" />
      <main>
        <h2>Nuestro Menú</h2>

      <div className="filtros">
        <button className={categoriaElegida === "Todas" ? "activo" : ""} onClick={() => setCategoriaElegida("Todas")}>Todas</button>
        {/* ¿La pizarra dice 'Todas'? Sí: clase activo. No: ninguna clase. Y al hacer clic, escribe 'Todas' en la pizarra." */}
        <button className={categoriaElegida === "Donas" ? "activo" : ""} onClick={() => setCategoriaElegida("Donas")}>Donas</button>
        <button className={categoriaElegida === "Bebidas" ? "activo" : ""} onClick={() => setCategoriaElegida("Bebidas")}>Bebidas</button>
        <button className={categoriaElegida === "Papas fritas" ? "activo" : ""} onClick={() => setCategoriaElegida("Papas fritas")}>Papas fritas</button>
         {/* Cada plumon escribe una categoria nueva en la pizarra  */}
      </div>  
      
        <ProductList productos={productosFiltrados} agregarAlCarrito={agregarAlCarrito}/>
        {/* productos son los productos que tengo en pantalla, productos Filtrados sera 
        la lista solo con productos filtrados*/}
      

        <Carrito carrito={carrito} quitarDelCarrito={quitarDelCarrito}/>
      </main>
    </>
  );
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;