import { Card } from "react-bootstrap";
export default function MetricCard({ label, value, detail }) {
  return (
    <Card className="sh-stat h-100">
      <small>{label}</small>
      <strong>{value}</strong>
      <small className="text-success">
        {detail || "↑ 12.5% respecto al período anterior"}
      </small>
    </Card>
  );
}
