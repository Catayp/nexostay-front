import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Link, useParams } from "react-router";
import hotelImage from "../../../assets/images/hotel.jpeg";
import PageHeader from "../../common/components/PageHeader";
import OwnerLayout from "../layouts/OwnerLayout";
import { ownerServices } from "../data/ownerData";
import "../styles/OwnerEntityPages.css";

const ServiceDetailPage = () => {
  const { id } = useParams();
  const service =
    ownerServices.find((item) => item.id === id) || ownerServices[0];

  return (
    <OwnerLayout>
      <PageHeader
        title="Detalle del servicio"
        subtitle="Gestiona y edita la información, disponibilidad y precios del servicio."
        action={
          <Button
            as={Link}
            to="/propietario/servicios"
            variant="outline-secondary"
          >
            ← Volver
          </Button>
        }
      />
      <Row className="g-4">
        <Col lg={8}>
          <Card className="sh-owner-entity-card">
            <h2>Información del servicio</h2>
            <Row className="g-3">
              <Col xs={12}>
                <Form.Group controlId="serviceDetailName">
                  <Form.Label>Nombre del servicio</Form.Label>
                  <Form.Control value={service.name} readOnly />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="serviceDetailCategory">
                  <Form.Label>Categoría</Form.Label>
                  <Form.Control value={service.category} readOnly />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="serviceDetailStatus">
                  <Form.Label>Estado</Form.Label>
                  <Form.Control value={service.status} readOnly />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="serviceDetailDescription">
                  <Form.Label>Descripción</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={service.description}
                    readOnly
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="serviceDetailPrice">
                  <Form.Label>Precio (USD)</Form.Label>
                  <Form.Control value={service.price} readOnly />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="serviceDetailDuration">
                  <Form.Label>Duración</Form.Label>
                  <Form.Control value={service.duration} readOnly />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="serviceDetailCapacity">
                  <Form.Label>Capacidad máx.</Form.Label>
                  <Form.Control value={service.capacity} readOnly />
                </Form.Group>
              </Col>
            </Row>
            <div className="sh-owner-entity-actions justify-content-start">
              <Button type="button">Guardar cambios</Button>
              <Button variant="outline-danger" type="button">
                Eliminar servicio
              </Button>
            </div>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="sh-owner-entity-card sh-owner-gallery">
            <h2>Galería de imágenes</h2>
            <img
              className="sh-owner-service-photo"
              src={hotelImage}
              alt={`Imagen de ${service.name}`}
            />
            <Button variant="outline-primary" type="button">
              Subir nueva foto
            </Button>
            <small className="text-muted">
              Formatos admitidos: JPG, PNG (máx. 5 MB)
            </small>
          </Card>

          <Card className="sh-owner-entity-card sh-owner-service-summary">
            <h2>Resumen de Reservas</h2>
            <div>
              <span>Reservas activas hoy</span>
              <strong>8 servicios</strong>
            </div>
            <div>
              <span>Ganancias estimadas este mes</span>
              <strong>$1,360 USD</strong>
            </div>
          </Card>
        </Col>
      </Row>
    </OwnerLayout>
  );
};

export default ServiceDetailPage;
