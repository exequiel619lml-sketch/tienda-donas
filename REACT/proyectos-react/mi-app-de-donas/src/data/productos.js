const productos = [
    { id: 1, nombre: "Boston de frutos del bosque", precio: 1500, categoria: "Donas", imagen: "/img/donas-boston-frutos-del-bosque.jpg" },
    { id: 2, nombre: "fanta", precio: 1800, categoria: "Bebidas", imagen: "/img/lata-de-fanta.jpg" },
    { id: 3, nombre: "papas fritas", precio: 3000, categoria: "Papas fritas", imagen: "/img/papas-fritas.jpg" },
];

// en App.jsx aplico {productos[0].nombre} {productos[0].precio} {productos[0].imagen} 
// para extraer los datos de esta lista esa es una forma
// Ahora en ProductList uso .map() para recorrerlas toda es mas efectivo.
export default productos;