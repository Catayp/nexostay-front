import { Container, Row, Col, Button } from "react-bootstrap";
import PublicLayout from "../layouts/PublicLayout";
import SearchBar from "../components/SearchBar";
import { hotels } from "../../../data/hotels";
import hero from "../../../assets/images/hero.jpeg";
import HotelCard from "../../common/components/HotelCard";

const hotelImages = [
  "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=800&q=80",
];

const destinations = [
  {
    name: "Nueva York",
    image:
      "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "París",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Roma",
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Bali",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
  },
];

export default function HomePage() {
  return (
    <PublicLayout>
      <section className="sh-hero" style={{ backgroundImage: `url(${hero})` }}>
        <div className="sh-hero-inner">
          <h1>
            Encuentra tu próximo
            <br />
            alojamiento ideal
          </h1>
          <p>
            Compara precios de miles de hoteles, resorts, villas y más en
            segundos.
          </p>
          <SearchBar />
        </div>
      </section>
      <section className="sh-section sh-home-hotels">
        <Container>
          <div className="d-flex justify-content-between align-items-center sh-section-title">
            <div>
              <h2>Hoteles recomendados</h2>
              <p className="text-muted">
                Los alojamientos mejor calificados por nuestros viajeros
              </p>
            </div>
            <Button variant="link">Ver todos →</Button>
          </div>
          <Row className="g-3">
            {hotels.map((h, index) => (
              <Col xs={3} key={h.name}>
                <HotelCard
                  {...h}
                  image={hotelImages[index]}
                  showAction={false}
                />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <section className="sh-section sh-home-destinations">
        <Container>
          <h2>Destinos de tendencia</h2>
          <p className="text-muted mb-4">
            Explora los lugares más populares para tu próxima aventura
          </p>
          <Row className="g-3">
            {destinations.map((destination) => (
              <Col xs={3} key={destination.name}>
                <div
                  className="sh-destination-card"
                  style={{ backgroundImage: `url(${destination.image})` }}
                >
                  <div>
                    <h3>{destination.name}</h3>
                    <p>Desde $99/noche</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </PublicLayout>
  );
}