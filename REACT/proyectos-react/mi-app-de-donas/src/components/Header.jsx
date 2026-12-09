// Componente Header que muestra un título en pantalla



function Header({ nombreTienda, eslogan }) {
  return (
    <header>
      <h1>{nombreTienda}</h1>
      <p>{eslogan}</p>
    </header>
  );
}

export default Header;
