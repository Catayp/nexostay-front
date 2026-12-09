import { Container, Row, Col, Card, Button } from "react-bootstrap";
import PublicLayout from "../layouts/PublicLayout";
import hotel from "../../../assets/images/hotel.jpeg";
import { Link } from "react-router";

export default function HotelDetailPage() {
  return (
    <PublicLayout>
      <Container className="py-5">
        <p className="text-muted small">
          Inicio › Hoteles › Grand Marina Resort & Spa
        </p>
        <div className="d-flex justify-content-between">
          <div>
            <h2>Grand Marina Resort & Spa</h2>
            <p className="text-muted">
              ⌖ Km 14.5 Zona Hotelera, Cancún, México
            </p>
          </div>
          <Button variant="outline-primary">♡ Guardar</Button>
        </div>
        <Row className="g-2 mb-4">
          <Col md={7}>
            <img
              src={hotel}
              alt="Hotel"
              style={{
                width: "100%",
                height: 355,
                objectFit: "cover",
                borderRadius: 12,
              }}
            />
          </Col>
          <Col md={5}>
            <Row className="g-2">
              {[1, 2, 3, 4].map((x) => (
                <Col xs={6} key={x}>
                  <img
                    src={hotel}
                    alt="Habitación"
                    style={{
                      width: "100%",
                      height: 173,
                      objectFit: "cover",
                      borderRadius: 10,
                    }}
                  />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
        <Row className="g-4">
          <Col lg={8}>
            <Card className="p-4 mb-4">
              <h4>Sobre el alojamiento</h4>
              <p className="text-muted">
                Disfruta de una estancia inolvidable en Grand Marina Resort &
                Spa, con vistas espectaculares, instalaciones modernas y una
                ubicación privilegiada frente al mar.
              </p>
              <h5>Servicios más populares</h5>
              <div className="sh-pills">
                {[
                  "WiFi gratis",
                  "Piscina",
                  "Spa",
                  "Restaurante",
                  "Estacionamiento",
                  "Gimnasio",
                ].map((x) => (
                  <span key={x}>✓ {x}</span>
                ))}
              </div>
            </Card>
            <Card className="p-4">
              <h4>Habitaciones disponibles</h4>
              {["Habitación Deluxe", "Suite con vista al mar"].map((x) => (
                <div
                  className="border rounded p-3 mt-3 d-flex justify-content-between"
                  key={x}
                >
                  <div>
                    <strong>{x}</strong>
                    <p className="text-muted small mb-0">
                      2 adultos · Cama king · WiFi
                    </p>
                  </div>
                  <Button>Ver disponibilidad</Button>
                </div>
              ))}
            </Card>
          </Col>
          <Col lg={4}>
            <Card className="p-4">
              <div className="text-success fw-bold">★ 4.9 · Excelente</div>
              <hr />
              <h3>
                $189 <small className="text-muted fs-6">/ noche</small>
              </h3>
              <p className="text-muted">Impuestos incluidos</p>
              <Button
                as={Link}
                to="/cliente/hoteles/grand-marina-resort-spa/reservar"
                className="w-100"
              >
                Consultar disponibilidad
              </Button>
            </Card>
            <div className="sh-map mt-4">⌖ Ubicación del hotel</div>
          </Col>
        </Row>
      </Container>
    </PublicLayout>
  );
}


// import ModulePage from "../../common/components/ModulePage"

// const HotelDetailPage = () => (
//   <ModulePage module="Público" title="Detalle del hotel" />
// )

// export default HotelDetailPage
