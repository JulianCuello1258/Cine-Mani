import './App.css';
import CardsPeliculas from './Components/CardsPeliculas';
import CarruselPeliculas from './Components/CarruselPeliculas';

function App() {
  return (
    <>
      <nav className="navbar">
        <h1>🥜🎬 CineManí 🥜🎬</h1>
        <ul className="nav-links">
          <button>Inicio</button>
          <button>Películas</button>
          <button>Contacto</button>
        </ul>
      </nav>
    <CarruselPeliculas/>
    <CardsPeliculas/>
      <footer>       
        <p>© 2026 🥜🎬 CineManí 🥜🎬 — Creador Julian Cuello</p>
      </footer>
    </>
  );
}

export default App;
