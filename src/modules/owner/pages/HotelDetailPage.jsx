import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Link, useParams } from "react-router";
import hotelImage from "../../../assets/images/hotel.jpeg";
import PageHeader from "../../common/components/PageHeader";
import OwnerLayout from "../layouts/OwnerLayout";
import { ownerHotels } from "../data/ownerData";
import "../styles/OwnerEntityPages.css";

const HotelDetailPage = () => {
  const { id } = useParams();
  const hotel = ownerHotels.find((item) => item.id === id) || ownerHotels[0];

  return (
    <OwnerLayout>
      <PageHeader
        title={hotel.name}
        subtitle={`${hotel.location} · Propiedad ID: #${hotel.id}-28492`}
        action={
          <div className="d-flex gap-2">
            <Button variant="outline-danger" type="button">
              Pausar venta
            </Button>
            <Button as={Link} to="/hotel/grand-marina-resort-spa">
              Vista de cliente
            </Button>
          </div>
        }
      />

      <nav className="sh-owner-tabs" aria-label="Secciones del hotel">
        <Link className="active" to={`/propietario/hoteles/${hotel.id}`}>
          Información General
        </Link>
        <Link to="/propietario/habitaciones">Habitaciones</Link>
        <Link to="/propietario/servicios">Servicios</Link>
        <span>Configuración</span>
      </nav>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="sh-owner-entity-card">
            <h2>Datos generales</h2>
            <Row className="g-3">
              <Col xs={12}>
                <Form.Group controlId="hotelDetailName">
                  <Form.Label>Nombre del hotel</Form.Label>
                  <Form.Control value={hotel.name} readOnly />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="hotelDetailDescription">
                  <Form.Label>Descripción del servicio</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={hotel.description}
                    readOnly
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="hotelDetailPhone">
                  <Form.Label>Teléfono de contacto</Form.Label>
                  <Form.Control value={hotel.phone} readOnly />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="hotelDetailWebsite">
                  <Form.Label>Sitio web oficial</Form.Label>
                  <Form.Control value={hotel.website} readOnly />
                </Form.Group>
              </Col>
            </Row>
            <div className="sh-owner-entity-actions justify-content-start">
              <Button type="button">Guardar cambios</Button>
              <Button
                as={Link}
                to="/propietario/hoteles"
                variant="outline-secondary"
              >
                Descartar
              </Button>
            </div>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="sh-owner-entity-card sh-owner-gallery">
            <div className="d-flex justify-content-between align-items-center">
              <h2>Galería de imágenes</h2>
              <Button variant="outline-primary" size="sm" type="button">
                Agregar
              </Button>
            </div>
            {[1, 2, 3].map((photo) => (
              <div className="sh-owner-gallery-item" key={photo}>
                <img src={hotelImage} alt={`Foto ${photo} del hotel`} />
                <div>
                  <strong>Foto {String(photo).padStart(2, "0")}</strong>
                  <span>Subida en octubre de 2026</span>
                </div>
                <button type="button" aria-label={`Eliminar foto ${photo}`}>
                  ×
                </button>
              </div>
            ))}
          </Card>
        </Col>
      </Row>
    </OwnerLayout>
  );
};

export default HotelDetailPage;
