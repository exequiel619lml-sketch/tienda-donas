import ProductCard from "./ProductCard";
//Creo una funcion para poder repetir tarjetas que ya fueron creadas en ProductCard.jsx
function ProductList ({productos, agregarAlCarrito}){

    return(
        <div className="grid">
    {productos.map((producto) => (
      // recorremos todos los productos con .map()
    <ProductCard imagen={producto.imagen} nombre={producto.nombre} precio={producto.precio} key={producto.id} agregarAlCarrito={agregarAlCarrito} id={producto.id} />
    ))}
        </div>
    );
}

export default ProductList;
