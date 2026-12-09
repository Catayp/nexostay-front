import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import PublicLayout from "../layouts/PublicLayout";
import SearchBar from "../components/SearchBar";

// import HotelCard from "../../common/components/HotelCard";
import { hotels } from "../../../data/hotels";
import hotel from "../../../assets/images/hotel.jpeg";
import { Link } from "react-router";
export default function SearchPage() {
  return (
    <PublicLayout>
      <Container className="py-4">
        <p className="text-muted small">Inicio › Resultados › Cancún, México</p>
        <div className="mb-4">
          <SearchBar />
        </div>
        <Row className="g-4">
          <Col lg={3}>
            <div className="sh-filter">
              <h5>Filtros</h5>
              <hr />
              <strong>Precio por noche</strong>
              <Form.Range className="mt-3" />
              <p className="small text-muted">$50 - $500+</p>
              <hr />
              <strong>Calificación</strong>
              {["5 estrellas", "4 estrellas", "3 estrellas", "2 estrellas"].map(
                (x) => (
                  <Form.Check key={x} label={x} className="mt-2" />
                ),
              )}
              <hr />
              <strong>Servicios</strong>
              {[
                "WiFi gratis",
                "Piscina",
                "Estacionamiento",
                "Desayuno incluido",
                "Spa",
              ].map((x) => (
                <Form.Check key={x} label={x} className="mt-2" />
              ))}
            </div>
          </Col>
          <Col lg={9}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h3>Resultados en Cancún</h3>
                <small className="text-muted">
                  124 alojamientos encontrados
                </small>
              </div>
              <Form.Select
                style={{ maxWidth: 220 }}
                defaultValue="Recomendados"
              >
                <option>Recomendados</option>
              </Form.Select>
            </div>
            {hotels.map((h, i) => (
              <Card className="mb-3" key={i}>
                <Row className="g-0">
                  <Col md={4}>
                    <img
                      src={hotel}
                      alt={h.name}
                      style={{ width: "100%", height: 205, objectFit: "cover" }}
                    />
                  </Col>
                  <Col md={8}>
                    <Card.Body>
                      <div className="d-flex justify-content-between">
                        <div>
                          <h5>{h.name}</h5>
                          <p className="text-muted small">⌖ {h.location}</p>
                          <span className="text-warning">★★★★★</span>
                          <p className="small text-muted mt-2">
                            WiFi gratis · Piscina · Desayuno incluido
                          </p>
                        </div>
                        <div className="text-end">
                          <span className="badge bg-success">
                            9.4 Excelente
                          </span>
                          <div className="mt-4 fw-bold fs-4">{h.price}</div>
                          <small className="text-muted">por noche</small>
                          <div>
                            <Link to={`/hotel/${h.name}`} className="text-decoration-none">
                              <Button size="sm" className="mt-2">
                                Ver disponibilidad
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </Card.Body>
                  </Col>
                </Row>
              </Card>
            ))}
          </Col>
        </Row>
      </Container>
    </PublicLayout>
  );
}


// import ModulePage from "../../common/components/ModulePage"

// const SearchPage = () => (
//   <ModulePage module="Público" title="Buscar hoteles" />
// )

// export default SearchPage
