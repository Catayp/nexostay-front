import "../styles/client.css";
import PublicLayout from "../../public/layouts/PublicLayout";
import { Container, Row, Col, Card } from "react-bootstrap";
import { NavLink } from "react-router";
export default function ClientLayout({ children }) {
  return (
    <PublicLayout>
      <Container className="sh-client-content">
        <Row className="g-4">
          <Col lg={3}>
            <Card className="p-3">
              <div className="text-center py-3">
                <div
                  className="rounded-circle bg-light mx-auto d-grid"
                  style={{
                    width: 70,
                    height: 70,
                    placeItems: "center",
                    fontSize: 30,
                  }}
                >
                  👤
                </div>
                <h6 className="mt-3 mb-0">Juan Pérez</h6>
                <small className="text-muted">Miembro desde 2023</small>
              </div>
              <div className="sh-profile-nav">
                {[
                  ["/cliente/perfil", "Editar perfil"],
                  ["/cliente/reservas", "Mis reservas"],
                  ["/cliente/favoritos", "Favoritos"],
                  ["/cliente/perfil", "Métodos de pago"],
                  ["/cliente/solicitar-propietario", "Ser propietario"],
                ].map(([url, text], i) => (
                  <NavLink end={i === 0} to={url} key={i}>
                    {text}
                  </NavLink>
                ))}
              </div>
            </Card>
            <Card className="sh-client-account-card">
              <small>TU CUENTA ACTUAL</small>
              <strong>Cliente</strong>
              <p>Solicita acceso al perfil de propietario de un hotel.</p>
            </Card>
          </Col>
          <Col lg={9}>{children}</Col>
        </Row>
      </Container>
    </PublicLayout>
  );
}
