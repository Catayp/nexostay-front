import { Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router";
export default function SearchBar() {
  return (
    <div className="sh-search">
      <Row className="g-2 align-items-end">
        <Col xs={4}>
          <Form.Label>⌖ Destino</Form.Label>
          <Form.Control placeholder="¿A dónde vas?" readOnly />
        </Col>
        <Col xs={3}>
          <Form.Label>▦ Fechas</Form.Label>
          <Form.Control placeholder="Check in - Out" readOnly />
        </Col>
        <Col xs={3}>
          <Form.Label>♧ Huéspedes</Form.Label>
          <Form.Control value="2 adultos · 1 habitación" readOnly />
        </Col>

        <Col xs={2}>
          <Link to="/hoteles" className="text-decoration-none">
            <Button className="w-100 py-2">⌕ Buscar</Button>
          </Link>
        </Col>
      </Row>
    </div>
  );
}
