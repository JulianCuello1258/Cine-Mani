import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import '../App.css';

export default function CardsPeliculas() {
  return (
    <div className="cards">
      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="/fnaf2.webp" />
        <Card.Body>
          <Card.Title>Five Nights at Freddy´s 2</Card.Title>
          <Card.Text>
           Un año después de los eventos iniciales, Mike y Abby intentan seguir adelante, pero el pasado vuelve cuando nuevos animatrónicos y secretos oscuros de la pizzería salen a la luz. El terror regresa más fuerte que nunca.
          </Card.Text>
          <Button variant="primary">Ver Película</Button>
        </Card.Body>
      </Card>

      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="/minecraft.webp" />
        <Card.Body>
          <Card.Title>Minecraft</Card.Title>
          <Card.Text>
            Cuatro jóvenes son transportados al mundo cúbico de Minecraft, donde junto a Steve deberán usar creatividad y trabajo en equipo para sobrevivir, enfrentarse a peligros y encontrar el camino de regreso a casa.          </Card.Text>
          <Button variant="primary">Ver Película</Button>
        </Card.Body>
      </Card>

      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="/tetris.jpg" />
        <Card.Body>
          <Card.Title>Tetris</Card.Title>
          <Card.Text>
            Basada en hechos reales, cuenta la peligrosa carrera de Henk Rogers para llevar el famoso videojuego al mundo, enfrentándose a intrigas políticas, espionaje y disputas legales en plena Guerra Fría.          </Card.Text>
          <Button variant="primary">Ver Película</Button>
        </Card.Body>
      </Card>
    </div>
  );
}
