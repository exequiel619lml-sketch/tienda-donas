function ProductCard({imagen, nombre, precio}) {
// no aplico props porque es muchas veces que deberia hacerlo asique encierro todo en un objeto JS.
    return(
        <div>
            <img src={imagen} alt={nombre} />
            <h3>{nombre}</h3>
            <p>${precio.toLocaleString("es-CL")}</p>
        </div>
    );
}
export default ProductCard;