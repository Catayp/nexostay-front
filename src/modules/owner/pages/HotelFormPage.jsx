import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Link } from "react-router";
import OwnerLayout from "../layouts/OwnerLayout";
import PageHeader from "../../common/components/PageHeader";
import "../styles/OwnerEntityPages.css";

const HotelFormPage = () => (
  <OwnerLayout>
    <PageHeader
      title="Registrar nuevo alojamiento"
      subtitle="Completa el formulario para publicar tu hotel en StayHub."
    />

    <div className="sh-owner-stepper" aria-label="Pasos para registrar un hotel">
      {["Datos básicos", "Ubicación", "Fotos", "Servicios"].map(
        (step, index) => (
          <div
            className={`sh-owner-step ${index === 0 ? "active" : ""}`}
            key={step}
          >
            <span>{index + 1}</span>
            <strong>{step}</strong>
          </div>
        ),
      )}
    </div>

    <Card className="sh-owner-entity-card">
      <h2>Paso 1: Información básica del hotel</h2>
      <Row className="g-3">
        <Col md={6}>
          <Form.Group controlId="hotelName">
            <Form.Label>Nombre comercial del hotel</Form.Label>
            <Form.Control placeholder="Ej. Grand Marina Resort" readOnly />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="hotelCategory">
            <Form.Label>Categoría</Form.Label>
            <Form.Select defaultValue="" disabled>
              <option value="">Selecciona una categoría</option>
              <option>Hotel / Resort</option>
              <option>Hostal</option>
              <option>Apartamento</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId="hotelDescription">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Describe los aspectos más destacados de la propiedad, habitaciones, vistas y experiencia del huésped..."
              readOnly
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="hotelStars">
            <Form.Label>Clasificación de estrellas</Form.Label>
            <Form.Select defaultValue="" disabled>
              <option value="">Selecciona la clasificación</option>
              {[1, 2, 3, 4, 5].map((stars) => (
                <option key={stars}>
                  {stars} {stars === 1 ? "estrella" : "estrellas"}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="hotelAddress">
            <Form.Label>Dirección física</Form.Label>
            <Form.Control placeholder="Av. de la Riviera, Km 15.5" readOnly />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="hotelCity">
            <Form.Label>Ciudad / Destino</Form.Label>
            <Form.Control placeholder="Cancún, México" readOnly />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="hotelPhone">
            <Form.Label>Teléfono de contacto</Form.Label>
            <Form.Control placeholder="+52 998 123 4567" readOnly />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="hotelEmail">
            <Form.Label>Email administrativo</Form.Label>
            <Form.Control
              type="email"
              placeholder="manager@grandmarina.com"
              readOnly
            />
          </Form.Group>
        </Col>
      </Row>

      <div className="sh-owner-entity-actions">
        <Button
          as={Link}
          to="/propietario/hoteles"
          variant="outline-secondary"
        >
          Atrás
        </Button>
        <Button type="button">Siguiente paso</Button>
      </div>
    </Card>
  </OwnerLayout>
);

export default HotelFormPage;
