import { Container, Row, Col, Button } from "react-bootstrap";
import PublicLayout from "../layouts/PublicLayout";
import SearchBar from "../components/SearchBar";
import { hotels } from "../../../data/hotels";
import hero from "../../../assets/images/hero.jpeg"
import hotel from "../../../assets/images/hotel.jpeg";
import HotelCard from "../../common/components/HotelCard";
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
          <p className="fs-5 my-4">
            Compara precios de miles de hoteles, resorts, villas y más en
            segundos.
          </p>
          <SearchBar />
        </div>
      </section>
      <section className="sh-section">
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
          <Row className="g-4">
            {hotels.map((h, i) => (
              <Col md={6} lg={3} key={i}>
                <HotelCard {...h} image={hotel} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <section className="sh-section bg-white">
        <Container>
          <h2>Destinos de tendencia</h2>
          <p className="text-muted">
            Explora los lugares más populares para tu próxima aventura
          </p>
          <Row className="g-4">
            {[
              "Cancún, México",
              "Santorini, Grecia",
              "Tokio, Japón",
              "Zermatt, Suiza",
            ].map((x, i) => (
              <Col md={3} key={i}>
                <div
                  className="sh-placeholder rounded-3"
                  style={{ height: 220 }}
                >
                  <h4>{x}</h4>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <section className="sh-section">
        <Container>
          <h2>Lo que dicen nuestros viajeros</h2>
          <Row className="g-4 mt-2">
            {[
              "Excelente servicio y alojamientos increíbles.",
              "Encontré el hotel perfecto para mis vacaciones.",
              "Reservar fue muy sencillo y rápido.",
            ].map((x, i) => (
              <Col md={4} key={i}>
                <div className="bg-white p-4 rounded-3 shadow-sm">
                  <div className="text-warning">★★★★★</div>
                  <p className="mt-3">“{x}”</p>
                  <strong>
                    {["Laura Martínez", "Pedro Gómez", "Sofía Ramírez"][i]}
                  </strong>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </PublicLayout>
  );
}

// const HomePage = () => {
//   return (
//     <div>HomePage</div>
//   )
// }

// export default HomePage