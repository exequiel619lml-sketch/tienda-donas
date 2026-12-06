const TELEFONO = "56930705970";
function Carrito ({carrito}) {

const total = carrito.reduce((suma,item) => suma + item.precio ,0);
// la funcion .reduce me permite reducir todo a un solo valor, 
//lo que hago es acomular(suma), las fichas(item) sumo el precio de las fichas y que empiece en 0
function enviarPedido() {
    const lineas = carrito.map((item) => "• " + item.nombre + " - $" + item.precio.toLocaleString ("es-CL") );
    const mensaje = "Hola! Quiero hacer este pedido:\n" + lineas.join("\n") + "\n\nTotal: $" + total.toLocaleString("es-CL");
    const url = "https://wa.me/" + TELEFONO + "?text=" + encodeURIComponent(mensaje);
    window.open(url, "_blank");
    //window es la ventana del navegador .open(url,...) abre la direccion "_blank" esta abre una nueva pestaña
    //para que la tienda siga abierta en otra pestaña
}
    //Creo una condicion previa que dice que mi carrito esta vacio
    if (carrito.length === 0 ) {
        return (
            <section className="carrito">
                <h2>🛒Tu pedido ({carrito.length})</h2>
                <p>Tu carrito esta vacío</p>
            </section>
            // repito el return de la seccion de abajo porque quiero que se aplique 
            // el mismo estilo ademas es la respuesta que quiero evaluar con la pregunta
            // carrito. length === 0
        );
    }

    return (
        <section className="carrito">
            {/* el carrito ya muestra cuantos productos hay con .length */}
            <h2>🛒Tu pedido ({carrito.length})</h2> 
            <ul>
             {/* el carrito ya muestra cuales son los productos con .map */}   
            {carrito.map((item, index) => (
            //  creo una linea donde con la etiqueta index muestro el nombre de la ficha un guion con signo peso 
            //  y el precio de esta ficha con formato chileno
            <li key={index}> {item.nombre} - ${item.precio.toLocaleString ("es-CL")} </li>
            ))}
            </ul>
            <p  className="total">Total: ${total.toLocaleString("es-Cl")}</p>
            <button onClick={enviarPedido}> Pedir por WhatsApp</button>
        </section>
    )
}
export default Carrito;