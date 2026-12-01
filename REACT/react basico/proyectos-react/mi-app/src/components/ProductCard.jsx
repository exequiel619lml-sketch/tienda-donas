
//Creo ProductCard.jsx para poder saber como se ve una tarjeta
function ProductCard({imagen, nombre, precio, agregarAlCarrito}) {
// desestructuro props: abro el objeto y saco imagen, nombre, precio para no 
// escribir mas props. cada vez 
    return(
        <div className="card">
            <img src={imagen} alt={nombre} />
            <h3>{nombre}</h3>
            <p>${precio.toLocaleString("es-CL")}</p>
{/* toLocaleString es una funcion que me permite actualizar todo los precios
al poner los puntos a los miles */}
            <button onClick={() => agregarAlCarrito()}>Agregar</button>
        </div>
    );
}
export default ProductCard;