import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link, Navigate, useLocation } from "react-router";
import PublicLayout from "../../public/layouts/PublicLayout";
import "../styles/BookingConfirmationPage.css";

const formatCurrency = (amount) =>
  `${new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)} USD`;

// const paymentMethodLabels = {
//   card: "Tarjeta de crédito / débito",
//   pse: "PSE (Colombia)",
//   nequi: "Nequi",
// };

const BookingConfirmationPage = () => {
  const location = useLocation();
  const { booking, bookingCode } = location.state || {};

  if (!booking || !bookingCode) {
    return <Navigate to="/cliente/reservas" replace />;
  }

  // const receipt = [
  //   "StayHub - Comprobante de reserva (demostración)",
  //   `Código de reserva: ${bookingCode}`,
  //   `Alojamiento: ${booking.hotelName}`,
  //   `Fechas: ${booking.checkIn} - ${booking.checkOut}`,
  //   `Habitación: ${booking.room}`,
  //   `Total: ${formatCurrency(booking.total)}`,
  //   `Método de pago: ${paymentMethodLabels[paymentMethod] || paymentMethod}`,
  //   "No se realizó ningún cobro real.",
  // ].join("\n");

  return (
    <PublicLayout>
      <Container className="sh-confirmation-page">
        <Card className="sh-confirmation-card">
          <div className="sh-confirmation-icon" aria-hidden="true">
            ✓
          </div>
          <h1>¡Reserva Confirmada!</h1>
          <p className="sh-confirmation-subtitle">
            Tu reserva de demostración está lista. No se realizó ningún cobro.
          </p>

          <div className="sh-confirmation-details">
            <Row>
              <Col xs={6}>Código de reserva</Col>
              <Col xs={6} className="text-end sh-confirmation-code">
                {bookingCode}
              </Col>
            </Row>
            <Row>
              <Col xs={6}>Alojamiento</Col>
              <Col xs={6} className="text-end">
                {booking.hotelName}
              </Col>
            </Row>
            <Row>
              <Col xs={6}>Fechas</Col>
              <Col xs={6} className="text-end">
                {booking.checkIn} - {booking.checkOut}
              </Col>
            </Row>
            <Row>
              <Col xs={6}>Habitación</Col>
              <Col xs={6} className="text-end">
                {booking.room}
              </Col>
            </Row>
            <Row className="sh-confirmation-paid">
              <Col xs={6}>Total</Col>
              <Col xs={6} className="text-end">
                {formatCurrency(booking.total)}
              </Col>
            </Row>
          </div>

          <div className="sh-confirmation-actions">
            <Button
              as="a"
              href="#"
              download={`reserva-${bookingCode}.txt`}
              variant="outline-primary"
            >
              Descargar comprobante
            </Button>
            <Button as={Link} to="/cliente/reservas">
              Ver mis reservas
            </Button>
          </div>
        </Card>
      </Container>
    </PublicLayout>
  );
};

export default BookingConfirmationPage;
