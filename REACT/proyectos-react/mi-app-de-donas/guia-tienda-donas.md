# Guía: mi propia tienda con pedidos por WhatsApp (tipo Pedix)

## 1. Referencia: cuánto cobra Pedix (revisado el 27-11-2026)

Precios que muestra info.pedix.app para Chile:

| Plan | Precio mensual | Para quién |
|---|---|---|
| Principiante | CLP 8.500 | Negocio chico que quiere ordenar sus pedidos |
| Especialista | CLP 15.000 | Agrega estadísticas y más automatización |
| Pro | CLP 21.500 | Punto de venta, impresión térmica, integraciones |

- 14 días de prueba gratis.
- Si pagas el año completo, te regalan 2 meses.
- No cobran comisión por venta.
- La tienda queda en `pedix.app/tu-negocio` (sin dominio propio).

**Tu versión en React:** CLP 0 en hosting (Vercel o Netlify). Opcional: dominio `.cl` en nic.cl, desde unos CLP 10.000 al año.

---

## 2. ¿Puedo hacerla con lo que sé?

**Sí, una versión simple.** Así se reparte la tienda según lo que vas aprendiendo:

| Parte de la tienda | Qué necesitas de React | ¿Lo tienes? |
|---|---|---|
| Header, tarjeta de producto, lista de productos | Componentes, JSX, props, import/export | ✅ Unidad 1 |
| Mostrar todos los productos de una lista | `array.map()` + `key` | ✅ es JavaScript |
| Botón "Agregar" que suma al carrito | Eventos (`onClick`) + `useState` | 🟡 Unidad 2 (la estás empezando) |
| Total del pedido y cantidades | Estado + cálculos | 🟡 Unidad 2 |
| Enviar el pedido por WhatsApp | Un link `wa.me` (JS puro) | ✅ |
| Filtros por categoría | Estado + renderizado condicional | 🟡 Unidad 2 |
| Formulario nombre/dirección | Formularios controlados | 🔜 más adelante |
| Que el carrito no se borre al recargar | `useEffect` + `localStorage` | 🔜 más adelante |
| Varias páginas (/categoria/donas) | React Router | 🔜 más adelante |
| Panel para que el dueño edite productos | Backend/base de datos (Firebase, Supabase) | 🔜 mucho más adelante |

---

## 3. Plan por etapas

### Etapa 1: Catálogo estático (ya puedes hacerla)

Objetivo: mostrar las donas en pantalla, sin carrito.

Estructura sugerida dentro de `src/`:

```
src/
  data/productos.js
  components/Header.jsx
  components/ProductCard.jsx
  components/ProductList.jsx
  App.jsx
```

`src/data/productos.js`
```js
const productos = [
  { id: 1, nombre: "Dona chocolate", precio: 1500, categoria: "Donas", imagen: "https://placehold.co/300x200?text=Dona" },
  { id: 2, nombre: "Dona frutilla", precio: 1500, categoria: "Donas", imagen: "https://placehold.co/300x200?text=Dona" },
  { id: 3, nombre: "Six Box", precio: 7990, categoria: "Six Box", imagen: "https://placehold.co/300x200?text=Six+Box" },
  { id: 4, nombre: "Café latte", precio: 2200, categoria: "Bebidas", imagen: "https://placehold.co/300x200?text=Cafe" },
];

export default productos;
```

`src/components/ProductCard.jsx`
```jsx
function ProductCard({ nombre, precio, imagen }) {
  return (
    <div className="card">
      <img src={imagen} alt={nombre} />
      <h3>{nombre}</h3>
      <p>${precio.toLocaleString("es-CL")}</p>
    </div>
  );
}

export default ProductCard;
```

`src/components/ProductList.jsx`
```jsx
import ProductCard from "./ProductCard";

function ProductList({ productos }) {
  return (
    <div className="grid">
      {productos.map((p) => (
        <ProductCard key={p.id} nombre={p.nombre} precio={p.precio} imagen={p.imagen} />
      ))}
    </div>
  );
}

export default ProductList;
```

`src/App.jsx`
```jsx
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import productos from "./data/productos";

function App() {
  return (
    <>
      <Header />
      <ProductList productos={productos} />
    </>
  );
}

export default App;
```

✅ Termina cuando ves las 4 tarjetas en `npm run dev`.

### Etapa 2: Carrito (cuando veas `useState` y eventos en la unidad 2)

- En `App`: `const [carrito, setCarrito] = useState([]);`
- Pasa una función `agregar` como prop a `ProductCard` y conéctala a un botón con `onClick`.
- Crea un componente `Carrito` que muestre la lista y el total:
  `carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0)`

### Etapa 3: Enviar por WhatsApp (el "truco" de Pedix)

No hace falta servidor. Se arma un link con el texto ya escrito:

```js
const TELEFONO = "56900000000"; // número del negocio: código país + número, sin + ni espacios

function enviarPedido(carrito) {
  const lineas = carrito.map(
    (item) => `• ${item.cantidad} x ${item.nombre} - $${(item.precio * item.cantidad).toLocaleString("es-CL")}`
  );
  const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const mensaje = `Hola! Quiero hacer este pedido:\n${lineas.join("\n")}\n\nTotal: $${total.toLocaleString("es-CL")}`;

  window.open(`https://wa.me/${TELEFONO}?text=${encodeURIComponent(mensaje)}`, "_blank");
}
```

### Etapa 4: Publicarla gratis

1. Sube el proyecto a GitHub.
2. Entra a vercel.com o netlify.com con tu cuenta de GitHub.
3. Importa el repositorio y listo: te dan `tu-tienda.vercel.app`.
4. (Opcional) Compra un `.cl` en nic.cl y conéctalo desde Vercel.

### Etapa 5: Mejoras cuando avances en el curso

- Filtros por categoría (Donas / Six Box / Bebidas).
- Formulario con nombre, dirección y tipo de entrega.
- Guardar el carrito en `localStorage`.
- Rutas con React Router.
- Panel de administración con Firebase o Supabase, para que el dueño edite productos sin tocar código.

---

## 4. Consejo

Termina la **Etapa 1 ahora** como práctica de componentes y props. La Etapa 2 hazla
justo cuando el curso te enseñe `useState`: vas a entender mucho mejor la unidad
porque la estarás usando en algo real.
