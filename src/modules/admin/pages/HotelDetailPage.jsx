import "../styles/HotelDetailPage.css";
import { Card, Row, Col, Button } from "react-bootstrap";
import AdminLayout from "../layouts/AdminLayout";
import PageHeader from "../../common/components/PageHeader";
export default function HotelDetailPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Grand Marina Resort & Spa"
        subtitle="Detalles y moderación del alojamiento"
        action={
          <>
            <Button variant="outline-danger" className="me-2">
              Suspender
            </Button>
            <Button>Aprobar hotel</Button>
          </>
        }
      />
      <Row className="g-4">
        <Col lg={8}>
          <Card className="p-4 mb-4">
            <h5>Información general</h5>
            <hr />
            <p>
              <strong>Nombre:</strong> Grand Marina Resort & Spa
            </p>
            <p>
              <strong>Ubicación:</strong> Cancún, México
            </p>
            <p>
              <strong>Descripción:</strong> Resort de lujo con vista al mar y
              servicios premium.
            </p>
            <p>
              <strong>Estado:</strong> Activo
            </p>
          </Card>
          <Card className="p-4">
            <h5>Descripción del alojamiento</h5>
            <p className="text-muted">
              Hotel de categoría superior con habitaciones y suites,
              restaurante, piscina y spa.
            </p>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="p-4">
            <h5>Datos del propietario</h5>
            <hr />
            <p>María López</p>
            <p className="text-muted">propietario@stayhub.com</p>
            <h6>Documentación</h6>
            <p>Registro hotelero · Verificado</p>
          </Card>
        </Col>
      </Row>
    </AdminLayout>
  );
}
