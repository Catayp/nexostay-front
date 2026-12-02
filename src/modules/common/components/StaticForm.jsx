import { Card, Form, Row, Col, Button } from "react-bootstrap";
export default function StaticForm({
  title,
  fields,
  button = "Guardar cambios",
}) {
  return (
    <Card className="p-4">
      <h5 className="mb-4">{title}</h5>
      <Row className="g-3">
        {fields.map((field, i) => (
          <Col md={field.wide ? 12 : 6} key={i}>
            <Form.Group>
              <Form.Label className="sh-form-label">
                {field.label || field}
              </Form.Label>
              {field.type === "textarea" ? (
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder={field.placeholder || ""}
                  readOnly
                />
              ) : (
                <Form.Control
                  type={field.type || "text"}
                  placeholder={field.placeholder || field.label || field}
                  defaultValue={field.value || ""}
                  readOnly
                />
              )}
            </Form.Group>
          </Col>
        ))}
      </Row>
      <div className="mt-4">
        <Button>{button}</Button>
      </div>
    </Card>
  );
}
