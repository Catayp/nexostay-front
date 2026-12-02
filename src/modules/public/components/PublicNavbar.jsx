import { Container, Navbar, Nav, Button } from "react-bootstrap";
import { Link, NavLink } from "react-router";
import Brand from "../../common/components/Brand";
export default function PublicNavbar() {
  return (
    <Navbar expand="lg" className="sh-header" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <Brand />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="sh-nav" />
        <Navbar.Collapse id="sh-nav">
          <Nav className="mx-auto gap-lg-3">
            <Nav.Link as={NavLink} to="/">
              Inicio
            </Nav.Link>
            <Nav.Link as={Link} to="/hoteles">
              Destinos
            </Nav.Link>
            <Nav.Link as={Link} to="/hoteles">
              Ofertas
            </Nav.Link>
            <Nav.Link as={Link} to="/">
              Ayuda
            </Nav.Link>
          </Nav>
          <Nav className="align-items-lg-center gap-3">
            <Nav.Link as={Link} to="/login">
              Iniciar sesión
            </Nav.Link>
            <Button as={Link} to="/registro" size="sm">
              Crear cuenta
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
