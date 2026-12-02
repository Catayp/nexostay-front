import { Badge } from "react-bootstrap";
export default function StatusBadge({ value = "Activo" }) {
  const color = /cancel|rechaz|inactiv/i.test(value)
    ? "danger"
    : /pendiente|revisi/i.test(value)
      ? "warning"
      : "success";
  return (
    <Badge bg={color} className="px-3 py-2" pill>
      {value}
    </Badge>
  );
}
