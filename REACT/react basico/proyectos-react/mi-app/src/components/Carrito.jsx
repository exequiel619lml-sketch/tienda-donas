
function Carrito ({carrito}) {

    return (
        <section className="carrito">
            <h2>Tu pedido ({carrito.length})</h2>
            <ul>
            {carrito.map((item, index) => (
            //  creo una linea donde con la etiqueta index muestro el nombre de la ficha un guion con signo peso 
            //  y el precio de esta ficha con formato chileno
            <li key={index}> {item.nombre} - ${item.precio.toLocaleString ("es-CL")} </li>
            ))}
            </ul>
        </section>
    )
}
export default Carrito;