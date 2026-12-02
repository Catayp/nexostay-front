import { Row, Col, Card } from "react-bootstrap";
import MetricCard from "./MetricCard";
import BarChart from "./BarChart";
import DataTable from "./DataTable";
import { bookings } from "../data/mockData";
export default function Overview({ admin = false }) {
  const metrics = admin
    ? [
        ["Usuarios registrados", "10,892"],
        ["Hoteles activos", "1,284"],
        ["Reservas del mes", "542"],
        ["Ingresos totales", "$198,450"],
      ]
    : [
        ["Ingresos totales", "$34,890"],
        ["Reservas activas", "128"],
        ["Ocupación promedio", "84%"],
        ["Calificación", "4.85"],
      ];
  return (
    <>
      <Row className="g-3 mb-4">
        {metrics.map(([label, value]) => (
          <Col sm={6} xl={3} key={label}>
            <MetricCard label={label} value={value} />
          </Col>
        ))}
      </Row>
      <Row className="g-4 mb-4">
        <Col lg={8}>
          <BarChart
            title={admin ? "Actividad de la plataforma" : "Ingresos y Reservas"}
          />
        </Col>
        <Col lg={4}>
          <Card className="p-4 h-100">
            <h5>Distribución de reservas</h5>
            <div className="text-center py-4">
              <div
                style={{
                  border: "22px solid #0d9488",
                  borderRightColor: "#99f6e4",
                  borderBottomColor: "#d1fae5",
                  borderRadius: "50%",
                  width: 160,
                  height: 160,
                  margin: "auto",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 26,
                  fontWeight: 700,
                }}
              >
                76%
              </div>
            </div>
            <p className="small text-muted text-center">Reservas confirmadas</p>
          </Card>
        </Col>
      </Row>
      <DataTable
        title="Actividad reciente"
        columns={[
          "Reserva",
          "Cliente",
          "Hotel",
          "Entrada",
          "Salida",
          "Total",
          "Estado",
        ]}
        rows={bookings}
      />
    </>
  );
}
