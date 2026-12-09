import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Link, useParams } from "react-router";
import hotelImage from "../../../assets/images/hotel.jpeg";
import PageHeader from "../../common/components/PageHeader";
import OwnerLayout from "../layouts/OwnerLayout";
import { ownerRooms } from "../data/ownerData";
import "../styles/OwnerEntityPages.css";

const RoomDetailPage = () => {
  const { id } = useParams();
  const room = ownerRooms.find((item) => item.id === id) || ownerRooms[0];

  return (
    <OwnerLayout>
      <PageHeader
        title={room.name}
        subtitle={`${room.hotel} · Habitación ${room.id}`}
        action={
          <div className="d-flex gap-2">
            <Button variant="outline-danger" type="button">
              Eliminar habitación
            </Button>
            <Button type="button">Guardar cambios</Button>
          </div>
        }
      />
      <Row className="g-4">
        <Col lg={8}>
          <Card className="sh-owner-entity-card">
            <h2>Información general</h2>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group controlId="roomDetailName">
                  <Form.Label>Nombre de la habitación</Form.Label>
                  <Form.Control value={room.name} readOnly />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="roomDetailType">
                  <Form.Label>Tipo de habitación</Form.Label>
                  <Form.Control value={room.type} readOnly />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="roomDetailCapacity">
                  <Form.Label>Capacidad (personas)</Form.Label>
                  <Form.Control value={room.capacity} readOnly />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="roomDetailBed">
                  <Form.Label>Tipo de cama</Form.Label>
                  <Form.Control value={room.bed} readOnly />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="roomDetailPrice">
                  <Form.Label>Precio por noche</Form.Label>
                  <Form.Control value={room.price} readOnly />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="roomDetailDescription">
                  <Form.Label>Descripción</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={room.description}
                    readOnly
                  />
                </Form.Group>
              </Col>
            </Row>
            <h2 className="mt-4">Comodidades / Amenities</h2>
            <Row className="g-2">
              {room.amenities.map((amenity) => (
                <Col sm={6} key={amenity}>
                  <Form.Check
                    type="checkbox"
                    label={amenity}
                    disabled
                    defaultChecked
                  />
                </Col>
              ))}
            </Row>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="sh-owner-entity-card sh-owner-gallery">
            <div className="d-flex justify-content-between align-items-center">
              <h2>Galería de fotos</h2>
              <Button variant="outline-primary" size="sm" type="button">
                + Añadir
              </Button>
            </div>
            <img
              className="sh-owner-room-photo"
              src={hotelImage}
              alt={`${room.name} - imagen principal`}
            />
            <Row className="g-2">
              {[1, 2, 3, 4].map((photo) => (
                <Col xs={6} key={photo}>
                  <img
                    className="sh-owner-room-thumb"
                    src={hotelImage}
                    alt={`Vista ${photo} de la habitación`}
                  />
                </Col>
              ))}
            </Row>
            <div className="sh-owner-maintenance">
              <strong>Zona de Peligro</strong>
              <span>
                Al eliminar esta habitación, no se podrá recuperar y se
                cancelarán las reservas pendientes.
              </span>
            </div>
          </Card>
        </Col>
      </Row>
      <Link className="sh-owner-back-link" to="/propietario/habitaciones">
        ← Volver a habitaciones
      </Link>
    </OwnerLayout>
  );
};

export default RoomDetailPage;
