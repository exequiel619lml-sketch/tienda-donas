const TELEFONO = "56930705970"; // es un telefono que tiene una constante que es mi numero
function Carrito ({carrito, quitarDelCarrito, agregarAlCarrito, quitarUno}) {

// la funcion .reduce me permite reducir todo a un solo valor, 
//lo que hago es acomular(suma), las fichas(item) sumo el precio de las fichas y multiplico por cantidad de fichas y que empiece en 0
const total = carrito.reduce((suma,item) => suma + item.precio * item.cantidad ,0);
//"Cajera: empieza en 0, y en cada línea súmale cuántas hay" (ya no cuánto cuestan).
const unidades = carrito.reduce((suma,item) => suma + item.cantidad ,0);

function enviarPedido() {
    //la linea nueve se lee asi: pega •,  pega la ficha, pega el $, pega el precio, pega el texto "x", pega la cantidad
    const lineas = carrito.map((item) => "• " + item.nombre + " - $" + item.precio.toLocaleString ("es-CL") + " x" + item.cantidad );
    const mensaje = "Hola! Quiero hacer este pedido:\n" + lineas.join("\n") + "\n\nTotal: $" + total.toLocaleString("es-CL");
    const url = "https://wa.me/" + TELEFONO + "?text=" + encodeURIComponent(mensaje);
    window.open(url, "_blank");
    //window es la ventana del navegador .open(url,...) abre la direccion "_blank" esta abre una nueva pestaña
    //para que la tienda siga abierta en otra pestaña
}

    return (
        <section className="carrito">
            {/* el carrito ya muestra cuantos productos hay con .length */}
            <h2>🛒Tu pedido ({unidades})</h2> 

            {/* planteo un condicionante si el carrito esta vacio, si es
            verdad el carrito dira que esta vacio y si no sera todo lo demas*/}
            {carrito.length === 0 ? (
                <p>Tu carrito está vacío</p>
            ) : (
                <>
            <ul>
             {/* el carrito ya muestra cuales son los productos con .map */}   
            {carrito.map((item, index) => (
            //  creo una linea donde con la etiqueta index muestro el nombre de la ficha un guion con signo peso 
            //  y el precio de esta ficha con formato chileno
            // le coloco x{item.cantidad} para agregar x1 a cada pedido
            <li key={index}> {item.nombre} - ${item.precio.toLocaleString ("es-CL")} x{item.cantidad} 
            <button onClick={() => quitarUno(item)}>➖</button>
            <button onClick={() => agregarAlCarrito(item)}>➕</button>
            <button onClick={() => quitarDelCarrito(index)}>❌</button></li>
            ))}
            </ul>
            <p  className="total">Total: ${total.toLocaleString("es-Cl")}</p>
            <button className="btn-whatsapp" onClick={enviarPedido}> Pedir por WhatsApp</button>
            </>
            )}
        </section>
    )
}
export default Carrito;