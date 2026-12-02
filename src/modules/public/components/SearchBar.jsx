import { Row, Col, Form, Button } from "react-bootstrap";
export default function SearchBar() {
  return (
    <div className="sh-search">
      <Row className="g-2 align-items-end">
        <Col md={4}>
          <Form.Label>⌖ Destino</Form.Label>
          <Form.Control placeholder="¿A dónde vas?" readOnly />
        </Col>
        <Col md={3}>
          <Form.Label>▦ Fechas</Form.Label>
          <Form.Control placeholder="Check in - Out" readOnly />
        </Col>
        <Col md={3}>
          <Form.Label>♧ Huéspedes</Form.Label>
          <Form.Control value="2 adultos · 1 habitación" readOnly />
        </Col>
        <Col md={2}>
          <Button className="w-100 py-2">⌕ Buscar</Button>
        </Col>
      </Row>
    </div>
  );
}
