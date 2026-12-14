// importaciones
import Header from "./components/Header";
import productos from "./data/productos";
import ProductList from "./components/ProductList";
import "./App.css";
import { useState } from "react";
import Carrito from "./components/Carrito";
//Esta sera una lista constante igual que la de telefono en carrito.jsx  para ser recorrida luego por .map()
const categorias = ["Todas", "Donas", "Bebidas", "Papas fritas"];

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
 // lo que usamos es definir una variable y con la funcion find buscamos si esta disponible o no la ficha
 //para ellos utilizamos la condicion que si item.id(cada ficha del carrito) es igual a producto.id(el producto que acabo de apretar)
 // luego lo que sucede es que setCarrito actua como plumon y agrega todo lo que tiene carrito en una lista y le agrega 
 //el producto nuevo, ahora copia todo lo que esta en producto y le agrega una casilla llamada cantidad que comienza en 1
 //se agrega una condicion if -else donde la constante yaEsta si es una ficha entra en if pero si
 //la constante yaEsta no es ficha (undefined) entra en el else asi se sube el contador y/o se baja el contador de cada producto
 //la linea 34 indica: Esta linea es el producto que acbo de apretar (item.id === producto.id   ?, si es si, 
 //fotocopia la ficha y subele la cantidad en 1 { ...item, cantidad: item.cantidad + 1 } :, si es no, copiala tal cual (item)
  function agregarAlCarrito(producto) {
    const yaEsta = carrito.find((item) => item.id === producto.id);
    if (yaEsta) {
    setCarrito(carrito.map((item) => item.id === producto.id ? {...item,cantidad: item.cantidad + 1}: item))
    } else {
    setCarrito([...carrito, {...producto, cantidad: 1}]);
    }
  }
  //la funcion quitar del carrito usando filter solo pasaran elementos que 
  //cumplan la condicion aqui tenemos item"la ficha" luego i "su posicion" y 
  //!== index que me indica si su posicion es ¿distinta  a la que quiero quitar?
  function quitarDelCarrito(index) {
    setCarrito(carrito.filter((item, i) => i !== index));
  } 
//la funcion quitarUno sera un timbre, cuando alguien lo toque me va a entregar la ficha de la linea donde apretaron ➖, producto es esa ficha
// el condicional pregunta si queda 1 sola (por ejemplo 1 fanta): si aprieto ➖ la linea debe desaparecer, porque no puede quedar en x0
// si es SI: filter es un PORTERO que le pregunta a cada linea "¿tu id es distinto (!==) del que quiero borrar?"
// las distintas pasan y la que quiero borrar se queda afuera = "quedate con todos MENOS con este"
// si le queda MAS de 1 (else), con map paso la lista en limpio: a esta linea le bajo 1 y las demas quedan igual
function quitarUno(producto) {
    if (producto.cantidad === 1) {
      setCarrito(carrito.filter((item) => item.id !== producto.id));
    } else {
      setCarrito(carrito.map((item) => item.id === producto.id ? {...item, cantidad: item.cantidad - 1} : item));
    }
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

         {categorias.map((categoria)=>(
          <button key={categoria} className={categoriaElegida === categoria ? "activo" : ""} onClick={() => setCategoriaElegida(categoria)}>{categoria}</button>))}
          {/* esta funcion map recorre la lista de categoria en la linea 9 y luego le agrega un key o llave para que 
          esas categorias tenga una etiqueta luego pregunta ¿lo que esta en la pizarra es categoria? si es si dira activo
          si es no dira texto vacio luego mediante onClick cada vez que toco el boton el plumon dibujara una categoria */}
      </div>  
      
        <ProductList productos={productosFiltrados} agregarAlCarrito={agregarAlCarrito}/>
        {/* productos son los productos que tengo en pantalla, productos Filtrados sera 
        la lista solo con productos filtrados*/}
      

        <Carrito carrito={carrito} quitarDelCarrito={quitarDelCarrito} agregarAlCarrito= {agregarAlCarrito} quitarUno= {quitarUno}/>
      </main>
    </>
  );
}

// Exportamos el componente App como el componente raíz de la aplicación
export default App;