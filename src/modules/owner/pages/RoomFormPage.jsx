import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Link } from "react-router";
import OwnerLayout from "../layouts/OwnerLayout";
import PageHeader from "../../common/components/PageHeader";
import "../styles/OwnerEntityPages.css";

const amenities = [
  "Aire acondicionado",
  "Wi-Fi Premium",
  "Mini Bar Privado",
  "TV LCD 55 pulgadas",
  "Balcón exterior",
  "Caja de seguridad",
];

const RoomFormPage = () => (
  <OwnerLayout>
    <PageHeader
      title="Agregar nueva habitación"
      subtitle="Registra una nueva habitación disponible para reservas."
    />
    <Card className="sh-owner-entity-card">
      <h2>Detalles e inventario de la habitación</h2>
      <Row className="g-3">
        <Col md={6}>
          <Form.Group controlId="roomName">
            <Form.Label>Nombre comercial de la habitación</Form.Label>
            <Form.Control placeholder="Ej. Suite Premium Vista al Parque" readOnly />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="roomType">
            <Form.Label>Tipo de habitación</Form.Label>
            <Form.Select defaultValue="" disabled>
              <option value="">Selecciona un tipo</option>
              <option>Suite Ejecutiva</option>
              <option>Habitación Estándar</option>
              <option>Habitación Familiar</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="roomCapacity">
            <Form.Label>Capacidad máxima</Form.Label>
            <Form.Control placeholder="2 adultos" readOnly />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="roomBed">
            <Form.Label>Tipo de cama</Form.Label>
            <Form.Select defaultValue="" disabled>
              <option value="">Selecciona una cama</option>
              <option>King Size</option>
              <option>Queen Size</option>
              <option>Dos camas individuales</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="roomPrice">
            <Form.Label>Precio base por noche ($ USD)</Form.Label>
            <Form.Control placeholder="190" readOnly />
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId="roomDescription">
            <Form.Label>Descripción de la habitación</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Describe los aspectos especiales de este tipo de habitación..."
              readOnly
            />
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Label>Foto representativa</Form.Label>
          <div className="sh-owner-upload">
            <strong>＋</strong>
            <span>Arrastra o haz clic para subir una imagen</span>
            <small>Formatos admitidos: PNG, JPG (recomendado: 1:1)</small>
          </div>
        </Col>
      </Row>

      <div className="sh-owner-amenities">
        <Form.Label>Comodidades incluidas</Form.Label>
        <Row>
          {amenities.map((amenity, index) => (
            <Col sm={6} md={4} key={amenity}>
              <Form.Check
                type="checkbox"
                label={amenity}
                disabled
                defaultChecked={[0, 1, 3, 5].includes(index)}
              />
            </Col>
          ))}
        </Row>
      </div>

      <div className="sh-owner-entity-actions justify-content-start">
        <Button type="button">Guardar habitación</Button>
        <Button
          as={Link}
          to="/propietario/habitaciones"
          variant="outline-secondary"
        >
          Cancelar
        </Button>
      </div>
    </Card>
  </OwnerLayout>
);

export default RoomFormPage;
