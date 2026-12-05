
function Carrito ({carrito}) {

const total = carrito.reduce((suma,item) => suma + item.precio ,0);
// la funcion .reduce me permite reducir todo a un solo valor, 
//lo que hago es acomular(suma), las fichas(item) sumo el precio de las fichas y que empiece en 0
    return (
        <section className="carrito">
            {/* el carrito ya muestra cuantos productos hay con .length */}
            <h2>Tu pedido ({carrito.length})</h2> 
            <ul>
             {/* el carrito ya muestra cuales son los productos con .map */}   
            {carrito.map((item, index) => (
            //  creo una linea donde con la etiqueta index muestro el nombre de la ficha un guion con signo peso 
            //  y el precio de esta ficha con formato chileno
            <li key={index}> {item.nombre} - ${item.precio.toLocaleString ("es-CL")} </li>
            ))}
            </ul>
            <p  className="total">Total: ${total.toLocaleString("es-Cl")}</p>
        </section>
    )
}
export default Carrito;