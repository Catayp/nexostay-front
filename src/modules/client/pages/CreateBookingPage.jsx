import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { useNavigate, useParams } from "react-router";
import hotelImage from "../../../assets/images/hotel.jpeg";
import { hotels } from "../../../data/hotels";
import PublicLayout from "../../public/layouts/PublicLayout";
import "../styles/CreateBookingPage.css";

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount) + " USD";

const formatDate = (date) => {
  const formatted = new Intl.DateTimeFormat("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};

const CreateBookingPage = () => {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const selectedHotel =
    hotels.find((item) => slugify(item.name) === hotelId) || hotels[0];
  const pricePerNight = Number(selectedHotel.price.replace(/[^\d.]/g, ""));
  const nights = 6;
  const subtotal = pricePerNight * nights;
  const taxes = subtotal * 0.16;
  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + 7);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkOut.getDate() + nights);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    navigate(`/cliente/hoteles/${hotelId}/pago`, {
      state: {
        booking: {
          hotelId,
          hotelName: selectedHotel.name,
          location: selectedHotel.location,
          checkIn: formatDate(checkIn),
          checkOut: formatDate(checkOut),
          room: "Deluxe King Vista al Mar",
          nights,
          pricePerNight,
          subtotal,
          taxes,
          total: subtotal + taxes,
          guestName: formData.get("guestName"),
          guestEmail: formData.get("guestEmail"),
          guestPhone: formData.get("guestPhone"),
          specialRequests: formData.get("specialRequests"),
        },
      },
    });
  };

  return (
    <PublicLayout>
      <Container className="sh-booking-page">
        <Row className="g-4 align-items-start">
          <Col lg={5}>
            <Card className="sh-booking-card sh-booking-summary">
              <h1>Detalles de tu estadía</h1>
              <div className="sh-booking-hotel">
                <img src={hotelImage} alt={selectedHotel.name} />
                <div>
                  <h2>{selectedHotel.name}</h2>
                  <p>⌖ {selectedHotel.location}</p>
                </div>
              </div>

              <div className="sh-booking-details">
                <div>
                  <span>Check-in</span>
                  <strong>{formatDate(checkIn)}</strong>
                </div>
                <div>
                  <span>Check-out</span>
                  <strong>{formatDate(checkOut)}</strong>
                </div>
                <div>
                  <span>Habitación</span>
                  <strong>Deluxe King Vista al Mar</strong>
                </div>
                <div>
                  <span>Duración</span>
                  <strong>{nights} noches</strong>
                </div>
              </div>

              <div className="sh-booking-pricing">
                <div>
                  <span>
                    {formatCurrency(pricePerNight)} × {nights} noches
                  </span>
                  <strong>{formatCurrency(subtotal)}</strong>
                </div>
                <div>
                  <span>Impuestos y cargos (16%)</span>
                  <strong>{formatCurrency(taxes)}</strong>
                </div>
              </div>

              <div className="sh-booking-total">
                <strong>Precio Total</strong>
                <strong>{formatCurrency(subtotal + taxes)}</strong>
              </div>
            </Card>
          </Col>

          <Col lg={7}>
            <Card className="sh-booking-card sh-booking-form-card">
              <h2>Datos del Huésped Principal</h2>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="guestName">
                  <Form.Label>Nombre completo</Form.Label>
                  <Form.Control
                    type="text"
                    name="guestName"
                    defaultValue="Juan Pérez"
                    autoComplete="name"
                    required
                  />
                </Form.Group>

                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group controlId="guestEmail">
                      <Form.Label>Correo electrónico</Form.Label>
                      <Form.Control
                        type="email"
                        name="guestEmail"
                        defaultValue="juan.perez@example.com"
                        autoComplete="email"
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="guestPhone">
                      <Form.Label>Teléfono de contacto</Form.Label>
                      <Form.Control
                        type="tel"
                        name="guestPhone"
                        defaultValue="+34 612 345 678"
                        autoComplete="tel"
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mt-3" controlId="specialRequests">
                  <Form.Label>Peticiones especiales (Opcional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="specialRequests"
                    rows={4}
                    placeholder="Ej: Camas separadas, check-in tardío, alergias alimenticias..."
                  />
                </Form.Group>

                <div className="sh-booking-submit">
                  <p>
                    Al hacer clic en el botón de abajo, aceptas nuestras
                    políticas de reserva y términos de cancelación.
                  </p>
                  <Button type="submit">Continuar al pago</Button>
                </div>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </PublicLayout>
  );
};

export default CreateBookingPage;
