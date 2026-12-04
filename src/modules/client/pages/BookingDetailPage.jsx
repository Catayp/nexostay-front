import "../styles/BookingDetailPage.css";
import { Row, Col, Card, Button } from "react-bootstrap";
import ClientLayout from "../layouts/ClientLayout";
import PageHeader from "../../common/components/PageHeader";
import StatusBadge from "../../common/components/StatusBadge";
export default function BookingDetailPage() {
  return (
    <ClientLayout>
      <PageHeader
        title="Detalle de Reserva"
        subtitle="Código de reserva: SH-8921"
        action={<StatusBadge value="Confirmada" />}
      />
      <Row className="g-4">
        <Col lg={8}>
          <Card className="p-4 mb-3">
            <h5>Información del alojamiento</h5>
            <hr />
            <h6>Grand Marina Resort & Spa</h6>
            <p className="text-muted">Cancún, México · Habitación Deluxe</p>
            <Row>
              <Col>
                <strong>Check-in</strong>
                <p>12 Oct 2026</p>
              </Col>
              <Col>
                <strong>Check-out</strong>
                <p>15 Oct 2026</p>
              </Col>
              <Col>
                <strong>Huéspedes</strong>
                <p>2 adultos</p>
              </Col>
            </Row>
          </Card>
          <Card className="p-4">
            <h5>Información del huésped</h5>
            <p>Juan Pérez · juan@email.com</p>
            <Button variant="outline-danger">Cancelar reserva</Button>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="p-4">
            <h5>Resumen de pago</h5>
            <hr />
            <p>
              3 noches × $189 <span className="float-end">$567</span>
            </p>
            <p>
              Impuestos <span className="float-end">$0</span>
            </p>
            <hr />
            <h4>
              Total <span className="float-end">$567</span>
            </h4>
            <Button className="mt-3">Descargar comprobante</Button>
          </Card>
        </Col>
      </Row>
    </ClientLayout>
  );
}

// import ModulePage from "../../common/components/ModulePage"

// const BookingDetailPage = () => (
//   <ModulePage module="Cliente" title="Detalle de la reserva" />
// )

// export default BookingDetailPage
