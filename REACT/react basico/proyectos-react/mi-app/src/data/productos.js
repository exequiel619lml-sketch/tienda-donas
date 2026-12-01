const productos = [
    { id: 1, nombre: "Dona de chocolate", precio: 1500, categoria: "Donas", imagen: "https://placehold.co/300x200?text=Dona" },
    { id: 2, nombre: "fanta", precio: 1800, categoria: "Bebida", imagen: "https://placehold.co/300x200?text=Bebida" },
    { id: 3, nombre: "papas fritas", precio: 3000, categoria: "papasfritas", imagen: "https://placehold.co/300x200?text=Papas" },
];

// en App.jsx aplico {productos[0].nombre} {productos[0].precio} {productos[0].imagen} 
// para extraer los datos de esta lista esa es una forma
// Ahora en ProductList uso .map() para recorrerlas toda es mas efectivo.
export default productos;