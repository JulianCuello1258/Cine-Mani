import Carousel from 'react-bootstrap/Carousel';

export default function CarruselPeliculas() {
  return (
    <Carousel>
        <Carousel.Item>
          <img src="/fnaf2.webp" alt="Five Nights at Freddys" className="d-block w-100"/>
        <Carousel.Caption>
          <h3>Five Nigths at Freddy´s</h3>
          <p>2025 Terror/Ficcón ‧ Duración 1h 45m</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src="/minecraft.webp" alt="Minecraft" className="d-block w-100"/>
        <Carousel.Caption>
          <h3>Una Película de Minecraft</h3>
          <p>2025 ‧ Aventura/Fantasía ‧ 1h 41m</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src="/tetris.jpg" alt="Tetris" className="d-block w-100"/>
        <Carousel.Caption>
          <h3>Tetris</h3>
          <p>2023 ‧ Suspenso/Historia ‧ 1h 58m</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    );
}