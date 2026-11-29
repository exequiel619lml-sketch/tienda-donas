// Componente Header que muestra un título en pantalla



function Header({ nombretienda, eslogan }) {
  return (
    <div>
      <h1>{nombretienda}</h1>
      <p>{eslogan}</p>
    </div>
  );
}

export default Header;
