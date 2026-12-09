import { useState } from "react";
import {
  Button,
  ButtonGroup,
  Card,
  Col,
  Container,
  Form,
  Row,
  ToggleButton,
} from "react-bootstrap";
import { Navigate, useLocation, useNavigate, useParams } from "react-router";
import hotelImage from "../../../assets/images/hotel.jpeg";
import PublicLayout from "../../public/layouts/PublicLayout";
import "../styles/BookingPaymentPage.css";

const paymentMethods = [
  { value: "card", label: "Tarjeta Crédito / Débito" },
  { value: "pse", label: "PSE (Colombia)" },
  { value: "nequi", label: "Nequi" },
];

const formatCurrency = (amount) =>
  `${new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)} USD`;

const BookingPaymentPage = () => {
  const { hotelId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;
  const [paymentMethod, setPaymentMethod] = useState("card");

  if (!booking) {
    return (
      <Navigate
        to={`/cliente/hoteles/${hotelId}/reservar`}
        replace
      />
    );
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const bookingCode = `STAY-${Date.now().toString().slice(-6)}-MX`;

    navigate("/cliente/reservas/confirmacion", {
      state: { booking, bookingCode, paymentMethod },
    });
  };

  return (
    <PublicLayout>
      <Container className="sh-payment-page">
        <Row className="g-4 align-items-start">
          <Col lg={8}>
            <Card className="sh-payment-card">
              <h1>Método de Pago</h1>
              <p className="sh-payment-description">
                Selecciona el método de pago para continuar con tu reserva.
              </p>

              <Form onSubmit={handleSubmit}>
                <ButtonGroup
                  className="sh-payment-methods"
                  role="group"
                  aria-label="Método de pago"
                >
                  {paymentMethods.map((method) => (
                    <ToggleButton
                      key={method.value}
                      id={`payment-${method.value}`}
                      type="radio"
                      variant="outline-primary"
                      name="paymentMethod"
                      value={method.value}
                      checked={paymentMethod === method.value}
                      onChange={(event) =>
                        setPaymentMethod(event.currentTarget.value)
                      }
                    >
                      {method.label}
                    </ToggleButton>
                  ))}
                </ButtonGroup>

                {paymentMethod === "card" && (
                  <>
                    <Form.Group className="mb-3" controlId="cardHolder">
                      <Form.Label>Nombre del titular</Form.Label>
                      <Form.Control
                        type="text"
                        name="cardHolder"
                        autoComplete="cc-name"
                        defaultValue={booking.guestName}
                        required
                      />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="cardNumber">
                      <Form.Label>Número de tarjeta</Form.Label>
                      <Form.Control
                        type="text"
                        name="cardNumber"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        placeholder="0000 0000 0000 0000"
                        pattern="[0-9 ]{16,19}"
                        maxLength={19}
                        defaultValue="1111 1111 1111 1111"
                        required
                      />
                    </Form.Group>
                    <Row className="g-3">
                      <Col sm={6}>
                        <Form.Group controlId="cardExpiry">
                          <Form.Label>Fecha de vencimiento</Form.Label>
                          <Form.Control
                            type="text"
                            name="cardExpiry"
                            autoComplete="cc-exp"
                            placeholder="MM/AA"
                            pattern="(0[1-9]|1[0-2])\/[0-9]{2}"
                            maxLength={5}
                            defaultValue="12/27"
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={6}>
                        <Form.Group controlId="cardCvv">
                          <Form.Label>Código CVV</Form.Label>
                          <Form.Control
                            type="password"
                            name="cardCvv"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            placeholder="•••"
                            pattern="[0-9]{3,4}"
                            maxLength={4}
                            defaultValue="123"
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                  </>
                )}

                {paymentMethod === "pse" && (
                  <>
                    <Form.Group className="mb-3" controlId="pseName">
                      <Form.Label>Nombre del titular</Form.Label>
                      <Form.Control
                        type="text"
                        name="pseName"
                        autoComplete="name"
                        defaultValue={booking.guestName}
                        required
                      />
                    </Form.Group>
                    <Form.Group controlId="pseBank">
                      <Form.Label>Banco</Form.Label>
                      <Form.Select name="pseBank" defaultValue="" required>
                        <option value="" disabled>
                          Selecciona tu banco
                        </option>
                        <option value="bancolombia">Bancolombia</option>
                        <option value="davivienda">Davivienda</option>
                        <option value="bbva">BBVA Colombia</option>
                        <option value="other">Otro banco</option>
                      </Form.Select>
                    </Form.Group>
                  </>
                )}

                {paymentMethod === "nequi" && (
                  <Form.Group controlId="nequiPhone">
                    <Form.Label>Número de celular asociado a Nequi</Form.Label>
                    <Form.Control
                      type="tel"
                      name="nequiPhone"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="300 000 0000"
                      pattern="[0-9 +()-]{7,20}"
                      required
                    />
                  </Form.Group>
                )}

                <p className="sh-payment-demo-note" role="note">
                  Esta es una demostración: no se realizará ningún cobro y los
                  datos de pago no se enviarán ni guardarán. No ingreses datos
                  de una tarjeta real.
                </p>

                <div className="sh-payment-footer">
                  <div className="sh-payment-trust">
                    <span>🔒 Pago seguro SSL</span>
                    <span>✓ Garantía StayHub</span>
                  </div>
                  <Button type="submit">Pagar ahora</Button>
                </div>
              </Form>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="sh-payment-card sh-payment-summary">
              <h2>Resumen de Compra</h2>
              <div className="sh-payment-hotel">
                <img src={hotelImage} alt={booking.hotelName} />
                <div>
                  <strong>{booking.hotelName}</strong>
                  <span>{booking.room}</span>
                </div>
              </div>
              <div className="sh-payment-line">
                <span>{booking.nights} noches de estancia</span>
                <strong>{formatCurrency(booking.subtotal)}</strong>
              </div>
              <div className="sh-payment-line">
                <span>Impuestos (16%)</span>
                <strong>{formatCurrency(booking.taxes)}</strong>
              </div>
              <div className="sh-payment-total">
                <strong>Precio Total</strong>
                <strong>{formatCurrency(booking.total)}</strong>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </PublicLayout>
  );
};

export default BookingPaymentPage;
