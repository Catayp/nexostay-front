import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Link } from "react-router";
import OwnerLayout from "../layouts/OwnerLayout";
import PageHeader from "../../common/components/PageHeader";
import "../styles/OwnerEntityPages.css";

const inclusions = [
  "Bebida de cortesía",
  "Equipamiento necesario",
  "Transporte de ida y vuelta",
];

const ServiceFormPage = () => (
  <OwnerLayout>
    <PageHeader
      title="Crear nuevo servicio"
      subtitle="Añade experiencias, masajes, traslados u otros servicios para tus huéspedes."
    />
    <Row className="g-4">
      <Col lg={8}>
        <Card className="sh-owner-entity-card">
          <h2>Detalles del nuevo servicio adicional</h2>
          <Row className="g-3">
            <Col xs={12}>
              <Form.Group controlId="serviceName">
                <Form.Label>Nombre del servicio</Form.Label>
                <Form.Control
                  placeholder="Ej. Traslado privado al aeropuerto"
                  readOnly
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="serviceCategory">
                <Form.Label>Categoría del servicio</Form.Label>
                <Form.Select defaultValue="" disabled>
                  <option value="">Seleccionar categoría</option>
                  <option>Spa / Wellness</option>
                  <option>Gastronomía</option>
                  <option>Transporte</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="serviceAvailability">
                <Form.Label>Disponibilidad de cupos</Form.Label>
                <Form.Control placeholder="Ej. Bajo reserva previa" readOnly />
              </Form.Group>
            </Col>
            <Col xs={12}>
              <Form.Group controlId="serviceDescription">
                <Form.Label>Descripción detallada</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Describe los beneficios, qué incluye, políticas de cancelación y detalles clave del servicio..."
                  readOnly
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="servicePrice">
                <Form.Label>Precio base por persona (USD)</Form.Label>
                <Form.Control placeholder="$ 0.00" readOnly />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="serviceDuration">
                <Form.Label>Duración aproximada</Form.Label>
                <Form.Control placeholder="Ej. 2 horas" readOnly />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group controlId="serviceCapacity">
                <Form.Label>Capacidad máxima diaria</Form.Label>
                <Form.Control placeholder="Ej. 10 personas" readOnly />
              </Form.Group>
            </Col>
          </Row>

          <div className="sh-owner-amenities">
            <Form.Label>¿Qué incluye el servicio?</Form.Label>
            <Row className="g-2">
              {inclusions.map((item, index) => (
                <Col md={4} key={item}>
                  <Form.Check
                    type="checkbox"
                    label={item}
                    disabled
                    defaultChecked={index < 2}
                  />
                </Col>
              ))}
            </Row>
          </div>

          <div className="sh-owner-entity-actions justify-content-start">
            <Button type="button">Crear servicio</Button>
            <Button
              as={Link}
              to="/propietario/servicios"
              variant="outline-secondary"
            >
              Cancelar
            </Button>
          </div>
        </Card>
      </Col>

      <Col lg={4}>
        <Card className="sh-owner-entity-card sh-owner-image-upload-card">
          <h2>Imágenes del servicio</h2>
          <div className="sh-owner-upload sh-owner-upload-large">
            <strong>▧</strong>
            <span>Arrastra y suelta tus fotos aquí o haz clic para elegir archivos</span>
            <small>
              • Sube fotos nítidas con buena iluminación
              <br />• Puedes seleccionar varias imágenes en una sola sesión
            </small>
          </div>
        </Card>
      </Col>
    </Row>
  </OwnerLayout>
);

export default ServiceFormPage;
