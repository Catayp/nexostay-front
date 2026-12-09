import "../styles/SalesReportsPage.css";
import { Row, Col } from "react-bootstrap";
import AdminLayout from "../layouts/AdminLayout";
import PageHeader from "../../common/components/PageHeader";
import MetricCard from "../../common/components/MetricCard";
import BarChart from "../../common/components/BarChart";
export default function SalesReportsPage() {
  return (
    <AdminLayout>
      <PageHeader
        title="Libro Contable y Ventas"
        subtitle="Revisa ingresos, transacciones y desempeño financiero."
      />
      <Row className="g-3 mb-4">
        {[
          ["Ingresos totales", "$1,320,450 USD"],
          ["Crecimiento", "+18.5%"],
          ["Reservas", "10,892"],
          ["Comisiones", "$168,067 USD"],
        ].map(([label, value]) => (
          <Col md={3} key={label}>
            <MetricCard label={label} value={value} />
          </Col>
        ))}
      </Row>
      <Row className="g-4">
        <Col lg={8}>
          <BarChart title="Evolución mensual" />
        </Col>
        <Col lg={4}>
          <BarChart title="Comparativo por categoría" />
        </Col>
      </Row>
    </AdminLayout>
  );
}
