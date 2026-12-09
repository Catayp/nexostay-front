import { Card, Table, Form } from "react-bootstrap";
import { Link } from "react-router";
import StatusBadge from "./StatusBadge";
export default function DataTable({ title, columns, rows, getDetailLink }) {
  return (
    <Card>
      <Card.Header className="d-flex justify-content-between align-items-center">
        {title}
        <Form.Control
          size="sm"
          placeholder="Buscar..."
          style={{ maxWidth: 220 }}
          readOnly
        />
      </Card.Header>
      <div className="table-responsive">
        <Table hover className="sh-table mb-0">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>
                    {/^(Activo|Pendiente|Confirmada|Cancelada|En revisión|Publicado|Completada|Disponible)$/i.test(
                      String(cell),
                    ) ? (
                      <StatusBadge value={cell} />
                    ) : (
                      cell
                    )}
                  </td>
                ))}
                <td className="text-primary">
                  {getDetailLink ? (
                    <Link to={getDetailLink(row, i)}>Ver detalles</Link>
                  ) : (
                    "Ver detalles ···"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      <Card.Footer className="small text-muted bg-white">
        Mostrando {rows.length} registros{" "}
        <span className="float-end">‹ 1 2 3 ›</span>
      </Card.Footer>
    </Card>
  );
}
