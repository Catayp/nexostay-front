import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Link } from "react-router";
import ClientLayout from "../layouts/ClientLayout";
import "../styles/RequestOwnerPage.css";

const RequestOwnerPage = () => (
  <ClientLayout>
    <div className="sh-owner-request">
      <nav className="sh-owner-breadcrumb" aria-label="Ruta de navegación">
        <Link to="/cliente/perfil">Mi perfil</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Ser propietario</span>
      </nav>

      <header className="sh-owner-banner">
        <p>DA EL SIGUIENTE PASO EN STAYHUB</p>
        <h1>Solicita ser propietario de un hotel</h1>
        <span>Cuéntanos sobre tu hotel y el perfil que quieres gestionar.</span>
      </header>

      <Card className="sh-owner-form-card">
        <Form>
          <section className="sh-owner-form-section">
            <h2>1. Datos del solicitante</h2>
            <p>
              Información de tu perfil de cliente. Los campos con * son
              obligatorios.
            </p>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group controlId="ownerApplicantName">
                  <Form.Label>Nombre completo *</Form.Label>
                  <Form.Control defaultValue="Juan Pérez" readOnly />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="ownerApplicantEmail">
                  <Form.Label>Correo electrónico *</Form.Label>
                  <Form.Control
                    type="email"
                    defaultValue="juan.perez@example.com"
                    readOnly
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="ownerApplicantPhone">
                  <Form.Label>Teléfono de contacto *</Form.Label>
                  <Form.Control defaultValue="+34 612 345 678" readOnly />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="ownerApplicantId">
                  <Form.Label>DNI / Pasaporte *</Form.Label>
                  <Form.Control defaultValue="12345678-2" readOnly />
                </Form.Group>
              </Col>
            </Row>
          </section>

          <section className="sh-owner-form-section">
            <h2>2. Información del hotel</h2>
            <p>Indica qué hotel deseas gestionar como propietario.</p>
            <Row className="g-3">
              <Col xs={12}>
                <Form.Group controlId="ownerHotelName">
                  <Form.Label>Nombre del hotel *</Form.Label>
                  <Form.Control
                    placeholder="Escribe el nombre comercial"
                    readOnly
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="ownerHotelCountry">
                  <Form.Label>País *</Form.Label>
                  <Form.Control placeholder="Escribe el país" readOnly />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="ownerHotelCity">
                  <Form.Label>Ciudad *</Form.Label>
                  <Form.Control placeholder="Escribe la ciudad" readOnly />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="ownerHotelAddress">
                  <Form.Label>Dirección del hotel *</Form.Label>
                  <Form.Control
                    placeholder="Calle, número y código postal"
                    readOnly
                  />
                </Form.Group>
              </Col>
              <Col xs={12}>
                <Form.Group controlId="ownerHotelWebsite">
                  <Form.Label>Sitio web (opcional)</Form.Label>
                  <Form.Control
                    type="url"
                    placeholder="https://"
                    readOnly
                  />
                </Form.Group>
              </Col>
            </Row>
          </section>

          <section className="sh-owner-form-section">
            <h2>3. Detalles de la solicitud</h2>
            <p>Cuéntanos sobre tu hotel (opcional).</p>
            <Form.Group controlId="ownerRequestDetails">
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Describe tu relación con el hotel y qué te gustaría gestionar en StayHub."
                readOnly
              />
            </Form.Group>

            <div className="sh-owner-document">
              <div>
                <strong>Documento de respaldo (opcional)</strong>
                <span>Adjunta información que respalde tu solicitud.</span>
              </div>
              <Button variant="outline-primary" type="button">
                Adjuntar
              </Button>
            </div>

            <Form.Check
              className="sh-owner-declaration"
              type="checkbox"
              disabled
              label="Declaro que la información es correcta y que soy propietario o tengo autorización para representar al hotel."
            />
          </section>

          <div className="sh-owner-form-actions">
            <Button as={Link} to="/cliente/perfil" variant="outline-secondary">
              Cancelar
            </Button>
            <Button type="button">Enviar solicitud</Button>
          </div>
        </Form>
      </Card>
    </div>
  </ClientLayout>
);

export default RequestOwnerPage;
